
let altura = 0;
let largura = 0;
let vidas = 1;
let tempoRestante = 15; // tempo restante do game
let mosquito = document.createElement("img");
let nivelJogo = location.search
let criaMosquitoTempo = 1500

nivelJogo = nivelJogo.replace("?", "");

if (nivelJogo === "normal") {
    // 1500 segundos
    criaMosquitoTempo = 1500;
} else if(nivelJogo === "dificil") {
    // 1000 segundos
    criaMosquitoTempo = 1000;
} else if(nivelJogo === "chucknorris"){
    // 750 segundos
    criaMosquitoTempo = 750;
}

function ajustaTamanhoPalcoJogo() {
    altura = innerHeight;
    largura = innerWidth;

};

ajustaTamanhoPalcoJogo()

let cronometro = setInterval(() => {
    tempoRestante -= 1    
    if(tempoRestante < 0 ) {
        clearInterval(cronometro);
        location.href = "vitoria.html";
    } else {
        document.querySelector(".cronometro").innerText = `Tempo restante: ${tempoRestante}`;
    }
}, 1000)


function posicaoRandomica() {    

    // remover o mosquito anterior
    if (document.getElementById("mosquito")) {
        document.getElementById("mosquito").remove();
        
        if(vidas >= 3 ) {
            location.href = "fim_de_jogo.html";
        } else {
            // Vida do game
            document.getElementById("v" + vidas).src = "image/coracao_vazio.png";
            vidas++
        };    
    }

    // Criando a posição randomica
    let posisaoX = Math.floor(Math.random() * largura) - 90;
    let posisaoY = Math.floor(Math.random() * altura) - 90;

    posisaoX = posisaoX < 0 ? posisaoX = 0: posisaoX
    posisaoY = posisaoY < 0 ? posisaoY = 0: posisaoY
    
    // Criar o elemento html    
    
    mosquito.src = "image/mosca.png";
    mosquito.className = `mosquito1 ${ladoAleatorio()}`;
    mosquito.style.left = posisaoX + "px";
    mosquito.style.top = posisaoY + "px";
    mosquito.style.position = "absolute"
    mosquito.id = "mosquito"  
    mosquito.onclick = function () {
            this.remove()
        }  

    document.body.appendChild(mosquito);

    tamanhoRandomico();
    ladoAleatorio();
}

posicaoRandomica()

// Chama a função a cada 1 segundo (1000 ms)
setInterval(() => {
    posicaoRandomica();    
}, criaMosquitoTempo);

function tamanhoRandomico() {
    let tamanhoMax = 100;
    
    // Criando o tamanho randomico 
    let x = Math.floor(Math.random() * tamanhoMax);
    x = x < 20 ? 26 * 3 : x;

    // Adicionando o tamnaho randomico
    if(document.querySelector(".mosquito1")) {
        let mosquitoTamanhoRandom = document.querySelector(".mosquito1");
        mosquitoTamanhoRandom.style.width = x + "px";
        mosquitoTamanhoRandom.style.height = x + "px";
    }
};

function ladoAleatorio() {
    let classe = Math.floor(Math.random() * 2);

    switch(classe) {
        case 0:
            return "ladoA";
        case 1: 
            return "ladoB";
    }
};
