const cronometro = document.getElementById('cronometro')
const btnInicioPausa = document.getElementById('inicio-pausa');
const btnReiniciar = document.getElementById('reiniciar');

let [horas, minutos, segundos] = [0,0,0];
let intervaloTiempo;
let estadoCronometro = 'pausado';;

const actualizarCoronometro = () => {
  segundos++;

  if (segundos / 60 === 1) {
    segundos = 0;
    minutos++;

    if (minutos / 60 === 1) {
      minutos = 0;
      horas++;
    }
  }

  // Agregar un cero a la izquierda si es necesario.
  const segundosConFormato = asignarFormato(segundos);
  const minutosConFormato = asignarFormato(minutos);
  const horasConFormato = asignarFormato(horas);

  cronometro.innerText = `${horasConFormato}:${minutosConFormato}:${segundosConFormato}`;
}

const asignarFormato = (unidadTiempo) => unidadTiempo<10 ? '0'+unidadTiempo : unidadTiempo;



btnInicioPausa.addEventListener('click', function() {
  if (estadoCronometro === 'pausado') {
    // LLamar a la funcion cronometro cada 1000 milisegundos.
    intervaloTiempo = window.setInterval(actualizarCoronometro, 1000);
    // Si el cronometro esta pausado, se muestra la flecha >
    // y se debe cambiar a || porque va a iniciar.
    btnInicioPausa.innerHTML = `<i class="bi bi-pause" id="boton-inicio-pausa"></i>`;
    btnInicioPausa.classList.remove('iniciar');
    btnInicioPausa.classList.add('pausar');
    // Actualizar el estado del cronometro.
    estadoCronometro = 'andando';
  } else {
    // Detener el cronometro al eliminar el intervalo de tiempo 
    // usado para llamar a la funcion actualizarCronometro().
    window.clearInterval(intervaloTiempo);
    // Actualizar los botones y el estado del cronometro.
    document.getElementById('boton-inicio-pausa').innerHTML = `<i class="bi bi-play-fill" id="boton-inicio-pausa"></i>`;
    btnInicioPausa.classList.remove('pausar');
    btnInicioPausa.classList.add('iniciar');
    estadoCronometro = 'pausado';
  }
});

btnReiniciar.addEventListener('click', function() {
  // Eliminar el intervalo.
  window.clearInterval(intervaloTiempo);

  // Segundos, minutos y horas.
  segundos = 0;
  minutos = 0;
  horas = 0;
  cronometro.innerHTML = '00:00:00';

  // Botones.
  btnInicioPausa.innerHTML = `<i class="bi bi-play-fill" id="inicio"></i>`;
  btnInicioPausa.classList.remove('pausar');
  btnInicioPausa.classList.add('iniciar');

  // Estado.
  estadoCronometro = 'pausado';
});