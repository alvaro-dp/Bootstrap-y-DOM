const boton = document.querySelector('button');
const color = document.getElementById('color');
const colorBoton = document.getElementById('boton-color');

 function generarAleatorio(){
    let digitos = '0123456789ABCDEF';
    let colorHex = '#';

    for(let i=0; i<6; i++){
        let indAleatorio = Math.floor(Math.random() * 16);
        colorHex += digitos[indAleatorio];
    }
    return colorHex;
 }

 boton.addEventListener('click', function (){
    let colorAleatorio = generarAleatorio();
    //Actualiza el texto
    color.textContent = colorAleatorio;
    //Actualiza el color de fondo
    document.body.style.backgroundColor = colorAleatorio;
    //Actualiza el color del boton
    colorBoton.style.backgroundColor = colorAleatorio;
 })