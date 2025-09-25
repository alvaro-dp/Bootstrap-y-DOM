const inputRojo = document.getElementById('rojo');
const inputVErde = document.getElementById('verde');
const inputAzul = document.getElementById('azul');

const textoRojo = document.getElementById('texto-rojo');
const textoVErde = document.getElementById('texto-verde');
const textoAzul = document.getElementById('texto-azul');

let rojo= inputRojo.value;
let verde= inputVErde.value;
let azul= inputAzul.value;

textoRojo.innerText = rojo;
textoVErde.innerText = verde;
textoAzul.innerText = azul;

const actualizarColor = (rojo,verde,azul) => {
  const colorRGB = `rgb(${rojo},${verde},${azul})`;
  document.body.style.backgroundColor = colorRGB;
}

inputRojo.addEventListener('change', (e)=>{
  rojo = e.target.value;
  textoRojo.innerText=rojo;
  actualizarColor(rojo, verde, azul);
})

inputVErde.addEventListener('change', (e)=>{
  verde = e.target.value;
  textoVErde.innerText=verde;
  actualizarColor(rojo, verde, azul);
})

inputAzul.addEventListener('change', (e)=>{
  azul = e.target.value;
  textoAzul.innerText=azul;
  actualizarColor(rojo, verde, azul);
})