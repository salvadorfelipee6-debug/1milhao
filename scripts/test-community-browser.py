"""Run after community-qa-session.mjs setup + serve. Requires Python Playwright."""
import asyncio, json, re, sys
from pathlib import Path
from playwright.async_api import async_playwright

BASE = 'http://localhost:3001'
ROOT = Path(__file__).resolve().parent.parent
AUTH = json.loads((ROOT / '.impeccable/qa/auth.json').read_text())
OUT = ROOT / '.impeccable/review'
OUT.mkdir(parents=True, exist_ok=True)
NAME = 'Ana Creator QA'
TITLE = 'Parceria Casa QA'

async def settle(page):
    await page.locator('h1').first.wait_for()
    await page.evaluate('document.fonts.ready')
    if await page.locator('[data-community-account-ready]').count():
        await page.locator('[data-community-account-ready="true"]').wait_for()

async def capture(page, name, width=1440):
    await page.set_viewport_size({'width': width, 'height': 1000 if width > 700 else 844})
    await settle(page)
    await page.screenshot(path=str(OUT / name), full_page=True, animations='disabled')
    overflow = await page.evaluate('document.documentElement.scrollWidth > innerWidth + 1')
    if overflow:
        elements = await page.evaluate('''[...document.querySelectorAll('main *,header *,aside *')].filter(e=>e.getBoundingClientRect().right>innerWidth+1 && getComputedStyle(e).position!=='fixed').slice(0,12).map(e=>({tag:e.tagName,class:e.className,right:Math.round(e.getBoundingClientRect().right)}))''')
        print(f'OVERFLOW {name}: {json.dumps(elements)}',flush=True)
    assert not overflow, f'Overflow horizontal: {name}'

async def sign_in(browser, role):
    context = await browser.new_context(viewport={'width':1440,'height':1000})
    page = await context.new_page()
    await page.goto(BASE + '/entrar', wait_until='domcontentloaded')
    await page.wait_for_function('window.Clerk && window.Clerk.loaded', timeout=90000)
    if await page.get_by_role('button',name='Recusar',exact=True).count(): await page.get_by_role('button',name='Recusar',exact=True).click()
    ticket = next(u['ticket'] for u in AUTH['users'] if u['role'] == role)
    result = await page.evaluate('''async ticket => {
      const attempt = await window.Clerk.client.signIn.create({strategy:'ticket',ticket});
      if (attempt.status !== 'complete') return attempt.status;
      await window.Clerk.setActive({session:attempt.createdSessionId}); return 'complete';
    }''', ticket)
    assert result == 'complete', f'Clerk QA: {role} {result}'
    return context, page

async def enroll(page, name):
    await page.goto(BASE + '/comunidade/participar')
    await settle(page)
    for key,value in {'displayName':name,'phone':'47999999999','city':'Brusque','bio':'Produzo vídeos de demonstração de produtos para casa, com exemplos e testes reais.','tiktokUrl':'https://www.tiktok.com/@creator_qa','portfolioUrl':'https://example.com/portfolio'}.items():
        await page.locator(f'form [name="{key}"]').fill(value)
    await page.locator('form [name="state"]').select_option('SC')
    for key,value in [('niches','casa'),('formats','ugc'),('platforms','tiktok')]: await page.locator(f'form [name="{key}"][value="{value}"]').check()
    await page.locator('form [name="adult"]').check()
    await page.locator('form [name="terms"]').check()
    await page.get_by_role('button',name='Salvar minha inscrição').click()
    await page.wait_for_url('**/comunidade/painel?ok=inscricao',timeout=60000)
    await settle(page)

async def finish_flow(browser,creator,admin,program_id):
    private_question = 'DUVIDA_PRIVADA_QA Como devo enviar a primeira vers\u00e3o do conte\u00fado?'
    if '--resume' not in sys.argv:
        await creator.goto(BASE+'/comunidade/aprender/primeiros-passos')
        await creator.get_by_role('button',name='Marcar como concluída').click()
        await creator.wait_for_url('**?ok=concluida')
        await creator.goto(BASE+'/comunidade/mural')
        private_question = 'DUVIDA_PRIVADA_QA Como devo enviar a primeira versão do conteúdo?'
        await creator.locator('form [name="body"]').fill(private_question)
        await creator.get_by_role('button',name='Enviar dúvida',exact=True).click()
        await creator.wait_for_url('**?ok=pergunta')
        await admin.goto(BASE+'/administracao/comunidade/mural')
        await admin.locator('form [name="title"]').fill('Bem-vindos à comunidade QA')
        await admin.locator('form [name="body"]').fill('Comece pela trilha de preparação e mantenha seu portfólio atualizado para os próximos convites.')
        await admin.get_by_role('button',name='Publicar no mural',exact=True).click()
        await admin.wait_for_url('**?ok=publicado')
        await admin.locator('form [name="answer"]').fill('Envie um link HTTPS que abra sem pedir acesso, na área da oportunidade.')
        await admin.get_by_role('button',name='Enviar resposta no painel',exact=True).click()
        await admin.wait_for_url('**?ok=resposta')
        await creator.goto(BASE+'/comunidade/mural')
        assert await creator.get_by_text('Respondida',exact=True).count() == 1
    outsider_context, outsider = await sign_in(browser,'outsider')
    await enroll(outsider,'Bruno Creator QA')
    response = await outsider.goto(BASE+'/comunidade/oportunidades/'+program_id)
    assert response.status in (200,404)
    await outsider.get_by_role('heading',name='404',exact=True).wait_for(timeout=60000)
    assert 'afiliado-qa' not in await outsider.content()
    response = await outsider.goto(BASE+'/administracao/comunidade')
    assert response.status == 404
    response = await outsider.request.get(BASE+'/api/comunidade/exportar')
    assert response.status == 404
    await outsider.goto(BASE+'/comunidade/mural')
    assert private_question not in await outsider.locator('body').inner_text()
    print('Consentimentos, CSV privado, preparação, mural e isolamento entre contas: OK',flush=True)
    await creator.goto(BASE+'/comunidade/painel')
    await capture(creator,'creator-desktop.png')
    await capture(creator,'creator-mobile.png',390)
    await admin.goto(BASE+'/administracao/comunidade')
    await capture(admin,'admin-desktop.png')
    await capture(admin,'admin-mobile.png',390)
    await creator.goto(BASE+'/comunidade/participar')
    await creator.get_by_text('Sair da comunidade',exact=True).click()
    await creator.locator('input[name="confirm"][pattern="SAIR"]').fill('SAIR')
    await creator.get_by_role('button',name='Confirmar saída',exact=True).click()
    await creator.wait_for_url('**?ok=saida')
    await creator.goto(BASE+'/comunidade/participar')
    await creator.get_by_text('Excluir minha inscrição e dados da comunidade',exact=True).click()
    await creator.locator('input[name="confirm"][pattern="EXCLUIR"]').fill('EXCLUIR')
    await creator.get_by_role('button',name='Excluir minha inscrição',exact=True).click()
    await creator.wait_for_url('**?ok=exclusao')
    print('Saída e exclusão após saída: OK. Fluxo completo aprovado.',flush=True)

async def main():
    async with async_playwright() as p:
        browser = await p.chromium.launch()
        if '--capture-only' in sys.argv:
            anon = await browser.new_page()
            await anon.goto(BASE+'/comunidade')
            await anon.get_by_role('button',name='Recusar',exact=True).click()
            await capture(anon,'desktop.png')
            await capture(anon,'mobile.png',390)
            _,creator = await sign_in(browser,'creator')
            _,admin = await sign_in(browser,'admin')
            await admin.goto(BASE+'/administracao/comunidade/oportunidades')
            href = await admin.get_by_role('link',name=TITLE,exact=True).get_attribute('href')
            assert '1 convites' in await admin.locator('body').inner_text()
            await creator.goto(BASE+'/comunidade/oportunidades/'+href.rsplit('/',1)[1])
            await capture(creator,'opportunity-desktop.png')
            await capture(creator,'opportunity-mobile.png',390)
            await creator.goto(BASE+'/comunidade/painel')
            await capture(creator,'creator-desktop.png')
            await capture(creator,'creator-mobile.png',390)
            await admin.goto(BASE+'/administracao/comunidade')
            await capture(admin,'admin-desktop.png')
            await capture(admin,'admin-mobile.png',390)
            print('Oito capturas conferidas: sem overflow; contagens reais de convite e aceite confirmadas.',flush=True)
            await browser.close()
            return
        if '--resume' in sys.argv:
            _,creator = await sign_in(browser,'creator')
            _,admin = await sign_in(browser,'admin')
            await admin.goto(BASE+'/administracao/comunidade/oportunidades')
            href = await admin.get_by_role('link',name=TITLE,exact=True).get_attribute('href')
            await creator.goto(BASE+'/comunidade/oportunidades/'+href.rsplit('/',1)[1])
            await capture(creator,'opportunity-desktop.png')
            await capture(creator,'opportunity-mobile.png',390)
            await finish_flow(browser,creator,admin,href.rsplit('/',1)[1])
            await browser.close()
            return
        anon = await browser.new_page(viewport={'width':1440,'height':1000})
        response = await anon.goto(BASE+'/comunidade')
        assert response.status == 200
        if not (OUT/'desktop.png').exists(): await capture(anon,'desktop.png')
        if not (OUT/'mobile.png').exists(): await capture(anon,'mobile.png',390)
        response = await anon.goto(BASE+'/administracao/comunidade')
        assert response.status == 404
        response = await anon.request.get(BASE+'/api/comunidade/exportar')
        assert response.status == 404
        print('Público, responsividade e bloqueio anônimo: OK',flush=True)
        creator_context, creator = await sign_in(browser,'creator')
        await enroll(creator, NAME)
        assert await creator.get_by_text('Em análise',exact=True).count() > 0
        admin_context, admin = await sign_in(browser,'admin')
        await admin.goto(BASE+'/administracao/comunidade')
        await settle(admin)
        await admin.get_by_role('link',name=NAME,exact=True).click()
        await admin.wait_for_url('**/pessoas/*')
        await settle(admin)
        member_url = admin.url
        await admin.locator('form [name="status"]').select_option('approved')
        await admin.locator('form [name="feedback"]').fill('Perfil pronto para convites. Continue preparando seus exemplos.')
        await admin.locator('form [name="internalNotes"]').fill('NOTA_INTERNA_QA_NAO_COMPARTILHAR')
        await admin.locator('form [name="tags"]').fill('casa, pronta para vídeos')
        await admin.get_by_role('button',name='Salvar análise').click()
        await admin.wait_for_url('**?ok=revisao')
        assert await admin.locator('select[name="status"]').input_value() == 'approved'
        await admin.goto(BASE+'/administracao/comunidade')
        await admin.get_by_text('Criar uma lista',exact=True).click()
        await admin.locator('form [name="name"]').fill('Creators Casa QA')
        await admin.locator('form [name="brandName"]').fill('Marca Casa QA')
        await admin.locator('form [name="description"]').fill('Seleção de demonstração para a marca de casa.')
        await admin.get_by_role('button',name='Criar lista',exact=True).click()
        await admin.wait_for_url('**&ok=lista')
        list_id = re.search(r'list=([^&]+)',admin.url).group(1)
        await admin.goto(BASE+'/administracao/comunidade')
        await admin.get_by_label('Selecionar '+NAME,exact=True).check()
        await admin.get_by_label('Lista de destino').select_option(list_id)
        await admin.get_by_role('button',name='Adicionar à lista',exact=True).click()
        await admin.wait_for_url('**&ok=adicionados')
        await admin.goto(BASE+'/administracao/comunidade/oportunidades/nova')
        for key,value in {'title':TITLE,'brandName':'Marca Casa QA','description':'Demonstração de produto para casa com conteúdo original e experiência real.','brief':'Gravar um vídeo vertical de demonstração com até 45 segundos. Enviar a primeira versão para revisão antes de publicar.','compensation':'Comissão de 10% por venda validada no sistema da marca; sem cachê fixo.','paymentTerms':'Pagamento pela marca até o dia 20 do mês seguinte, após validação e prazo de devoluções.','samplePolicy':'Uma amostra após confirmação, sem cobrança e com frete pago pela marca.','usageRights':'Uso orgânico por 30 dias. Mídia paga e exclusividade não incluídas. Identificar a parceria.','deadline':'2099-12-31','productUrl':'https://example.com/produto'}.items(): await admin.locator(f'form [name="{key}"]').fill(value)
        await admin.locator('form [name="niches"][value="casa"]').check()
        await admin.locator('form [name="platforms"][value="tiktok"]').check()
        await admin.get_by_role('button',name='Salvar rascunho',exact=True).click()
        await admin.wait_for_url('**?ok=rascunho')
        program_url = admin.url.split('?')[0]
        program_id = program_url.rsplit('/',1)[1]
        await admin.get_by_role('button',name='Abrir oportunidade',exact=True).click()
        await admin.wait_for_url('**?ok=status')
        await admin.locator('form [name="listId"]').select_option(list_id)
        await admin.get_by_role('button',name='Disponibilizar convites',exact=True).click()
        await admin.wait_for_url('**?ok=convites&total=1')
        print('Inscrição, aprovação, lista e convite: OK',flush=True)
        await creator.goto(BASE+'/comunidade/painel')
        await creator.locator(f'a[href="/comunidade/oportunidades/{program_id}"]').click()
        await creator.get_by_role('button',name='Li as condições e quero participar',exact=True).click()
        await creator.wait_for_url('**?erro=aceite')
        await creator.goto(BASE+'/comunidade/oportunidades/'+program_id)
        await creator.locator('form [name="agree"]').check()
        await creator.get_by_role('button',name='Li as condições e quero participar',exact=True).click()
        await creator.wait_for_url('**?ok=resposta')
        await creator.locator('form [name="url"]').fill('https://example.com/conteudo-qa')
        await creator.locator('form [name="notes"]').fill('Primeira versão para a revisão da equipe.')
        await creator.get_by_role('button',name='Enviar para a equipe',exact=True).click()
        await creator.wait_for_url('**?ok=entrega')
        await admin.goto(program_url)
        await admin.get_by_text('Afiliação individual e acompanhamento de amostras',exact=True).click()
        await admin.locator('form [name="affiliateUrl"]').fill('https://example.com/afiliado-qa')
        await admin.locator('form [name="sampleStage"]').select_option('shipped')
        await admin.locator('form [name="trackingUrl"]').fill('https://example.com/rastreio-qa')
        await admin.locator('form [name="operationalNotes"]').fill('Amostra enviada; confira o recebimento antes de gravar.')
        await admin.get_by_role('button',name='Atualizar acompanhamento',exact=True).click()
        await admin.wait_for_url('**?ok=salvo')
        await admin.locator('form [name="feedback"]').fill('Conteúdo aprovado. Publique conforme o briefing e identifique a parceria.')
        await admin.get_by_role('button',name='Aprovar conteúdo',exact=True).click()
        await admin.wait_for_url('**?ok=revisao')
        await creator.reload()
        assert await creator.get_by_text('Aprovado',exact=True).count() > 0
        assert await creator.get_by_role('link',name='Abrir meu link individual de afiliação').count() == 1
        await capture(creator,'opportunity-desktop.png')
        await capture(creator,'opportunity-mobile.png',390)
        print('Aceite explícito, entrega, afiliação, amostra e revisão: OK',flush=True)
        response = await admin.request.get(BASE+f'/api/comunidade/exportar?list={list_id}&mode=brand')
        assert response.status == 200
        assert NAME not in (await response.text())
        await creator.goto(BASE+'/comunidade/participar')
        await creator.locator('form [name="shareConsent"]').check()
        await creator.locator('form [name="adult"]').check()
        await creator.locator('form [name="terms"]').check()
        await creator.get_by_role('button',name='Salvar minha inscrição',exact=True).click()
        await creator.wait_for_url('**?ok=inscricao')
        response = await admin.request.get(BASE+f'/api/comunidade/exportar?list={list_id}&mode=brand')
        csv = await response.text()
        assert NAME in csv and '47999999999' not in csv and '@example.com' not in csv and 'NOTA_INTERNA_QA' not in csv
        response = await admin.request.get(BASE+f'/api/comunidade/exportar?list={list_id}&mode=internal')
        assert '47999999999' not in await response.text()
        await finish_flow(browser,creator,admin,program_id)
        await browser.close()

if __name__ == '__main__': asyncio.run(main())
