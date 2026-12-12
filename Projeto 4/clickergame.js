let pontosTexto = document.getElementById("pontos");
let botaoClicar = document.getElementById("clicar");
let cursoresTotais = document.getElementById("cursorestotal");

let precoTexto1 = document.getElementById("preco1");
let precoTexto2 = document.getElementById("preco2");

let pontos = 0; // variavel dos pontos

 
// Animação ao clicar
let imagemCursor = document.getElementById("cursorImg");


// Upgrade variaveis

let blocoUpgrade1 = document.getElementById("upgrade1");
let upgrade1Comprado = false; // lembra se já comprou

botaoClicar.addEventListener("click", function () { // função ao ser clicado
    pontos = pontos + pontosPorClique;
    pontosTexto.textContent = pontos;

    // animação
    imagemCursor.classList.add("clicou"); // adiciona o "tapa" ao clicar
    setTimeout(function () {
        imagemCursor.classList.remove("clicou"); // volta o cursor ao normal
    }, 100); // depois de 100 ms 
});

// LOJA


let cursores1Texto = document.getElementById("cursores1");               // Variaveis
let botaoComprar = document.getElementById("comprar1");
let botaoComprar2 = document.getElementById("comprar2");

let cursores = 0; // quantos cursores tem
let cursores1 = 0; // cursores básicos
let cursores2 = 0; // cursores avançados
let preco1 = 100; // preço do próximo cursor

botaoComprar.addEventListener("click", function () { // função do botão comprar
    if (pontos >= preco1) {
        pontos = pontos - preco1;
        cursores1 = cursores1 + 1;
        cursores = cursores + 1;
        pontosTexto.textContent = pontos;
        cursores1Texto.textContent = cursores1;
        cursoresTotais.textContent = cursores;

        preco1 = Math.round(preco1 * 1.25);
        precoTexto1.textContent = preco1;
    }
});

// Geração de pontos a cada 1 segundo ( cada cursor gera 1 ponto (básico) a cada segundo/15 pontos ( avançado ) )
setInterval(function () {

    pontos = pontos + cursores1 + cursores2 * 15;// soma os pontos com os pontos + os cursores básicos // Geração de pontos do clicker avançado
    pontosTexto.textContent = pontos; // atualiza os pontos

    if (pontos >= 1000 && upgrade1Comprado === false) {
        blocoUpgrade1.classList.remove("escondido"); // faz o upgrade aparecer quando tiver 1000 pontos
    }

}, 1000); // 1000 milésimos = 1 segundo

// CURSOR AVANÇADO

let preco2 = 1000;
let cursores2Texto = document.getElementById("cursores2"); // pega o <span> de cursor avançado

botaoComprar2.addEventListener("click", function () { // botao comprar 2 ( avançado )
    if (pontos >= preco2) {
        pontos = pontos - preco2;
        cursores = cursores + 1;
        cursores2 = cursores2 + 1;
        pontosTexto.textContent = pontos;
        cursoresTotais.textContent = cursores;
        cursores2Texto.textContent = cursores2;

        preco2 = Math.round(preco2 * 1.25);
        precoTexto2.textContent = preco2;
    }
});

// CLIQUE APRIMORADO

let pontosPorClique = 1; // quanto clique manual vale
let preco3 = 2000;
let porCliqueTexto = document.getElementById("porclique");
let precoTexto3 = document.getElementById("preco3");
let botaoComprar3 = document.getElementById("melhoria1");

let aprimoracoes = 0;
let aprimoracoesTexto = document.getElementById("aprimoracoes");



botaoComprar3.addEventListener("click", function () {
    if (pontos >= preco3) {
        pontos = pontos - preco3;
        pontosPorClique = pontosPorClique + 1;
        porCliqueTexto.textContent = pontosPorClique;
        pontosTexto.textContent = pontos;
        aprimoracoes = aprimoracoes + 1;
        aprimoracoesTexto.textContent = aprimoracoes;

        upgrade1Comprado = true;
        blocoUpgrade1.classList.add("escondido"); // faz a aprimoração sumir pós comprada
    }
});




