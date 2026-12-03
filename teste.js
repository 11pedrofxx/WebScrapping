const { chromium } = require('playwright');

async function busca() {

    const navegador = await chromium.launch({headless: true});
    const pagina = await navegador.newPage();

    await pagina.goto('https://quotes.toscrape.com/js/');
    const cartoes = pagina.locator('.quote');

    const total = await cartoes.count();

    let frases = [];

    for (let i = 0; i < total; i++) {
        const cartao = cartoes.nth(i);
        let frase = await cartao.locator('.text').textContent();
        let autor = await cartao.locator('.author').textContent();
        let tags = await cartao.locator('.tags .tag').allTextContents()
        frases.push({frase, autor, tags})

    }

    console.log(frases);
    await navegador.close();
}

busca();