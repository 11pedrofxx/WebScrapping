const axios = require("axios");
const cheerio = require("cheerio");

async function buscar() {
    try {
        const resposta = await axios.get(
            'https://www.kabum.com.br/busca/gta-6'
        );

        const $ = cheerio.load(resposta.data);
        const rawJson = $("#__NEXT_DATA__").html();

        if (!rawJson) {
            console.log("Não encontrei a tag #__NEXT_DATA__ no HTML.");
            return;
        }

        const dados = JSON.parse(rawJson);
        const produtosBrutos = dados.props?.pageProps?.data?.catalogServer?.data;

        if (!Array.isArray(produtosBrutos)) {
            console.log("Lista de produtos não encontrada em catalogServer.data.");
            return;
        }
        const jogos = produtosBrutos.map((item) => ({
            nome: item.name,
            preco: item.price,
            precoComDesconto: item.priceWithDiscount,
            disponivel: item.available,
        }));

        console.log(`Total de itens extraídos: ${jogos.length}`);
        console.log(jogos.slice(0, 5));

    } catch (erro) {
        console.log("Erro na busca:", erro.message);
    }
}

buscar();