
const input = document.getElementById('ingresar-tarea');
const boton = document.querySelector('button');
const listaDeTareas = document.getElementById('lista-tareas');

const agregarTarea = () => {
  if(input.value){
    let nuevaTarea = document.createElement('div');
    nuevaTarea.classList.add('tarea');

    let texto = document.createElement('p');
    texto.innerText = input.value;
    nuevaTarea.appendChild(texto);

    //iconos

    let iconos = document.createElement('div');
    iconos.classList.add('iconos');
    nuevaTarea.appendChild(iconos);

    let completar = document.createElement('i');
    completar.classList.add('bi', 'bi-check-circle-fill', 'icono-completar'); //bootstrap
    //evento para nuevo boton completr
    completar.addEventListener('click', completarTarea);

    let eliminar = document.createElement('i');
    eliminar.classList.add('bi', 'bi-trash3-fill', 'icono-eliminar'); //bootstrap
    //evento para nuevo boton eliminar
    eliminar.addEventListener('click',eliminarTarea);

    let editar = document.createElement('i');
    editar.classList.add('bi', 'bi-pencil-square', 'icon-editar');
    editar.addEventListener('click',editarTarea);

    iconos.append(completar,eliminar,editar);

    //LIsta de Tareas

    listaDeTareas.appendChild(nuevaTarea);

  } else {
    alert('Por favor ingresa una tarea.');
  }
}

const completarTarea = (e) => {
  let tarea = e.target.parentNode.parentNode; //blanco del evento, es una forma de decirle a js que "suba" dos niveles en el árbol del DOM desde el elemento clicado para encontrar y modificar el elemento contenedor de la tarea completa.
  tarea.classList.toggle('completada'); //toggle() alterna la clase. Si el elemento(tarea) tiene la clase completada se elimina, si no la tiene la agrega

}

const eliminarTarea = (e) => {
  let tarea = e.target.parentNode.parentNode;
  tarea.remove(); //elinina la tarea en la parte que se hizo click
}
 const editarTarea = (e) => {
  let tarea = e.target.parentNode.parentNode;
  let textoEditar = tarea.querySelector('p');
 // Asegurarse de que haya algo en el input para la edición
  if (input.value.trim() !== '') {
    textoEditar.innerText = input.value;
    input.value = ''; // Opcional: Limpiar el input después de editar
  } else {
    alert('Por favor ingresa un nuevo valor para editar la tarea.');
  }
 }

//Evento para agregar tarea
boton.addEventListener('click',agregarTarea);
//evento keydown, se desencadena cuando se presiona una tecla 
input.addEventListener('keydown', (e) => {
  if(e.key==='Enter'){
    agregarTarea(); //Con .key podemos extraer esa tecla y podemos condicionar lo que ocurre con una funcion
  }
});


//editar y mostrar numero de tareas
