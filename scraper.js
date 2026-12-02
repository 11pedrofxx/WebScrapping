const { chromium } = require('playwright');

async function buscar() {
    const navegador = await chromium.launch({headless:  true});
    const pagina = await navegador.newPage();

    await pagina.goto('https://quotes.toscrape.com/js/');
    await pagina.waitForSelector('.text');

    const resposta = await pagina.textContent('.text');
    console.log(resposta);
    await navegador.close();
}

buscar();