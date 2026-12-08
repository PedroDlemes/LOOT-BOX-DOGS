
// Loot Box de Cachorros

const URL_API = "https://dog.ceo/api/breeds/image/random";

// Elementos da tela
const carta = document.querySelector("#carta");
const foto = document.querySelector("#foto");
const raca = document.querySelector("#raca");
const raridade = document.querySelector("#raridade");
const mensagem = document.querySelector("#mensagem");
const botao = document.querySelector("#botao");

// TODO 1: Buscar um cachorro na API
async function buscarCachorro() {
    const resposta = await fetch(URL_API, {
        signal: AbortSignal.timeout(8000)
    });

    // Verifica se a requisição deu certo
    if (!resposta.ok) {
        throw new Error(`Erro HTTP: ${resposta.status}`);
    }

    // Converte a resposta para JSON
    const dados = await resposta.json();

    // Verifica o status retornado pela API
    if (dados.status !== "success") {
        throw new Error("Não foi possível buscar um cachorro.");
    }

    // Retorna a URL da imagem
    return dados.message;
}

function extrairRaca(url) {
    const partes = url.split("/");
    const nomeArquivo = partes[4];

    const nomeCompleto = nomeArquivo.split("-");

    const nomePrincipal = nomeCompleto[0];
    const variacao = nomeCompleto.slice(1).join(" ");

    if (variacao) {
        return `${nomePrincipal} (${variacao})`;
    }

    return nomePrincipal;
}

// TODO 3: Sortear a raridade
function sortearRaridade() {
    const sorteio = Math.random() * 100;

    if (sorteio < 70) {
        return { classe: "comum", nome: "Comum" };
    } 
    
    else if (sorteio < 90) {
        return { classe: "raro", nome: "Raro" };
    } 
    
    else if (sorteio < 98) {
        return { classe: "epico", nome: "Épico" };
    } 
    
    else {
        return { classe: "lendario", nome: "Lendário" };
    }
}

// Função para esperar a imagem carregar
function carregarImagem(url) {
    return new Promise((resolve, reject) => {
        foto.onload = resolve;
        foto.onerror = () => reject(new Error("A imagem não carregou."));
        foto.src = url;
    });
}

// TODO 4 e 5: Abrir o pacote e tratar erros
async function abrirPacote() {

    // Desabilita o botão durante a abertura
    botao.disabled = true;

    // Inicia a animação da carta
    carta.className = "carta fechada abrindo";

    mensagem.textContent = "Abrindo seu pacote...";

    try {

        // Busca um cachorro na API
        const url = await buscarCachorro();

        // Espera a imagem carregar
        await carregarImagem(url);

        // Extrai a raça
        const nomeRaca = extrairRaca(url);

        // Sorteia a raridade
        const resultado = sortearRaridade();

        // Preenche as informações da carta
        raca.textContent = nomeRaca;
        raridade.textContent = resultado.nome;
        foto.alt = `Cachorro da raça ${nomeRaca}`;

        // Revela a carta
        carta.className = "carta revelada " + resultado.classe;

        mensagem.textContent = `Parabéns! Você encontrou um cachorro ${resultado.nome}!`;

        console.log("Cachorro encontrado:", nomeRaca);
        console.log("Raridade:", resultado.nome);
        console.log("Imagem:", url);

    } 
    
    catch (erro) {

        // Mostra uma mensagem caso aconteça algum erro
        carta.className = "carta fechada";

        mensagem.textContent = "Ops! Não foi possível abrir o pacote. Tente novamente.";

        console.error("Erro ao abrir pacote:", erro);

    } 
    
    finally {

        // Reabilita o botão, mesmo se acontecer um erro
        botao.disabled = false;

    }
}

// Evento de clique no botão
botao.addEventListener("click", abrirPacote);
