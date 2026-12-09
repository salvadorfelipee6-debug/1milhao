"""Reexporta os oito PNGs. Requer Python e Playwright com Chromium instalado."""
from pathlib import Path
from playwright.sync_api import sync_playwright

root = Path(__file__).resolve().parent
out = root / 'artes'
out.mkdir(exist_ok=True)
with sync_playwright() as playwright:
    browser = playwright.chromium.launch()
    page = browser.new_page(viewport={'width': 1200, 'height': 2000}, device_scale_factor=1)
    page.goto((root / 'artes.html').as_uri())
    page.evaluate('document.fonts.ready')
    assert page.evaluate("document.fonts.check('650 108px Archivo')"), 'Fonte nao carregou.'
    for art in page.locator('.art').all():
        name = art.get_attribute('id')
        valid = art.evaluate("""el => {
          const frame=el.getBoundingClientRect();
          return [...el.querySelectorAll('h1,.description,.cta,.foot,.url')].every(child=>{
            const box=child.getBoundingClientRect();
            return child.scrollWidth<=child.clientWidth+1 && box.left>=frame.left+70 && box.right<=frame.right-70 && box.bottom<=frame.bottom-70;
          });
        }""")
        assert valid, f'Texto fora da area segura: {name}'
        art.screenshot(path=str(out / f'{name}.png'))
    # A scaled overview for visual inspection. Original exports remain 1080px.
    page.add_style_tag(content='main{grid-template-columns:repeat(4,270px);gap:16px;padding:16px}.art{transform:scale(.25);transform-origin:top left;margin-right:-810px;margin-bottom:-1012.5px}.story{display:none}')
    page.locator('main').screenshot(path=str(out / 'previa.png'))
    browser.close()
print('Oito artes exportadas e limites conferidos. Previa salva em artes/previa.png.')
