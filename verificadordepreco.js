const axios = require("axios");
const cheerio = require("cheerio");

async function busca() {
    try {
        const resposta = await axios.get(
            "https://www.magazineluiza.com.br/busca/iphone+14/"
        );

        console.log("Status:", resposta.status);
        const $ = cheerio.load(resposta.data);

    } catch (erro) {
        if (erro.response) {
            console.log("Erro HTTP:", erro.response.status);
            console.log("Mensagem:", erro.response.statusText);
        } else {
            console.log("Erro:", erro.message);
        }
    }
}


console.log(busca());