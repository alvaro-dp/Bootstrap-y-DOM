let botonElemento =document.getElementById('boton-cambiar-cita');
let citaElemento =document.getElementById('cita');
let autorElemento =document.getElementById('autor');

const generarAleatorio = (min,max) => Math.floor(Math.random()*(max-min)+min)

const cambiarCita = () => {
  let indiceAleatorio = generarAleatorio(0, citas.length);
  citaElemento.innerText = `"${citas[indiceAleatorio].texto}"`;
  autorElemento.innerText = citas[indiceAleatorio].autor;
}

cambiarCita();

botonElemento.addEventListener('click',cambiarCita);