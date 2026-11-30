// axios faz a requisição http pegando o html da página
const axios = require("axios");

// cheerio permite analisar o html que o axios pegou
const cheerio = require("cheerio");

// array que ficará os países que estão na página web de teste
let paises = [];

async function scrap() {
    // Procura todos os elementos com a class country-name
    // percorre cada elemento, pega o texto, remove os espaços desnecessarios e coloca o pais no array
    const resposta = await axios.get("http://scrapethissite.com/pages/simple/")
    const $ = cheerio.load(resposta.data);
    $(".country-name").each((i, item) => {
         paises.push({ name: $(item).text().trim()});
    })

    // faz o mesmo do ultimo, porém agora busca pela class country-capital e usa o i(indice) para associar a capital a ao seu respectivo país seguindo a ordem.
    $(".country-capital").each((i, item) => {
        paises[i].capital = ({ name: $(item).text().trim()});
    })


    console.log(paises)
}

scrap();