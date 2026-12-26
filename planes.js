const PLANES=["Ronda de perritos","Jugar Roblox","Picnic con helado de mora","Ver una película","Contar cuántas veces se cae patinando","Armar algo juntos","Conseguir té de tilo para los 2","Ir a un mirador","Disfrutar la nieve juntos","Cocinar juntos","Volar en parapente"];
PLANES.forEach(p=>{
  const b=document.createElement("button");let ok=false;
  try{ok=localStorage.getItem("plan:"+p)==="1"}catch{}
  const ver=()=>b.textContent=(ok?"☑ ":"☐ ")+p;
  b.onclick=()=>{ok=!ok;ver();nota(ok?84:72);try{localStorage.setItem("plan:"+p,ok?"1":"0")}catch{}};
  ver();$("#lista").append(b);
});
