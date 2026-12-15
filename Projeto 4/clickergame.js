let pontosTexto = document.getElementById("pontos");
let botaoClicar = document.getElementById("clicar");
let cursoresTotais = document.getElementById("cursorestotal");

let precoTexto1 = document.getElementById("preco1");
let precoTexto2 = document.getElementById("preco2");

let pontos = 0; // variavel dos pontos

// Cliques
let cliques = 0; // quantas vezes o botão foi clicado

// Animação ao clicar
let imagemCursor = document.getElementById("cursorImg");


// Upgrade variaveis

let blocoUpgrade1 = document.getElementById("upgrade1");
let upgrade1Comprado = false; // lembra se já comprou

// Upgrade 2 variaveis

let blocoUpgrade2 = document.getElementById("upgrade2");
let botaoMelhoria2 = document.getElementById("melhoria2");
let upgrade2Comprado = false;
let multiplicadorAvancado = 1; // 1 = normal, 2 = dobrado
let preco4 = 20000;

// Upgrade 3 Cursores Ultra 

let blocoUpgrade3 = document.getElementById("upgrade3");
let botaoMelhoria3 = document.getElementById("melhoria3");
let upgrade3Comprado = false;
let multiplicadorUltra = 1;
let preco6 = 50000;

// Upgrade 4 Clique 5x

let blocoUpgrade4 = document.getElementById("upgrade4");
let botaoMelhoria4 = document.getElementById("melhoria4");
let upgrade4Comprado = false;
let preco7 = 100000;

botaoClicar.addEventListener("click", function () { // função ao ser clicado
    pontos = pontos + pontosPorClique;
    pontosTexto.textContent = pontos;
    cliques = cliques + 1; // cada vez que o botão for clicado aumenta + 1 clique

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
let cursores3 = 0; // cursores ultra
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

// COMPRA MELHORIA 2 ( AVANÇADOS DOBRADOS )

botaoMelhoria2.addEventListener("click", function () {
    if (pontos >= preco4) {
        pontos = pontos - preco4;
        multiplicadorAvancado = 2;
        upgrade2Comprado = true;
        blocoUpgrade2.classList.add("escondido");
        pontosTexto.textContent = pontos;
        aprimoracoes = aprimoracoes + 1;
        aprimoracoesTexto.textContent = aprimoracoes;
    }
});


// CURSOR ULTRA


let preco5 = 10000;
let precoTexto5 = document.getElementById("preco5");
let cursores3Texto = document.getElementById("cursores3");
let botaoComprar5 = document.getElementById("comprar5");

// FUNÇÃO DA COMPRA DO CURSOR ULTRA

botaoComprar5.addEventListener("click", function () {
    if (pontos >= preco5) {
        pontos = pontos - preco5;
        cursores3 = cursores3 + 1;
        cursores = cursores + 1;
        preco5 = Math.round(preco5 * 1.25);
        pontosTexto.textContent = pontos;
        cursores3Texto.textContent = cursores3;
        precoTexto5.textContent = preco5;
        cursoresTotais.textContent = cursores;
    }
});

// FUNÇÃO DE COMPRAR UPGRADE DO ULTRA

botaoMelhoria3.addEventListener("click", function () {
    if (pontos >= preco6) {
        pontos = pontos - preco6;
        multiplicadorUltra = 2;
        upgrade3Comprado = true;
        blocoUpgrade3.classList.add("escondido");
        pontosTexto.textContent = pontos;
        aprimoracoes = aprimoracoes + 1;
        aprimoracoesTexto.textContent = aprimoracoes;
    }
});

// CLIQUE APRIMORADO 5X

botaoMelhoria4.addEventListener("click", function () {
    if (pontos >= preco7) {
        pontos = pontos - preco7;
        pontosPorClique = pontosPorClique * 5;
        porCliqueTexto.textContent = pontosPorClique;
        pontosTexto.textContent = pontos;
        aprimoracoes = aprimoracoes + 1;
        aprimoracoesTexto.textContent = aprimoracoes;
        upgrade4Comprado = true;
        blocoUpgrade4.classList.add("escondido");
    }
});


// FUNCTION DAS CONQUISTAS

function mostrarConquista(texto) {
    let item = document.createElement("li"); // cria um <li> novo
    item.textContent = texto; // coloca o texto nele
    listaConquistas.appendChild(item); // coloca o <li> dentro da lista
}

// Conquistas

let listaConquistas = document.getElementById("listaConquistas");

let conquistaf = false; // Primeiro Clique
let conquista1 = false; // Primeiro Cursor
let conquista2 = false; // 1000 Pontos
let conquista3 = false; // Primeiro Cursor Avançado




// Set Interval

// Geração de pontos a cada 1 segundo ( cada cursor gera 1 ponto (básico) a cada segundo/15 pontos ( avançado ) )
setInterval(function () {

    pontos = pontos + cursores1 + cursores2 * 15 * multiplicadorAvancado + cursores3 * 200 * multiplicadorUltra;// soma os pontos com os pontos + os cursores básicos // Geração de pontos do clicker avançado
    pontosTexto.textContent = pontos; // atualiza os pontos

    if (pontos >= 1000 && upgrade1Comprado === false) {
        blocoUpgrade1.classList.remove("escondido"); // faz o upgrade aparecer quando tiver 1000 pontos
    }

    if (upgrade1Comprado === true && upgrade2Comprado === false && pontos >= 10000) { // faz aparecer o upgrade 2 quando ter 10000 pontos
        blocoUpgrade2.classList.remove("escondido");
    }

    if (upgrade2Comprado === true && upgrade3Comprado === false && pontos >= 30000) {
        blocoUpgrade3.classList.remove("escondido");
    }

    if (upgrade3Comprado === true && upgrade4Comprado === false && pontos >= 50000) {
        blocoUpgrade4.classList.remove("escondido");
    }

    // Parte das conquistas

    // Conquista Inicial - Primeiro Clique
    if (cliques >= 1 && conquistaf === false) {
        conquistaf = true;
        mostrarConquista("Primeiro Clique!");
    }

    // Primeira Conquista - Primeiro Cursor
    if (cursores >= 1 && conquista1 === false) {
        conquista1 = true;
        mostrarConquista("Primeiro Cursor Comprado");
    }

    // Segunda Conquista - 1000 Pontos
    if (pontos >= 1000 && conquista2 === false) {
        conquista2 = true;
        mostrarConquista("1000 Pontos atingidos!");
    }

    // Terceira Conquista - Primeiro Cursor Avançado
    if (cursores2 >= 1 && conquista3 === false) {
        conquista3 = true;
        mostrarConquista("Primeiro Cursor Avançado!");
    }

}, 1000); // 1000 milésimos = 1 segundo