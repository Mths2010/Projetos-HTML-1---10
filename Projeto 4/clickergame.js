let pontosTexto = document.getElementById("pontos");
let botaoClicar = document.getElementById("clicar");
let cursoresTotais = document.getElementById("cursorestotal");

let pontos = 0; // variavel dos pontos

botaoClicar.addEventListener("click", function () { // função ao ser clicado
    pontos = pontos + 1;
    pontosTexto.textContent = pontos;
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
    }
});

// Geração de pontos a cada 1 segundo ( cada cursor gera 1 ponto a cada segundo)
setInterval(function () {

    pontos = pontos + cursores1 + cursores2 * 10;// soma os pontos com os pontos + os cursores básicos // Geração de pontos do clicker avançado
    pontosTexto.textContent = pontos; // atualiza os pontos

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
    }
}); 




