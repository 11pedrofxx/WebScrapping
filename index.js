const axios = require("axios");
const cheerio = require("cheerio");

let paises = [];

async function scrap() {
    const resposta = await axios.get("http://scrapethissite.com/pages/simple/")
    const $ = cheerio.load(resposta.data);
    $(".country-name").each((i, item) => {
         paises.push({ name: $(item).text().trim()});
    })

    $(".country-capital").each((i, item) => {
        paises[i].capital = ({ name: $(item).text().trim()});
    })


    console.log(paises)
}

scrap();