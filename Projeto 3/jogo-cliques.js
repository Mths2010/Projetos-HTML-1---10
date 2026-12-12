// Pega os elementos:
let tempoTexto = document.getElementById("tempo");
let pontosTexto = document.getElementById("pontos");
let botaoComecar = document.getElementById("comecar");
let botaoClique = document.getElementById("clique");
let resultado = document.getElementById("resultado");

// Variaveis do jogo (FICAM FORA DA FUNÇÃO PARA GUARDAR VALUE)
let pontos = 0;
let tempo = 10;
let jogando = false;
let relogio; // vai guardar o cronometro



// Botão começar
botaoComecar.addEventListener("click", function () {

    // Pequeno if para o cronometro não bugar
    if (jogando === true) {
        return;
    }

    pontos = 0;
    tempo = 10;
    jogando = true;
    pontosTexto.textContent = pontos; // mostra 0 na tela
    tempoTexto.textContent = tempo; // mostar 10 na tela
    resultado.textContent = ""; // Apaga o "fim" da partida anterior

    relogio = setInterval(function () { // função do relógio ( cronometro de 10s )
        tempo = tempo - 1;
        tempoTexto.textContent = tempo; // mostra o texto do tempo ( número 10s )

        if (tempo === 0) {
            clearInterval(relogio);
            jogando = false;

            if (pontos === 1) {
                resultado.textContent = "Fim! Você fez " + pontos + " ponto em 10 segundos!";
            } else {
                resultado.textContent = "Fim! Você fez " + pontos + " pontos em 10 segundos!";
            }
        }

    }, 1000);
});

// Botão Clique
botaoClique.addEventListener("click", function () {
    if (jogando === true) { // a função só funciona se jogando for verdadeiro
        pontos = pontos + 1; // aumento de pontos + 1 de acordo com clique
        pontosTexto.textContent = pontos; // atualiza os pontos
    }
});