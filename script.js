const NAMESPACE = 'contador-daylis';
const KEY_SUMAS  = 'sumas-v2';
const KEY_RESTAS = 'restas-v2';
const API = 'https://abacus.jasoncameron.dev';
const BASE = 185;

const num = document.getElementById('num');
const btn = document.getElementById('btn');
const btnRestar = document.getElementById('btn-restar');
const err = document.getElementById('err');

async function obtenerValor(key){
  const r = await fetch(`${API}/get/${NAMESPACE}/${key}`);
  if(r.ok) return (await r.json()).value;
  if(r.status === 404) return 0;
  throw new Error('HTTP ' + r.status);
}

async function cargar(){
  try{
    const [sumas, restas] = await Promise.all([
      obtenerValor(KEY_SUMAS),
      obtenerValor(KEY_RESTAS)
    ]);
    mostrar(BASE + sumas - restas);
  }catch(e){ fallo(e); }
}

async function sumar(){
  btn.disabled = true; err.textContent = '';
  try{
    const r = await fetch(`${API}/hit/${NAMESPACE}/${KEY_SUMAS}`);
    if(!r.ok) throw new Error('HTTP ' + r.status);
    const sumas = (await r.json()).value;
    const restas = await obtenerValor(KEY_RESTAS);
    mostrar(BASE + sumas - restas);
  }catch(e){ fallo(e); }
  btn.disabled = false;
}

async function restar(){
  btnRestar.disabled = true; err.textContent = '';
  try{
    const r = await fetch(`${API}/hit/${NAMESPACE}/${KEY_RESTAS}`);
    if(!r.ok) throw new Error('HTTP ' + r.status);
    const restas = (await r.json()).value;
    const sumas = await obtenerValor(KEY_SUMAS);
    mostrar(BASE + sumas - restas);
  }catch(e){ fallo(e); }
  btnRestar.disabled = false;
}

function mostrar(v){
  num.classList.remove('loading');
  num.textContent = v;
}
function fallo(e){
  num.classList.remove('loading');
  num.textContent = '—';
  err.textContent = 'No se pudo conectar con el contador.';
  console.error(e);
}

btn.addEventListener('click', sumar);
btnRestar.addEventListener('click', restar);
cargar();
