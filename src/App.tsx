import { useState, useEffect, Profiler, memo, useMemo } from 'react';
import type { ProfilerOnRenderCallback } from 'react';
import { Global } from '@emotion/react';
import { globalStyles, Layout, Header, Section, Controls, Stats, Button, Select, Input, ProductRow } from './styles';
type Product = {
  id: number;
  name: string;
  category: string;
  price: number;
};

type SummaryProps = { category: string };
type ProductListProps = { items: Product[]; onAdd: (id: number) => void };

const PRODUCTS: Product[] = Array.from({length: 1200}, (_, i) => ({id:i+1, name:`Producto ${i+1}`, category:['Audio','Hogar','Informática'][i%3], price:10+(i*17)%900}));
function calculate(products: Product[], category: string) {
  console.count('Cálculo de catálogo');
  console.time('Catálogo');
  const start = performance.now();
  const items = products.filter(p => category === 'Todos' || p.category === category);
  // Carga artificial y determinista para el taller. No usar en producción.
  let checksum = 0;
  for(let i=0;i<3500000;i++) checksum += Math.sqrt((i%997)+items.length);
  const total = items.reduce((sum,p)=>sum+p.price,0);
  console.timeEnd('Catálogo');
  return {items,total,checksum:Math.round(checksum),ms:performance.now()-start};
}
const Summary = memo(function Summary({category}: SummaryProps) {
  console.count('Render Summary');
  return <Section><h2>Sección seleccionada</h2><strong>{category}</strong><p>Solo depende de la categoría.</p></Section>;
})
const ProductList = memo(function ProductList({items, onAdd}: ProductListProps) {
  console.count('Render ProductList');
  return <Section><h2>Productos (primeros 8)</h2>{items.slice(0,8).map(p=><ProductRow key={p.id}><span>{p.name} · {p.price} €</span><Button onClick={()=>onAdd(p.id)}>Añadir</Button></ProductRow>)}</Section>;
})

function SearchBox() {
  const [query,setQuery] = useState('');
  const [running,setRunning] = useState(false);
  const [message,setMessage] = useState('');
  // El identificador se pierde cuando el componente vuelve a renderizarse.
  let timeoutId: ReturnType<typeof setTimeout> | undefined;
  function start() {
    setRunning(true); setMessage('Buscando…');
    timeoutId = setTimeout(()=>{setMessage(`Búsqueda terminada: ${query}`);setRunning(false);},5000);
  }
  function cancel() {
    clearTimeout(timeoutId); setRunning(false);setMessage('Cancelada');
  }
  function focus() { /* TODO: enfocar el input sin buscarlo en el DOM */ }
  return <Section><h2>Búsqueda simulada · reto final</h2><Input placeholder="Escribe una consulta" value={query} onChange={e=>setQuery(e.target.value)}/><Button onClick={focus}>Enfocar</Button><Button disabled={running} onClick={start}>Buscar (5 s)</Button><Button disabled={!running} onClick={cancel}>Cancelar</Button><p>{message || 'Sin búsqueda'}</p></Section>;
}
const profile: ProfilerOnRenderCallback = (id, phase, actualDuration) => { console.log(`[Profiler] ${id} | ${phase} | ${actualDuration.toFixed(2)} ms`); };
export default function App() {
  const [seconds,setSeconds] = useState(0);
  const [clock,setClock] = useState(false);
  const [category,setCategory] = useState('Todos');
  const [cart,setCart] = useState<number[]>([]);
  useEffect(()=>{if(!clock)return;const id=setInterval(()=>setSeconds(s=>s+1),1000);return ()=>clearInterval(id);},[clock]);
  console.count('Render App');
  const result = useMemo(
  () => calculate(PRODUCTS, category),
  [category]
);
  const add = (id: number) => setCart(previous=>[...previous,id]);
  return <Layout><Global styles={globalStyles}/><Header><small>LABORATORIO REACT / RENDIMIENTO</small><h1>Catálogo de productos</h1><p>El reloj modifica el padre, pero no el catálogo.</p></Header><Controls><Button onClick={()=>setSeconds(s=>s+1)}>Cambiar padre +1</Button><Button onClick={()=>setClock(v=>!v)}>{clock?'Pausar reloj':'Iniciar reloj'}</Button><strong>Reloj: {seconds} s</strong><strong>Cesta: {cart.length}</strong><Select value={category} onChange={e=>setCategory(e.target.value)}>{['Todos','Audio','Hogar','Informática'].map(c=><option key={c}>{c}</option>)}</Select></Controls><Stats><Section><small>Productos</small><h2>{result.items.length}</h2></Section><Section><small>Total catálogo</small><h2>{result.total.toLocaleString('es-ES')} €</h2></Section><Section><small>Último cálculo (no tiempo de render)</small><h2>{result.ms.toFixed(2)} ms</h2></Section></Stats><p>Abre la consola (F12). Los contadores muestran ejecuciones, no cambios visuales.</p><Profiler id="Summary" onRender={profile}><Summary category={category}/></Profiler><Profiler id="ProductList" onRender={profile}><ProductList items={result.items} onAdd={add}/></Profiler><SearchBox/></Layout>;
//const valor = useMemo(() => calcular(dato), [dato]);

}