// Pega os elementos da página pelo id ( como o href="#id" dos Links)
let mensagem = document.getElementById("mensagem");
let botao = document.getElementById("botao");

// Quando o botão for clicado, execute a função
// botao.addEventListener("click", function() {
   // mensagem.textContent ="Você clicou seu rapaz!";
   // mensagem.style.color = "navy";
// });


// Variável que guarda o estado: false = ainda não clicou
let clicado = false; // variavel fica fora da função para guardar o valor entre os cliques

botao.addEventListener("click", function () { // Função sobre o click do botão
    if (clicado === false) { // se clicado for false 
        clicado = true; // clicado vira verdadeiro
        mensagem.textContent = "Você clicou seu rapaz!"; // o texto acima vira "Você clicou seu rapaz!"
        mensagem.style.color = "navy"; // cor do texto vai para navy
    } else {
        clicado = false; // clicado vira falso
        mensagem.textContent = "Clica no botão seu rapaz"; // mensagem do texto volta para o original "Clica no botão seu rapaz"
        mensagem.style.color = "black"; // cor do texto volta para o preto 
    }
});

// Contador

let contador = 0; // fica FORA da função para guardar os valores
let textoContador = document.getElementById("contador"); // pega o contador pelo id feito no html

botao.addEventListener("click", function () {
    contador = contador + 1; // soma ao contador + 1, quando for clicado
    textoContador.textContent = contador; // mostra o valor na página com contador ( contador = número de vezes clicado )
});

let zerar = document.getElementById("zerar") // pega o botão zerar pelo elemento id 

zerar.addEventListener("click", function () { // função do botão contador
    contador = 0; // contador volta ao 0
    textoContador.textContent = contador; // mostra o contador ( variavel do número )
});

