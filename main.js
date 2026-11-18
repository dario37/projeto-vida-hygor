con



for (let i = 0; i < botoes.length; i++) {
    botoes[i].onclick = function () {

        for (let j = 0; j < botoes.length; j++) {
            botoes[j].classList.remove("ativo");
        }

        botoes[i].classList.add("ativo");
        texto[i].classList.add
    };
}

const contadores = document.querySelectorAll(".contador");
const tempoObjetivo1 = new Date("2026-12-18T00:00:00");


contadores = [0].textContent = calculaTempo(tempoObjetivo1);

function calculaTempo(tempoObjetivo) {
    let tempoAtual = new Date();
    let tempoFinal = tempoObjetivo - tempoAtual;
    let segundos = Math.floor(tempoFinal / 1000);
    let minutos = Math.floor(segundos / 60);
    let horas = Math.floor(minutos / 60)
    let dias = Math.floor(horas / 24);

    segundos %= 60;
    minutos %= 60;
    horas %= 24;
if(tempoFinal > 0){

    return (dias + " dias " + horas + " horas " + minutos + " minutos " + segundos + " segundos ");
}else
    return "muchas cracias mi hermano"
}

function atualiaCronometro(){
    for (let i=0;< contadores.length; i++){
        contadores[i].textContent = calculaTempo(tempos[i]);
    }
    
}

function comecaCronometro(){
    atualiaCronometro();
    setInterval(atualiaCronometro, 1000;) 
        
}

comecaCronometro();