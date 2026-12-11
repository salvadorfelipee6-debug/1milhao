import type { Metadata } from 'next'
import Link from 'next/link'

export const metadata: Metadata = {
  title: 'Termos de Uso — 1 Milhão de Influencer',
  description: 'Termos de uso e política de privacidade do 1 Milhão de Influencer.',
}

export default function TermosPage() {
  const sections = [
    {
      title: '1. Sobre o serviço',
      content: `A 1M Influencer oferece páginas de perfil, ferramentas de criação, formação educacional e uma comunidade gratuita de creators. O espaço no mapa de 1.000.000 de pixels é opcional e vendido separadamente. Nenhum desses recursos garante audiência, contratação, vendas ou renda.`,
    },
    {
      title: '2. Pagamento e permanência',
      content: `O espaço no mapa custa R$ 0,99 por pixel, a partir de 1 pixel, em pagamento único e sem renovação. Após a confirmação, o bloco é ativado e permanece no mapa. São preservados os direitos de arrependimento, cancelamento, reparação e reembolso previstos na legislação aplicável, inclusive o art. 49 do Código de Defesa do Consumidor quando aplicável. A ativação não elimina esses direitos. O processamento de estorno depende também do meio de pagamento utilizado.`,
    },
    {
      title: '3. Conteúdo do perfil',
      content: `O creator responde pelas informações e materiais inseridos em seu perfil, incluindo foto, bio, links e redes sociais. Conteúdo ilegal, enganoso ou que viole direitos de terceiros pode ser removido ou ter o acesso suspenso, com análise das circunstâncias e preservação dos direitos previstos em lei. Métricas e experiência declaradas pelo creator não são verificadas automaticamente pela plataforma.`,
    },
    {
      title: '4. Imagens e direitos autorais',
      content: `Ao fazer upload de imagens, o usuário declara ter os direitos necessários para utilizá-las. O 1 Milhão de Influencer não se responsabiliza por conteúdo enviado pelos usuários. Imagens que violem direitos autorais ou propriedade intelectual serão removidas mediante notificação formal.`,
    },
    {
      title: '5. Privacidade e dados',
      content: `Para operar o serviço, tratamos informações fornecidas no cadastro, no perfil, nas campanhas e nas conversas. A medição opcional de aquisição registra etapas de navegação e canal de origem quando você a autoriza. A preferência pode ser alterada na página de privacidade. O rascunho do perfil pode ficar salvo no navegador e fotos enviadas são armazenadas para disponibilização no perfil.`,
    },
    {
      title: '6. Disponibilidade do serviço',
      content: `Nos esforçamos para manter o serviço disponível 24 horas por dia, 7 dias por semana. No entanto, não garantimos disponibilidade ininterrupta e nos reservamos o direito de realizar manutenções programadas. Em caso de instabilidades, o bloco do usuário é preservado e restaurado assim que o serviço voltar ao normal.`,
    },
    {
      title: '7. Modificações nos termos',
      content: `Podemos atualizar estes termos periodicamente. Alterações significativas serão comunicadas por e-mail aos usuários cadastrados. O uso continuado do serviço após notificação implica aceitação dos novos termos.`,
    },
    {
      title: '8. Limitação de responsabilidade',
      content: `O serviço de mapa e perfis oferece visibilidade e contato entre creators e marcas. Na comunidade, a equipe também organiza inscrições, listas, convites e revisões de conteúdo. As condições de cada parceria devem ser informadas na oportunidade antes do aceite. Sistemas de venda, atribuição e pagamento seguem o responsável indicado no briefing.`,
    },
    {
      title: '9. Foro e legislação',
      content: `Estes termos são regidos pela legislação brasileira. Eventuais disputas serão resolvidas no foro da comarca de domicílio do usuário, conforme o Código de Defesa do Consumidor.`,
    },
    {
      title: '10. Contato',
      content: `Membros da comunidade podem enviar dúvidas privadas à equipe pelo mural da sua área. O canal público de atendimento, a identificação do responsável pelo serviço e o procedimento de cancelamento devem ser informados antes da abertura das vendas. Não use a comunidade para enviar senhas ou dados completos de cartão.`,
    },
  ]

  return (
    <main className="min-h-screen bg-paper px-4 pb-16 pt-4">
      <div className="mx-auto max-w-2xl">

        {/* Voltar */}
        <Link href="/" className="mb-8 flex items-center gap-2 text-sm text-muted hover:text-muted transition-colors">
          ← Voltar para o início
        </Link>

        {/* Header */}
        <div className="mb-12">
          <h1 className="font-display text-4xl tracking-normal text-ink md:text-5xl">
            Termos<br />
            <span className="text-cobalt">de uso.</span>
          </h1>
          <p className="mt-4 text-sm text-muted">
            Última atualização: {new Date().toLocaleDateString('pt-BR', { day: '2-digit', month: 'long', year: 'numeric' })}
          </p>
        </div>

        {/* Intro */}
        <div className="mb-10 rounded-2xl border border-cobalt/15 bg-cobalt/5 p-5">
          <p className="text-sm leading-relaxed text-muted">
            Ao comprar pixels ou utilizar o 1 Milhão de Influencer, você concorda com estes termos.
            Leia com atenção antes de prosseguir. Em caso de dúvidas, entre em contato conosco.
          </p>
        </div>

        {/* Seções */}
        <div className="mb-10 rounded-2xl border border-line p-5 text-sm leading-relaxed text-muted"><p>A participação gratuita na rede de creators também segue as <Link className="text-cobalt underline" href="/comunidade/regras">regras da comunidade</Link>. Consulte suas escolhas na <Link className="text-cobalt underline" href="/privacidade">página de privacidade</Link>.</p></div>
        <div className="space-y-8">
          {sections.map(s => (
            <div key={s.title} className="border-t border-line pt-8">
              <h2 className="mb-3 text-sm font-bold text-ink">{s.title}</h2>
              <p className="text-sm leading-relaxed text-muted">{s.content}</p>
            </div>
          ))}
        </div>

        {/* Footer */}
        <div className="mt-16 border-t border-line pt-10 text-center">
          <p className="text-xs text-muted">
            © {new Date().getFullYear()} 1 Milhão de Influencer · Todos os direitos reservados
          </p>
          <Link href="/" className="mt-4 inline-block text-xs text-cobalt hover:text-cobalt transition-colors">
            Voltar para o mapa →
          </Link>
        </div>

      </div>
    </main>
  )
}
