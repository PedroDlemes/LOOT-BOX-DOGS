// Loot Box de Cachorros – complete os passos marcados com TODO.
// Teste no navegador com o console aberto (F12).

const URL_API = "https://dog.ceo/api/breeds/image/random";

// Elementos da tela (já prontos)
const carta = document.querySelector("#carta");
const foto = document.querySelector("#foto");
const raca = document.querySelector("#raca");
const raridade = document.querySelector("#raridade");
const mensagem = document.querySelector("#mensagem");
const botao = document.querySelector("#botao");

// TODO 1: buscar um cachorro na API e retornar a URL da imagem.
// - use fetch com await e um tempo limite: { signal: AbortSignal.timeout(8000) }
// - se resposta.ok for falso, lance um erro (throw new Error(...))
// - converta com await resposta.json()
// - se status não for "success", lance um erro
// - retorne o campo que contém a URL da imagem
async function buscarCachorro() {
}

// TODO 2: descobrir a raça a partir da URL da imagem.
// Exemplo: https://images.dog.ceo/breeds/hound-afghan/n02088094_1003.jpg
// Resultado esperado: "hound (afghan)"; sem variação, só o nome: "pug"
// Dica: use split("/") e split("-")
function extrairRaca(url) {
}

// TODO 3: sortear a raridade com estas chances:
// comum 70% | raro 20% | épico 8% | lendário 2%
// Dica: Math.random() gera um número entre 0 e 1.
// Retorne um objeto, por exemplo: { classe: "epico", nome: "Épico" }
// As classes do CSS são: comum, raro, epico, lendario
function sortearRaridade() {
}

// Já pronta: espera a imagem carregar antes de revelar a carta
function carregarImagem(url) {
  return new Promise((resolve, reject) => {
    foto.onload = resolve;
    foto.onerror = () => reject(new Error("A imagem não carregou."));
    foto.src = url;
  });
}

// TODO 4: juntar tudo.
async function abrirPacote() {
  // a) desabilite o botão, coloque na carta as classes "carta fechada abrindo"
  //    (carta.className) e mostre "Abrindo..." na mensagem

  // b) busque o cachorro e espere a imagem carregar (carregarImagem)

  // c) preencha raça, raridade e o atributo alt da foto

  // d) revele a carta: carta.className = "carta revelada " + classe da raridade

  // TODO 5: envolva b, c e d em try/catch/finally.
  // - no catch: mensagem clara para o usuário e carta fechada
  // - no finally: reabilite o botão
}

botao.addEventListener("click", abrirPacote);
