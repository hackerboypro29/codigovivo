"use strict";
/* Editor con preview en vivo (debounce), sandbox y Supabase solo con clic explícito. */
const CVEditor=(()=>{
const esc=s=>String(s).replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
const safeJSON=s=>JSON.stringify(String(s)).replace(/<\/script/gi,"<\\/script");
const CONSOLE=`<script>
(function(){var send=function(k,m){try{parent.postMessage({cv:1,kind:k,msg:String(m)},"*")}catch(e){}};
["log","info","warn","error"].forEach(function(k){var o=console[k];console[k]=function(){send(k,[].slice.call(arguments).map(function(x){try{return typeof x==="object"?JSON.stringify(x):String(x)}catch(e){return String(x)}}).join(" "));o.apply(console,arguments)}});
window.addEventListener("error",function(e){send("error",e.message||"Error")});
window.addEventListener("unhandledrejection",function(e){send("error",(e.reason&&e.reason.message)||e.reason)});})();
<\/script>`;
function webDoc(html,css,js){
 return "<!DOCTYPE html><html><head><meta charset=utf-8><meta name=viewport content='width=device-width,initial-scale=1'>"+CONSOLE+
 "<style>"+String(css).replace(/<\/style/gi,"<\\/style")+"</style></head><body>"+html+
 "<script>try{\n"+String(js).replace(/<\/script/gi,"<\\/script")+"\n}catch(e){console.error(e.message)}<\/script></body></html>";
}
function reactDoc(code,lang){
 const errTitle=lang==="en"?"Something to fix":"Algo que corregir";
 return `<!DOCTYPE html><html><head><meta charset=utf-8><meta name=viewport content="width=device-width,initial-scale=1">${CONSOLE}
<style>body{font-family:system-ui,sans-serif;margin:0;padding:24px;background:#0b1122;color:#eef2ff}button{font:inherit;font-weight:700;border:0;border-radius:10px;padding:.6rem 1rem;background:#3ecf8e;cursor:pointer}.err{background:#3a1420;border:1px solid #ff7a7a;padding:16px;border-radius:12px;white-space:pre-wrap}</style>
<script crossorigin src="https://unpkg.com/react@18.3.1/umd/react.production.min.js"><\/script>
<script crossorigin src="https://unpkg.com/react-dom@18.3.1/umd/react-dom.production.min.js"><\/script>
<script src="https://unpkg.com/@babel/standalone@7.26.4/babel.min.js"><\/script></head>
<body><div id="root"></div><script>
(function(){
 var root=document.getElementById("root");
 function fail(e){root.innerHTML="";var d=document.createElement("div");d.className="err";d.textContent=${safeJSON(errTitle)}+": "+(e&&e.message||e);root.appendChild(d);console.error(e&&e.message||e)}
 try{
  if(!window.React||!window.ReactDOM||!window.Babel) throw new Error("CDN no disponible / CDN unavailable");
  var src=${safeJSON(code)};
  var out=Babel.transform(src,{presets:[["react",{runtime:"classic"}]]}).code;
  var fn=new Function("React","useState","useEffect","useMemo","useRef","useContext","useReducer",out+"\\nreturn typeof App!=='undefined'?App:null;");
  var App=fn(React,React.useState,React.useEffect,React.useMemo,React.useRef,React.useContext,React.useReducer);
  if(!App) throw new Error("Define function App() { … }");
  ReactDOM.createRoot(root).render(React.createElement(App));
 }catch(e){fail(e)}
})();
<\/script></body></html>`;
}
function supabaseDoc(code,url,key){
 return `<!DOCTYPE html><html><head><meta charset=utf-8>${CONSOLE}
<script src="https://cdn.jsdelivr.net/npm/@supabase/supabase-js@2.47.10/dist/umd/supabase.js"><\/script></head>
<body><script>
(async function(){
 try{
  if(!window.supabase) throw new Error("CDN no disponible / CDN unavailable");
  var client=window.supabase.createClient(${safeJSON(url)},${safeJSON(key)});
  var fn=new Function("supabase","return (async()=>{\\n"+${safeJSON(code)}+"\\n})()");
  var result=await fn(client);
  parent.postMessage({cv:1,kind:"result",msg:JSON.stringify(result,null,2)},"*");
 }catch(e){parent.postMessage({cv:1,kind:"error",msg:String(e&&e.message||e)},"*")}
})();
<\/script></body></html>`;
}
const TEMPLATES={
web:lang=>lang==="en"?{
html:`<main class="card">
  <h1>My first live page</h1>
  <p>Edit the code and watch this preview change.</p>
  <button id="go">Count: <b id="n">0</b></button>
</main>`,
css:`body{font-family:system-ui;background:#0b1122;color:#eef2ff;display:grid;place-items:center;min-height:100vh;margin:0}
.card{background:#141d3d;border:1px solid #22305e;border-radius:20px;padding:2rem;max-width:420px}
button{font:inherit;font-weight:800;border:0;border-radius:12px;padding:.7rem 1.1rem;background:#3ecf8e;cursor:pointer}`,
js:`let n = 0;
document.querySelector("#go").addEventListener("click", () => {
  n++;
  document.querySelector("#n").textContent = n;
  console.log("Clicks:", n);
});`}:{
html:`<main class="card">
  <h1>Mi primera página viva</h1>
  <p>Edita el código y mira cómo cambia esta vista previa.</p>
  <button id="go">Cuenta: <b id="n">0</b></button>
</main>`,
css:`body{font-family:system-ui;background:#0b1122;color:#eef2ff;display:grid;place-items:center;min-height:100vh;margin:0}
.card{background:#141d3d;border:1px solid #22305e;border-radius:20px;padding:2rem;max-width:420px}
button{font:inherit;font-weight:800;border:0;border-radius:12px;padding:.7rem 1.1rem;background:#3ecf8e;cursor:pointer}`,
js:`let n = 0;
document.querySelector("#go").addEventListener("click", () => {
  n++;
  document.querySelector("#n").textContent = n;
  console.log("Clics:", n);
});`},
react:lang=>lang==="en"?`function App() {
  const [tasks, setTasks] = useState(["Learn JSX", "Use state"]);
  const [text, setText] = useState("");
  return (
    <main>
      <h1>Live React</h1>
      <p>Type in the editor: this preview updates by itself.</p>
      <input value={text} onChange={e => setText(e.target.value)} placeholder="New task" />
      <button onClick={() => { if (text) { setTasks([...tasks, text]); setText(""); } }}>Add</button>
      <ul>{tasks.map((t, i) => <li key={i}>{t}</li>)}</ul>
    </main>
  );
}`:`function App() {
  const [tareas, setTareas] = useState(["Aprender JSX", "Usar estado"]);
  const [texto, setTexto] = useState("");
  return (
    <main>
      <h1>React en vivo</h1>
      <p>Escribe en el editor: esta vista se actualiza sola.</p>
      <input value={texto} onChange={e => setTexto(e.target.value)} placeholder="Nueva tarea" />
      <button onClick={() => { if (texto) { setTareas([...tareas, texto]); setTexto(""); } }}>Añadir</button>
      <ul>{tareas.map((t, i) => <li key={i}>{t}</li>)}</ul>
    </main>
  );
}`,
supabase:lang=>lang==="en"?`// Runs ONLY when you click Run, against YOUR project.
const { data, error } = await supabase
  .from("tareas")
  .select("id,titulo,hecha")
  .order("created_at", { ascending: false })
  .limit(10);
return { data, error };`:`// Se ejecuta SOLO al pulsar Ejecutar, contra TU proyecto.
const { data, error } = await supabase
  .from("tareas")
  .select("id,titulo,hecha")
  .order("created_at", { ascending: false })
  .limit(10);
return { data, error };`,
sql:{es:`-- Tabla con dueño + RLS (cópialo en el SQL Editor de tu proyecto)
create table public.tareas (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null default auth.uid(),
  titulo text not null,
  hecha boolean not null default false,
  created_at timestamptz not null default now()
);
alter table public.tareas enable row level security;
create policy "dueño lee" on public.tareas
  for select using (auth.uid() = user_id);
create policy "dueño crea" on public.tareas
  for insert with check (auth.uid() = user_id);`,
en:`-- Owned table + RLS (copy into your project's SQL Editor)
create table public.tareas (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null default auth.uid(),
  titulo text not null,
  hecha boolean not null default false,
  created_at timestamptz not null default now()
);
alter table public.tareas enable row level security;
create policy "owner reads" on public.tareas
  for select using (auth.uid() = user_id);
create policy "owner creates" on public.tareas
  for insert with check (auth.uid() = user_id);`}
};
function debounce(fn,ms){let h;return(...a)=>{clearTimeout(h);h=setTimeout(()=>fn(...a),ms)}}
function render(el,ctx){
 const {lang,t}=ctx;let mode=ctx.mode||"web",file="html",width="100%";
 let web=TEMPLATES.web(lang),react=TEMPLATES.react(lang),sb=TEMPLATES.supabase(lang),sql=TEMPLATES.sql[lang];
 let conn={url:"",key:""}; // solo memoria de esta sesión; nunca localStorage
 let logs=[];
 el.innerHTML=`
 <div class="edtabs" role="tablist" aria-label="${esc(t.editor)}">
  ${[["web","HTML · CSS · JS"],["react","JSX · React"],["supabase","Supabase"]].map(([m,n])=>`<button class="edtab" role="tab" data-mode="${m}" aria-selected="${m===mode}">${n}</button>`).join("")}
  <span class="live" style="margin-left:auto"><i></i>${esc(t.livePreview)}</span>
 </div>
 <div class="mobiletabs"><button class="edtab" data-show="code">${esc(t.code)}</button><button class="edtab" data-show="preview">${esc(t.preview)}</button></div>
 <div id="edbody"></div>`;
 const body=el.querySelector("#edbody");
 function consoleHTML(){return `<div class="console" aria-live="polite">${logs.length?logs.map(l=>`<div class="${l.k==="error"?"e":""}">${esc(l.m)}</div>`).join(""):esc(t.consoleEmpty)}</div>`}
 function controls(){
  return `<span style="margin-left:auto" class="row">
   ${[["100%",t.desktop],["768px",t.tablet],["390px",t.mobile]].map(([w,n])=>`<button class="iconbtn" data-w="${w}" aria-pressed="${width===w}">${esc(n)}</button>`).join("")}
   <button class="iconbtn" data-act="refresh">${esc(t.refresh)}</button>
   <button class="iconbtn" data-act="full">${esc(t.fullscreen)}</button></span>`;
 }
 function paint(){
  logs=[];
  if(mode==="supabase"){paintSupabase();return}
  const files=mode==="web"?[["html","index.html"],["css","styles.css"],["js","app.js"]]:[["jsx","App.jsx"]];
  if(mode==="react")file="jsx"; else if(file==="jsx")file="html";
  body.innerHTML=`<div class="split" data-show="code">
   <div class="pane codepane"><div class="panebar">
    ${files.map(([f,n])=>`<button class="filetab" data-file="${f}" aria-selected="${f===file}">${n}</button>`).join("")}
    <span style="margin-left:auto" class="row">
     <button class="iconbtn" data-act="reset">${esc(t.reset)}</button>
     <button class="iconbtn" data-act="copy">${esc(t.copy)}</button>
     <button class="iconbtn" data-act="download">${esc(t.download)}</button></span></div>
    <textarea class="code" id="edcode" spellcheck="false" aria-label="${esc(t.code)}"></textarea></div>
   <div class="pane previewpane"><div class="panebar"><span class="live"><i></i>${esc(t.preview)} · ${esc(t.auto)}</span>${controls()}</div>
    <div class="framewrap"><iframe class="preview" title="${esc(t.preview)}" sandbox="allow-scripts"></iframe></div>
    <div id="edconsole">${consoleHTML()}</div></div></div>
   <p class="muted small">${esc(t.editorHint)}</p>`;
  const ta=body.querySelector("#edcode"),frame=body.querySelector("iframe");
  ta.value=mode==="web"?web[file]:react;
  frame.style.width=width;frame.style.maxWidth="100%";
  const update=()=>{logs=[];frame.srcdoc=mode==="web"?webDoc(web.html,web.css,web.js):reactDoc(react,lang);const c=body.querySelector("#edconsole");if(c)c.innerHTML=consoleHTML()};
  const auto=debounce(update,350);
  ta.addEventListener("input",()=>{if(mode==="web")web[file]=ta.value;else react=ta.value;auto()});
  ta.addEventListener("keydown",e=>{if(e.key==="Tab"){e.preventDefault();ta.setRangeText("  ",ta.selectionStart,ta.selectionEnd,"end");ta.dispatchEvent(new Event("input"))}});
  wire(update,ta,frame);
  update();
 }
 function paintSupabase(){
  body.innerHTML=`<div class="warn"><b>${esc(t.sbSafetyTitle)}</b> ${esc(t.sbSafety)}</div>
  <div class="split" data-show="code" style="margin-top:1rem">
   <div class="pane codepane"><div class="panebar"><span class="filetab" aria-selected="true">query.js</span>
    <span style="margin-left:auto" class="row"><button class="iconbtn" data-act="reset">${esc(t.reset)}</button>
    <button class="iconbtn" data-act="copy">${esc(t.copy)}</button></span></div>
    <textarea class="code" id="edcode" spellcheck="false" aria-label="Supabase"></textarea>
    <div style="padding:1rem" class="grid">
     <label>${esc(t.sbUrl)}<br><input type="url" id="sburl" style="width:100%" placeholder="https://tu-proyecto.supabase.co" autocomplete="off"></label>
     <label>${esc(t.sbKey)}<br><input type="password" id="sbkey" style="width:100%" autocomplete="off"></label>
     <button class="btn" id="sbrun">▶ ${esc(t.runQuery)}</button>
     <span class="muted small">${esc(t.sbSession)}</span></div></div>
   <div class="pane previewpane"><div class="panebar"><span class="live"><i></i>${esc(t.queryPreview)}</span></div>
    <div id="sbpreview" style="padding:1.1rem"></div>
    <div id="edconsole">${consoleHTML()}</div>
    <iframe class="preview" title="Supabase" sandbox="allow-scripts" style="display:none"></iframe></div></div>
  <div class="card" style="margin-top:1rem"><div class="row spread"><h3>SQL · RLS</h3>
   <span class="row"><button class="iconbtn" id="sqlcheck">${esc(t.checkSql)}</button><button class="iconbtn" id="sqlcopy">${esc(t.copy)}</button></span></div>
   <p class="muted small">${esc(t.sqlNote)}</p>
   <textarea class="code" id="sqlcode" style="min-height:230px;border-radius:12px" spellcheck="false" aria-label="SQL"></textarea>
   <p id="sqlmsg" class="small" aria-live="polite"></p></div>`;
  const ta=body.querySelector("#edcode"),frame=body.querySelector("iframe"),prev=body.querySelector("#sbpreview");
  ta.value=sb;body.querySelector("#sqlcode").value=sql;
  const summary=()=>{
   const table=(sb.match(/\.from\(["']([^"']+)["']\)/)||[])[1]||"—";
   const ops=["select","insert","update","delete","eq","gt","lt","order","limit","range"].filter(o=>new RegExp("\\."+o+"\\(").test(sb));
   prev.innerHTML=`<p class="muted small">${esc(t.sbAutoNote)}</p><h3>${esc(t.table)}: <code>${esc(table)}</code></h3>
    <p>${ops.map(o=>`<span class="pill">.${o}()</span>`).join(" ")||"—"}</p>
    <div class="codebox"><pre>${esc(sb)}</pre></div>`;
  };
  const auto=debounce(summary,250);
  ta.addEventListener("input",()=>{sb=ta.value;auto()}); // vista sí; base de datos NO
  body.querySelector("#sbrun").addEventListener("click",()=>{
   conn.url=body.querySelector("#sburl").value.trim();conn.key=body.querySelector("#sbkey").value.trim();
   logs=[];
   if(!/^https:\/\/[a-z0-9-]+\.supabase\.co\/?$/i.test(conn.url)||!conn.key){
    logs=[{k:"error",m:t.sbNeed}];body.querySelector("#edconsole").innerHTML=consoleHTML();return;
   }
   logs=[{k:"log",m:t.running}];body.querySelector("#edconsole").innerHTML=consoleHTML();
   frame.srcdoc=supabaseDoc(sb,conn.url.replace(/\/$/,""),conn.key);
  });
  body.querySelector("#sqlcheck").addEventListener("click",()=>{
   sql=body.querySelector("#sqlcode").value;const m=body.querySelector("#sqlmsg");
   const danger=/\b(delete|update)\b(?![\s\S]*\bwhere\b)/i.test(sql);
   m.textContent=danger?t.sqlDanger:(sql.trim().endsWith(";")?t.sqlOk:t.sqlSemi);
  });
  body.querySelector("#sqlcopy").addEventListener("click",()=>navigator.clipboard&&navigator.clipboard.writeText(body.querySelector("#sqlcode").value));
  wire(summary,ta,frame);summary();
 }
 function wire(update,ta,frame){
  body.querySelectorAll("[data-file]").forEach(b=>b.onclick=()=>{file=b.dataset.file;paint()});
  body.querySelectorAll("[data-w]").forEach(b=>b.onclick=()=>{width=b.dataset.w;frame.style.width=width;body.querySelectorAll("[data-w]").forEach(x=>x.setAttribute("aria-pressed",x===b))});
  body.querySelectorAll("[data-act]").forEach(b=>b.onclick=()=>{
   const a=b.dataset.act;
   if(a==="refresh")update();
   if(a==="full"){const w=body.querySelector(".framewrap");if(w&&w.requestFullscreen)w.requestFullscreen()}
   if(a==="reset"){web=TEMPLATES.web(lang);react=TEMPLATES.react(lang);sb=TEMPLATES.supabase(lang);paint()}
   if(a==="copy"&&navigator.clipboard)navigator.clipboard.writeText(ta.value);
   if(a==="download"){
    const name=mode==="react"?"App.jsx":mode==="supabase"?"query.js":({html:"index.html",css:"styles.css",js:"app.js"})[file];
    const content=mode==="web"&&file==="html"?webDoc(web.html,web.css,web.js):ta.value;
    const u=URL.createObjectURL(new Blob([content],{type:"text/plain"}));
    const l=document.createElement("a");l.href=u;l.download=name;l.click();setTimeout(()=>URL.revokeObjectURL(u),500);
   }
  });
  window.onmessage=e=>{
   if(!e.data||e.data.cv!==1||e.source!==frame.contentWindow)return;
   logs.push({k:e.data.kind,m:e.data.msg});logs=logs.slice(-30);
   const c=body.querySelector("#edconsole");if(c)c.innerHTML=consoleHTML();
  };
 }
 el.querySelectorAll("[data-mode]").forEach(b=>b.onclick=()=>{mode=b.dataset.mode;el.querySelectorAll("[data-mode]").forEach(x=>x.setAttribute("aria-selected",x===b));paint()});
 el.querySelectorAll("[data-show]").forEach(b=>b.onclick=()=>{const s=body.querySelector(".split");if(s)s.dataset.show=b.dataset.show});
 paint();
}
return {render,webDoc,reactDoc,supabaseDoc,debounce,TEMPLATES};
})();
if(typeof module!=="undefined"&&module.exports)module.exports=CVEditor;
if(typeof window!=="undefined")window.CVEditor=CVEditor;
