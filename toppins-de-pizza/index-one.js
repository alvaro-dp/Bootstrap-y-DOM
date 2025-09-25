const listaT = document.getElementById('lista-toppins');

const toppinNuevo = document.createElement('li');
toppinNuevo.classList.add('topping', 'marron');
toppinNuevo.innerText = 'Queso';

listaT.append(toppinNuevo);

const quitar =listaT.children[1];

quitar.remove();