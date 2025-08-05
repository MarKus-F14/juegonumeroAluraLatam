let numeroSecreto = 0;
let intentos = 0;
let listaNumeroSorteado = [];
let numeroMaximo = 10;


function asignarTextoElemento(Elemento, texto){
    let elementoHTML = document.querySelector(Elemento);  
        elementoHTML.innerHTML = texto;
        return;
}

function verificarIntento(){
    let number = parseInt(document.getElementById('UserValue').value);

     console.log(intentos);
    if(number === numeroSecreto){
     asignarTextoElemento('p',`You got the number right in ${intentos} ${(intentos === 1) ? 'once' : 'times'}`);
     document.getElementById('reiniciar').removeAttribute('disabled')

    }else{
        if (number > numeroSecreto){
            asignarTextoElemento('p','The secret number is less');
        } else{
            asignarTextoElemento('p','The secret number is higher');
        }
        intentos++;
        boxclean();
    }
     return;
}

function boxclean(){
    document.querySelector('#UserValue').value = '';
}

function GenerarNumeroSecreto() {
    let numeroGenerado = Math.floor(Math.random()*numeroMaximo)+1;

 console.log(numeroGenerado);
 console.log(listaNumeroSorteado);
   
   if(listaNumeroSorteado.length == numeroMaximo){
      asignarTextoElemento('p', 'all possible numbers have been extracted.')
    }else{
        if(listaNumeroSorteado.includes(numeroGenerado)){
        return GenerarNumeroSecreto();

        }else{
            listaNumeroSorteado.push(numeroGenerado);
            return numeroGenerado;
        }
    }
}

function InitialConditions(){
    asignarTextoElemento("h1", "Secret Number Game Ultrax"); 
    asignarTextoElemento("p", `Select one number between 1 to ${numeroMaximo}`);
    numeroSecreto = GenerarNumeroSecreto();
    intentos = 1;

}

function RestartGame() {
    boxclean();
    InitialConditions();
    document.querySelector('#reiniciar').setAttribute('disabled', 'true');
    


}

InitialConditions();

//;p
