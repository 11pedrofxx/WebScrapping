const axios = require("axios");
const cheerio = require("cheerio");


async function scrap() {
    let paises= []
    const resposta = await axios.get("http://scrapethissite.com/pages/simple/");
    const $ = cheerio.load(resposta.data);

    $(".country-name").each((i, item) => {
        paises.push({ name: $(item).text().trim() });
    })

    $(".country-capital").each((i, item) => {
        paises[i].capital = ($(item).text().trim());
    })

    $(".country-population").each((i, item) => {
        paises[i].population = Number(($(item).text().trim()));
    })

    console.log(paises)
}

scrap();