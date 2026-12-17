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
/* Laboratorios locales y seguros: Python (revisión estática, sin ejecutar), JSON, XML, .mjs, Git (simulador) y Brevo (sin enviar).
   Nada de esto ejecuta Node, toca Git real, hace red ni pide llaves.
   Límites honestos: JSON se valida con JSON.parse, así que la posición del
   error depende del navegador, una clave repetida no se detecta (gana la
   última) y el aviso de secretos mira nombres de claves, no valores;
   la revisión XML básica (Node, o con DOCTYPE) no resuelve
   DTD/entidades y puede marcar sintaxis si un atributo lleva ">" — en el navegador
   sin DOCTYPE manda DOMParser; la revisión .mjs es con regex, no un parser, así
   que texto dentro de cadenas puede dar falsos avisos; Git simula un repo en
   memoria con comandos conocidos, sin conflictos ni red, y bloquea los
   destructivos; Brevo solo arma y revisa el JSON, sin comprobar dominios,
   plantillas ni entregabilidad, y el detector de secretos es una red de
   seguridad, no una garantía. */
const LAB={
es:{check:"Revisión local",xmlValid:"Bien formado ✓",xmlBad:"Todavía no es XML válido",root:"Raíz",elements:"elementos",
 xmlNote:"Validación local en tu navegador: nada se envía ni se descarga de fuera. Un DOCTYPE se revisa solo con la comprobación básica, sin cargar entidades.",
 xmlErrors:{empty:"Está vacío.",syntax:"Una etiqueta o atributo no tiene forma válida (recuerda comillas en los atributos).",mismatch:"Una etiqueta cierra con otro nombre del que abrió.",unclosed:"Quedan etiquetas sin cerrar.",multipleRoots:"XML permite una sola raíz.",noRoot:"No hay elemento raíz.",outside:"Hay texto fuera de la raíz.",entity:"Un & suelto debe escribirse &amp; (o usar una entidad válida).",parser:"El parser del navegador lo rechaza."},
 xmlWarnings:{doctype:"Hay DOCTYPE: aquí no se cargan DTD ni entidades externas."},
 mjsNote:"Revisión estática local: este código NO se ejecuta aquí. Guárdalo y córrelo tú con: node app.mjs",
 imports:"Imports",exports:"Exports",none:"ninguno",mjsOk:"Sin avisos: se ve como un módulo ESM limpio.",
 mjsWarnings:{require:"require() es CommonJS; en .mjs usa import.",moduleExports:"module.exports es CommonJS; en .mjs usa export.",missingExtension:"Un import relativo va sin extensión: en Node ESM escribe la ruta completa, ./archivo.mjs.",dirname:"__dirname y __filename no existen en ESM; usa import.meta.url.",noExports:"No exporta nada: bien si es el archivo principal, raro si es una librería."},
 pyNote:"Revisión estática local: este Python NO se ejecuta aquí ni hace red. Guárdalo y córrelo tú con: python3 app.py. Es una revisión con reglas simples, no el intérprete: puede dar falsos avisos en código avanzado.",
 pyOk:"Sin avisos: se ve como Python limpio. Córrelo tú con python3 app.py.",
 pyLines:"líneas",pyFunctions:"funciones",pyClasses:"clases",
 pyWarnings:{empty:"Está vacío: escribe al menos un print.",tabs:"Hay tabs indentando: usa 4 espacios siempre, sin mezclar.",indentSize:"Alguna indentación no es múltiplo de 4 espacios.",indentBlock:"Tras una línea con : el bloque debe ir indentado.",missingColon:"Falta el : al final de if/for/while/def/class/with.",printParens:"print sin paréntesis es Python 2: usa print(...).",assignCondition:"En la condición hay = (guardar) en vez de == (comparar).",mutableDefault:"Default mutable ([] o {}) compartido entre llamadas: usa None.",bareExcept:"except pelado traga todos los errores: nombra el tipo.",evalExec:"eval/exec ejecutan texto como código: peligroso con datos de fuera.",shellTrue:"shell=True u os.system con texto externo inyecta comandos: usa lista de argumentos.",pickle:"pickle con datos de fuera puede ejecutar código: usa JSON validado.",importStar:"import * esconde de dónde viene cada nombre.",eqNone:"Compara con is None / is not None, no con ==.",eqBool:"No compares == True/False: usa el valor directo o not.",longLine:"Hay líneas de más de 100 caracteres: parte para leer mejor.",inputConvert:"input devuelve texto: convierte con int()/float() antes de operar.",fstringBraces:"Llaves de f-string desbalanceadas o vacías.",secret:"Parece que hay un secreto pegado en el código: muévelo a una variable de entorno."},
 gitNote:"Simulador: no es Git real, no toca tus archivos ni GitHub y no hace red. Prueba el ciclo completo sin miedo; los comandos destructivos se bloquean y se explican.",
 gitRun:"Probar comando",gitTry:"Prueba:",gitState:"Estado simulado",branch:"Rama",staged:"en stage",modified:"modificados",untracked:"sin seguir",commits:"commits",gitReset:"Reiniciar simulador",gitEmpty:"Escribe un comando, por ejemplo: git status",
 brevoNote:"Constructor local: NO envía correo y no pide ninguna llave. La llave de Brevo vive solo en el servidor, en una variable de entorno (por ejemplo BREVO_API_KEY), jamás en el navegador ni en Git. Por SMTP se usa el puerto 587 con STARTTLS.",
 senderName:"Nombre del remitente",senderEmail:"Correo del remitente",toEmail:"Correo destino",toName:"Nombre destino",subject:"Asunto",html:"HTML del correo",templateId:"ID de plantilla (opcional)",params:"Parámetros de plantilla (JSON)",
 templateHint:"Con ID de plantilla se usan templateId + params; sin él, htmlContent.",brevoPreview:"JSON que enviaría tu servidor",brevoValid:"Payload válido ✓ (no se ha enviado nada)",
 brevoErrors:{senderEmail:"El correo del remitente no parece válido.",toEmail:"El correo destino no parece válido.",subject:"Falta el asunto.",htmlOrTemplate:"Pon HTML o un ID de plantilla.",paramsJson:"Los parámetros no son JSON válido.",json:"Eso no es JSON válido."},
 secretWarn:"Parece que hay una llave o secreto en el texto. Bórralo: los secretos van en variables de entorno del servidor. Copiar y descargar quedan bloqueados hasta quitarlo.",
 jsonNote:"Local en tu navegador: nada se envía, se guarda ni se ejecuta. JSON no permite comentarios, comas finales ni comillas simples; si una clave se repite, JSON.parse se queda con la última y aquí no se detecta.",
 jsonValid:"JSON válido ✓",jsonBad:"Todavía no es JSON válido",jsonEmpty:"Está vacío: escribe un objeto { } o una lista [ ].",
 jsonSyntax:"Revisa la sintaxis cerca de donde marca el error.",position:"posición",line:"línea",column:"columna",
 jsonHints:{trailingComma:"Puede sobrar una coma justo antes de } o ].",singleQuotes:"JSON usa comillas dobles, no simples.",comments:"JSON no permite comentarios // ni /* */.",unquotedKeys:"Cada clave va entre comillas dobles.",specialValues:"undefined, NaN e Infinity no existen en JSON; usa null si falta un valor."},
 jsonFormat:"Formatear",jsonMinify:"Minificar",jsonMinified:"minificado",jsonStats:"Resumen",jsonTree:"Árbol (sin valores)",
 jsonKeys:"claves",jsonItems:"elementos",jsonTotalKeys:"claves en total",jsonDepth:"profundidad",jsonNodes:"valores",jsonChars:"caracteres",
 jsonTypes:{object:"objeto",array:"lista",string:"texto",number:"número",boolean:"booleano",null:"null"},
 jsonTypesMany:{object:"objetos",array:"listas",string:"textos",number:"números",boolean:"booleanos",null:"null"},
 jsonSecretWarn:"Hay claves que parecen secretos. Esto no se envía a ningún lado, pero no compartas este archivo ni lo subas a Git: los secretos van en variables de entorno del servidor.",
 jsonTruncated:"Árbol recortado para que se pueda leer."},
en:{check:"Local check",xmlValid:"Well-formed ✓",xmlBad:"Not valid XML yet",root:"Root",elements:"elements",
 xmlNote:"Local validation in your browser: nothing is sent or fetched. A DOCTYPE gets only the basic check, with no entities loaded.",
 xmlErrors:{empty:"It is empty.",syntax:"A tag or attribute is not shaped right (remember quotes on attributes).",mismatch:"A tag closes with a different name than it opened with.",unclosed:"Some tags are still unclosed.",multipleRoots:"XML allows a single root.",noRoot:"There is no root element.",outside:"There is text outside the root.",entity:"A bare & must be written &amp; (or use a valid entity).",parser:"The browser parser rejects it."},
 xmlWarnings:{doctype:"There is a DOCTYPE: no DTDs or external entities are loaded here."},
 mjsNote:"Local static check: this code is NOT run here. Save it and run it yourself with: node app.mjs",
 imports:"Imports",exports:"Exports",none:"none",mjsOk:"No warnings: it looks like a clean ESM module.",
 mjsWarnings:{require:"require() is CommonJS; in .mjs use import.",moduleExports:"module.exports is CommonJS; in .mjs use export.",missingExtension:"A relative import has no extension: in Node ESM write the full path, ./file.mjs.",dirname:"__dirname and __filename do not exist in ESM; use import.meta.url.",noExports:"It exports nothing: fine for a main file, odd for a library."},
 pyNote:"Local static check: this Python is NOT run here and makes no network calls. Save it and run it yourself with: python3 app.py. It is a simple rule check, not the interpreter: advanced code may get false warnings.",
 pyOk:"No warnings: it looks like clean Python. Run it yourself with python3 app.py.",
 pyLines:"lines",pyFunctions:"functions",pyClasses:"classes",
 pyWarnings:{empty:"It is empty: write at least one print.",tabs:"Tabs are indenting: always use 4 spaces, never mix.",indentSize:"Some indentation is not a multiple of 4 spaces.",indentBlock:"After a line with : the block must be indented.",missingColon:"Missing : at the end of if/for/while/def/class/with.",printParens:"print without parentheses is Python 2: use print(...).",assignCondition:"The condition has = (store) instead of == (compare).",mutableDefault:"Mutable default ([] or {}) shared across calls: use None.",bareExcept:"Bare except swallows every error: name the type.",evalExec:"eval/exec run text as code: dangerous with outside data.",shellTrue:"shell=True or os.system with outside text injects commands: use an argument list.",pickle:"pickle with outside data can run code: use validated JSON.",importStar:"import * hides where each name comes from.",eqNone:"Compare with is None / is not None, not ==.",eqBool:"Do not compare == True/False: use the value directly or not.",longLine:"Some lines exceed 100 characters: split for readability.",inputConvert:"input returns text: convert with int()/float() before operating.",fstringBraces:"Unbalanced or empty f-string braces.",secret:"A secret seems pasted in the code: move it to an environment variable."},
 gitNote:"Simulator: this is not real Git, it touches neither your files nor GitHub, and it makes no network calls. Try the whole cycle safely; destructive commands are blocked and explained.",
 gitRun:"Try command",gitTry:"Try:",gitState:"Simulated state",branch:"Branch",staged:"staged",modified:"modified",untracked:"untracked",commits:"commits",gitReset:"Reset simulator",gitEmpty:"Type a command, for example: git status",
 brevoNote:"Local builder: it does NOT send email and never asks for a key. The Brevo key lives only on the server, in an environment variable (for example BREVO_API_KEY), never in the browser or in Git. Over SMTP, use port 587 with STARTTLS.",
 senderName:"Sender name",senderEmail:"Sender email",toEmail:"Recipient email",toName:"Recipient name",subject:"Subject",html:"Email HTML",templateId:"Template ID (optional)",params:"Template params (JSON)",
 templateHint:"With a template ID it uses templateId + params; without one, htmlContent.",brevoPreview:"JSON your server would send",brevoValid:"Valid payload ✓ (nothing was sent)",
 brevoErrors:{senderEmail:"The sender email does not look valid.",toEmail:"The recipient email does not look valid.",subject:"The subject is missing.",htmlOrTemplate:"Add HTML or a template ID.",paramsJson:"The params are not valid JSON.",json:"That is not valid JSON."},
 secretWarn:"There seems to be a key or secret in the text. Delete it: secrets belong in server environment variables. Copy and download stay blocked until you remove it.",
 jsonNote:"Local in your browser: nothing is sent, saved, or run. JSON allows no comments, trailing commas, or single quotes; if a key repeats, JSON.parse keeps the last one and that is not detected here.",
 jsonValid:"Valid JSON ✓",jsonBad:"Not valid JSON yet",jsonEmpty:"It is empty: write an object { } or a list [ ].",
 jsonSyntax:"Check the syntax near where the error points.",position:"position",line:"line",column:"column",
 jsonHints:{trailingComma:"There may be an extra comma right before } or ].",singleQuotes:"JSON uses double quotes, not single ones.",comments:"JSON allows no // or /* */ comments.",unquotedKeys:"Every key goes in double quotes.",specialValues:"undefined, NaN, and Infinity do not exist in JSON; use null for a missing value."},
 jsonFormat:"Format",jsonMinify:"Minify",jsonMinified:"minified",jsonStats:"Summary",jsonTree:"Tree (no values)",
 jsonKeys:"keys",jsonItems:"items",jsonTotalKeys:"keys in total",jsonDepth:"depth",jsonNodes:"values",jsonChars:"characters",
 jsonTypes:{object:"object",array:"array",string:"string",number:"number",boolean:"boolean",null:"null"},
 jsonTypesMany:{object:"objects",array:"arrays",string:"strings",number:"numbers",boolean:"booleans",null:"nulls"},
 jsonSecretWarn:"Some keys look like secrets. Nothing here is sent anywhere, but do not share this file or put it in Git: secrets belong in server environment variables.",
 jsonTruncated:"Tree trimmed so it stays readable."}};
function validateXMLText(text){
 const errors=[],warnings=[],add=c=>{if(!errors.includes(c))errors.push(c)};
 let s=String(text==null?"":text).replace(/^\uFEFF/,"");
 if(!s.trim())return {valid:false,wellFormed:false,root:null,elements:0,elementCount:0,errors:["empty"],warnings};
 const hasDoctype=/<!DOCTYPE/i.test(s);
 if(hasDoctype)warnings.push("doctype");
 s=s.replace(/<!--[\s\S]*?-->/g,"").replace(/<!\[CDATA\[[\s\S]*?\]\]>/g,"x")
    .replace(/<\?[\s\S]*?\?>/g,"").replace(/<!DOCTYPE(?:[^>\[]|\[[\s\S]*?\])*>/i,"");
 if(s.includes("<!--")||s.includes("<!["))add("syntax");
 if(!hasDoctype&&/&(?!(amp|lt|gt|quot|apos|#\d+|#x[0-9a-fA-F]+);)/.test(s))add("entity");
 const stack=[];let root=null,elements=0,roots=0,i=0;
 while(i<s.length){
  const lt=s.indexOf("<",i);
  if(lt<0){if(s.slice(i).trim()&&!stack.length)add("outside");break}
  if(s.slice(i,lt).trim()&&!stack.length)add("outside");
  const gt=s.indexOf(">",lt);
  if(gt<0){add("syntax");break}
  const m=s.slice(lt,gt+1).match(/^<(\/)?([A-Za-z_][\w:.-]*)((?:\s+[A-Za-z_][\w:.-]*\s*=\s*(?:"[^"]*"|'[^']*'))*)\s*(\/)?>$/);
  if(!m)add("syntax");
  else if(m[1]){
   if(m[3]||m[4])add("syntax");
   if(stack.pop()!==m[2])add("mismatch");
  }else{
   const names=[...m[3].matchAll(/\s+([A-Za-z_][\w:.-]*)\s*=/g)].map(x=>x[1]);
   if(new Set(names).size!==names.length)add("syntax");
   elements++;
   if(!stack.length){roots++;root=root||m[2]}
   if(!m[4])stack.push(m[2]);
  }
  i=gt+1;
 }
 if(stack.length)add("unclosed");
 if(!roots)add("noRoot");
 if(roots>1)add("multipleRoots");
 /* En el navegador el parser real manda (salvo DOCTYPE, que no se carga);
    en Node quedan las comprobaciones básicas de arriba, que son las que se prueban. */
 if(typeof DOMParser!=="undefined"&&!hasDoctype){
  try{
   const doc=new DOMParser().parseFromString(String(text),"application/xml");
   if(doc.getElementsByTagName("parsererror").length){if(!errors.length)add("parser")}
   else return {valid:true,wellFormed:true,root:doc.documentElement.nodeName,
    elements:doc.getElementsByTagName("*").length,elementCount:doc.getElementsByTagName("*").length,errors:[],warnings};
  }catch(e){if(!errors.length)add("parser")}
 }
 return {valid:!errors.length,wellFormed:!errors.length,root,elements,elementCount:elements,errors,warnings};
}
function checkMjs(code){
 const s=String(code==null?"":code).replace(/\/\*[\s\S]*?\*\//g,"")
  .split("\n").filter(l=>!l.trim().startsWith("//")).join("\n");
 const imports=[...s.matchAll(/(?:^|\n)\s*import\s+(?:[^'";]+?\s+from\s+)?["']([^"']+)["']/g)].map(m=>m[1]);
 const dynamicImports=[...s.matchAll(/\bimport\s*\(\s*["']([^"']+)["']/g)].map(m=>m[1]);
 const exports=[];
 for(const m of s.matchAll(/\bexport\s+(?:async\s+function|function|class|const|let|var)\s+([A-Za-z_$][\w$]*)/g))exports.push(m[1]);
 for(const m of s.matchAll(/\bexport\s*\{([^}]+)\}/g))
  m[1].split(",").map(x=>x.trim()).filter(Boolean).forEach(x=>exports.push(x.split(/\s+as\s+/).pop().trim()));
 if(/\bexport\s+default\b/.test(s))exports.push("default");
 const warnings=[];
 if(/\brequire\s*\(/.test(s))warnings.push("require");
 if(/\bmodule\.exports\b|\bexports\.[A-Za-z_$]/.test(s))warnings.push("moduleExports");
 if(imports.concat(dynamicImports).some(x=>/^\.\.?\//.test(x)&&!/\.(mjs|js|cjs|json|node)$/.test(x)))warnings.push("missingExtension");
 if(/\b__dirname\b|\b__filename\b/.test(s))warnings.push("dirname");
 if(!exports.length)warnings.push("noExports");
 return {imports,dynamicImports,exports,warnings};
}
function checkPython(code){
 const s=String(code==null?"":code);
 const lines=s.split("\n");
 const errors=[],warnings=[];
 const add=(list,c)=>{if(!list.includes(c))list.push(c)};
 if(!s.trim())add(errors,"empty");
 const noComments=lines.map(l=>l.replace(/#.*$/,"")).join("\n");
 let prevBlock=false;
 const inputVars=new Set();
 lines.forEach(raw=>{
  const line=raw.replace(/\s+$/,"");
  const trimmed=line.trim();
  if(!trimmed||trimmed.startsWith("#"))return;
  if(/^\t/.test(line)||/^ +\t/.test(line))add(warnings,"tabs");
  const indent=(line.match(/^ */)||[""])[0].length;
  if(indent%4!==0&&!/^[\])}]/.test(trimmed))add(warnings,"indentSize");
  if(prevBlock&&indent===0)add(errors,"indentBlock");
  prevBlock=/:\s*(#.*)?$/.test(line)&&/^\s*(if|elif|else|for|while|def|class|try|except|finally|with|async\s+def)\b/.test(line);
  if(/^\s*(if|elif|for|while|def|class|with|except)\b/.test(line)&&!line.includes(":")&&!line.trimEnd().endsWith("\\"))add(errors,"missingColon");
  if(/^\s*else\b/.test(line)&&!/^\s*else\s*:/.test(line))add(errors,"missingColon");
  if(/^\s*print\s+[^(\s]/.test(line))add(errors,"printParens");
  if(/^\s*(if|elif|while)\b[^#]*[^=!<>+\-*/%&|^~:]\s=(?!=)/.test(line))add(errors,"assignCondition");
  if(/^\s*def\s+\w+\s*\([^)]*=\s*(\[\]|\{\}|set\(\))/.test(line))add(warnings,"mutableDefault");
  if(/^\s*except\s*:/.test(line))add(warnings,"bareExcept");
  if(/\b(eval|exec)\s*\(/.test(line))add(warnings,"evalExec");
  if(/shell\s*=\s*True/.test(line)||/\bos\.system\s*\(/.test(line))add(warnings,"shellTrue");
  if(/\bpickle\.loads?\s*\(/.test(line))add(warnings,"pickle");
  if(/^\s*from\s+\S+\s+import\s+\*/.test(line))add(warnings,"importStar");
  if(/==\s*None\b|!=\s*None\b/.test(line))add(warnings,"eqNone");
  if(/==\s*(True|False)\b/.test(line))add(warnings,"eqBool");
  if(line.length>100)add(warnings,"longLine");
  const im=line.match(/^\s*([A-Za-z_]\w*)\s*=\s*input\s*\(/);
  if(im)inputVars.add(im[1]);
  for(const v of inputVars){
   if(new RegExp("\\b"+v+"\\s*(\\+|\\*|-|/|>|<|>=|<=)\\s*\\d").test(line)&&!/^\s*[A-Za-z_]\w*\s*=\s*(int|float)\s*\(/.test(line))add(warnings,"inputConvert");
  }
  for(const m of line.matchAll(/\bf(['"])((?:(?!\1).)*)\1/g)){
   const body=m[2],opens=(body.match(/\{/g)||[]).length,closes=(body.match(/\}/g)||[]).length;
   if(opens!==closes||/\{\s*\}/.test(body))add(errors,"fstringBraces");
  }
 });
 const secret=/(api[_-]?key|secret|token|password|passwd|clave)\s*=\s*["'][^"'\s]{6,}["']/i.test(s)||/\b(xkeysib-|sk-[A-Za-z0-9]{16,}|ghp_[A-Za-z0-9]{16,})/.test(s);
 if(secret)add(warnings,"secret");
 const stats={
  lines:lines.filter(l=>l.trim()).length,
  functions:(noComments.match(/^\s*(?:async\s+)?def\s+\w+/gm)||[]).length,
  classes:(noComments.match(/^\s*class\s+\w+/gm)||[]).length,
  imports:[...noComments.matchAll(/^\s*(?:import|from)\s+([A-Za-z_][\w.]*)/gm)].map(m=>m[1]),
  prints:(noComments.match(/\bprint\s*\(/g)||[]).length,
  hasMain:/__name__\s*==\s*['"]__main__['"]/.test(s)};
 return {valid:!errors.length,errors,warnings,secret,stats};
}
function gitHash(s){let h=5381;for(let i=0;i<String(s).length;i++)h=((h*33)^String(s).charCodeAt(i))>>>0;return h.toString(16).padStart(7,"0").slice(0,7)}
function createGitState(){
 return {branch:"main",branches:["main"],modified:["index.html","app.js"],untracked:["README.md"],
  staged:[],ahead:0,stash:[],commits:[{hash:gitHash("initial commit"),message:"initial commit",branch:"main"}]};
}
function runGitCommand(state,input){
 state=state||createGitState();
 const raw=String(input==null?"":input).trim().replace(/^\$\s*/,"");
 const done=(ok,output)=>({state,ok,output,command:raw});
 if(!raw)return done(true,"");
 if(/\bgit\s+(reset\s+--hard|clean\s+-[a-z]*f|push\b.*--force|branch\s+-D)/.test(raw))
  return done(false,"Simulator: blocked. That command can destroy real work — in real Git, read `git status` and `git log` first, and prefer a new branch or `git revert`.");
 if(!/^git(\s|$)/.test(raw))return done(false,"Simulator: only git commands here. Try: git status");
 const cm=raw.match(/^git\s+commit\s+-m\s+(?:"([^"]+)"|'([^']+)'|(.+))$/);
 const args=raw.slice(3).trim().split(/\s+/).filter(Boolean);
 const cmd=args[0]||"help",rest=args.slice(1);
 const list=(title,xs)=>xs.length?title+"\n"+xs.map(x=>"        "+x).join("\n"):"";
 if(cmd==="status"){
  const parts=["On branch "+state.branch];
  if(state.ahead)parts.push("Your branch is ahead of 'origin/"+state.branch+"' by "+state.ahead+" commit(s).");
  [list("Changes to be committed:",state.staged),list("Changes not staged for commit:",state.modified),
   list("Untracked files:",state.untracked)].filter(Boolean).forEach(x=>parts.push(x));
  if(!state.staged.length&&!state.modified.length&&!state.untracked.length)parts.push("nothing to commit, working tree clean");
  return done(true,parts.join("\n"));
 }
 if(cmd==="add"){
  if(!rest.length)return done(false,"Nothing specified, nothing added. Try: git add .");
  const all=rest.some(x=>[".","-A","--all"].includes(x));
  const files=all?state.modified.concat(state.untracked):rest;
  const bad=files.filter(f=>!state.modified.includes(f)&&!state.untracked.includes(f)&&!state.staged.includes(f));
  if(bad.length)return done(false,"fatal: pathspec '"+bad[0]+"' did not match any files (simulated)");
  state.staged=[...new Set(state.staged.concat(files))];
  state.modified=state.modified.filter(f=>!files.includes(f));
  state.untracked=state.untracked.filter(f=>!files.includes(f));
  return done(true,files.length?"(simulator) staged: "+files.join(", "):"(simulator) nothing to stage");
 }
 if(cmd==="commit"){
  const message=cm&&(cm[1]||cm[2]||cm[3]||"").trim();
  if(!message)return done(false,'Simulator: give the message here, like: git commit -m "my progress"');
  if(!state.staged.length)return done(false,"nothing to commit — stage something first with git add .");
  const c={hash:gitHash(message+state.commits.length),message,branch:state.branch};
  state.commits.push(c);state.ahead++;
  const n=state.staged.length;state.staged=[];
  return done(true,"["+state.branch+" "+c.hash+"] "+message+"\n "+n+" file(s) changed (simulated)");
 }
 if(cmd==="branch"){
  if(!rest.length)return done(true,state.branches.map(b=>(b===state.branch?"* ":"  ")+b).join("\n"));
  if(state.branches.includes(rest[0]))return done(false,"fatal: a branch named '"+rest[0]+"' already exists (simulated)");
  state.branches.push(rest[0]);return done(true,"(simulator) branch created: "+rest[0]);
 }
 if(cmd==="switch"||cmd==="checkout"){
  const create=rest.includes("-c")||rest.includes("-b");
  const name=rest.filter(x=>!x.startsWith("-"))[0];
  if(!name)return done(false,"Simulator: which branch? Try: git switch -c feature");
  if(create&&!state.branches.includes(name))state.branches.push(name);
  if(!state.branches.includes(name))return done(false,"fatal: invalid reference: "+name+" (simulated) — create it with git switch -c "+name);
  state.branch=name;
  return done(true,"Switched to "+(create?"a new ":"")+"branch '"+name+"'");
 }
 if(cmd==="log"){
  const rows=state.commits.slice().reverse();
  return done(true,rest.includes("--oneline")?rows.map(c=>c.hash+" "+c.message).join("\n")
   :rows.map(c=>"commit "+c.hash+" ("+c.branch+")\n    "+c.message).join("\n\n"));
 }
 if(cmd==="diff"){
  const xs=rest.includes("--staged")||rest.includes("--cached")?state.staged:state.modified;
  return done(true,xs.length?xs.map(f=>"diff --git a/"+f+" b/"+f+"\n+ (simulated changes)").join("\n"):"(simulator) no differences");
 }
 if(cmd==="push"){
  if(!state.ahead)return done(true,"Everything up-to-date");
  const n=state.ahead;state.ahead=0;
  return done(true,"To github.com:ejemplo/proyecto.git (simulated, no network)\n   "+state.branch+" -> "+state.branch+"  ("+n+" commit(s))");
 }
 if(cmd==="pull"||cmd==="fetch")return done(true,"Already up to date. (simulated, no network)");
 if(cmd==="remote")return done(true,rest.includes("-v")
  ?"origin  https://github.com/ejemplo/proyecto.git (fetch, simulated)\norigin  https://github.com/ejemplo/proyecto.git (push, simulated)":"origin");
 if(cmd==="merge"){
  const name=rest.filter(x=>!x.startsWith("-"))[0];
  if(!name||!state.branches.includes(name)||name===state.branch)return done(false,"Simulator: merge another existing branch, like: git merge feature");
  const c={hash:gitHash("merge"+name+state.commits.length),message:"Merge branch '"+name+"'",branch:state.branch};
  state.commits.push(c);state.ahead++;
  return done(true,"Merge made by the 'ort' strategy. (simulated, no conflicts) "+c.hash);
 }
 if(cmd==="restore"||cmd==="reset"){
  if(cmd==="reset"||rest.includes("--staged")){
   state.modified=[...new Set(state.modified.concat(state.staged))];state.staged=[];
   return done(true,"(simulator) unstaged; your changes are still there");
  }
  const files=rest.filter(x=>!x.startsWith("-"));
  state.modified=files.includes(".")||!files.length?[]:state.modified.filter(f=>!files.includes(f));
  return done(true,"(simulator) local edits discarded for: "+(files.join(", ")||"."));
 }
 if(cmd==="stash"){
  if(rest[0]==="pop"){
   const s=state.stash.pop();
   if(!s)return done(false,"No stash entries found. (simulated)");
   state.modified=s.modified;state.staged=s.staged;state.untracked=s.untracked;
   return done(true,"(simulator) stash restored");
  }
  state.stash.push({modified:state.modified,staged:state.staged,untracked:state.untracked});
  state.modified=[];state.staged=[];state.untracked=[];
  return done(true,"Saved working directory (simulated). Bring it back with: git stash pop");
 }
 if(cmd==="init")return done(true,"Reinitialized existing Git repository (simulated)");
 if(cmd==="clone")return done(false,"Simulator: no network here. In real life: git clone https://github.com/usuario/proyecto.git");
 if(cmd==="help"||cmd==="--help")
  return done(true,"Simulator knows: status, add, commit -m, branch, switch, checkout, log, diff, push, pull, fetch, remote, merge, restore, reset, stash, init");
 return done(false,"git: '"+cmd+"' is not a git command the simulator knows. Try: git help");
}
function gitSim(input,state){
 state=state||createGitState();
 const lines=Array.isArray(input)?input:String(input==null?"":input).split("\n");
 const outputs=lines.map(l=>runGitCommand(state,l)).filter(o=>o.command);
 return {state,outputs,ok:outputs.every(o=>o.ok),output:outputs.map(o=>o.output).filter(Boolean).join("\n")};
}
const SECRET_RE=/(xkeysib-|api[_-]?key\s*[:=]|service_role|bearer\s+[A-Za-z0-9._-]{12,}|(?:password|secret|token)\s*[:=]\s*["']?[^\s"',}]{6,})/i;
function brevoPayload(f){
 f=f||{};
 const trim=x=>String(x==null?"":x).trim();
 let params=f.params;
 if(typeof params==="string"){try{params=params.trim()?JSON.parse(params):{}}catch(e){params={}}}
 const templateId=parseInt(f.templateId,10);
 const to={email:trim(f.toEmail)};
 if(trim(f.toName))to.name=trim(f.toName);
 const payload={sender:{name:trim(f.senderName),email:trim(f.senderEmail)},to:[to]};
 if(trim(f.subject))payload.subject=trim(f.subject);
 if(templateId>0){payload.templateId=templateId;if(params&&Object.keys(params).length)payload.params=params}
 else payload.htmlContent=String(f.html==null?"":f.html);
 return payload;
}
function brevoCheck(input){
 const errors=[],warnings=[];
 const text=typeof input==="string"?input:JSON.stringify(input||{});
 const secret=SECRET_RE.test(text);
 if(secret)warnings.push("secret");
 let payload=null;
 if(typeof input==="string"){
  try{payload=JSON.parse(input)}catch(e){return {valid:false,secret,errors:["json"],warnings,payload:null}}
 }else if(input&&(input.sender||input.to))payload=input;
 else{
  input=input||{};
  if(typeof input.params==="string"&&input.params.trim()){
   try{JSON.parse(input.params)}catch(e){errors.push("paramsJson")}
  }
  payload=brevoPayload(input);
 }
 const mail=x=>/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(String(x||""));
 if(!mail(payload.sender&&payload.sender.email))errors.push("senderEmail");
 if(!mail(payload.to&&payload.to[0]&&payload.to[0].email))errors.push("toEmail");
 if(!payload.templateId&&!String(payload.subject||"").trim())errors.push("subject");
 if(!payload.templateId&&!String(payload.htmlContent||"").trim())errors.push("htmlOrTemplate");
 return {valid:!errors.length&&!secret,secret,errors,warnings,payload};
}
/* JSON local: solo JSON.parse y un recorrido de lo ya parseado. El árbol y el
   resumen llevan rutas, tipos y tamaños, nunca los valores. */
function secretJSONKey(key){
 const k=String(key).toLowerCase().replace(/[-_]/g,"");
 return /(?:password|passwd|secret|token|apikey|privatekey|servicerole|authorization)$/.test(k)||k==="pwd"||k==="cookie";
}
function checkJSON(text){
 const s=String(text==null?"":text);
 const base={valid:false,value:null,formatted:null,pretty:null,minified:null,stats:null,
  tree:[],treeTruncated:false,secretKeys:[],secret:false,warnings:[],errors:[],error:null};
 if(!s.trim())return {...base,errors:["empty"],
  error:{code:"empty",message:"",position:null,line:null,column:null,hints:[]}};
 let value;
 try{value=JSON.parse(s)}catch(e){
  const message=String(e&&e.message||e);
  const pm=message.match(/position (\d+)/i),position=pm?Number(pm[1]):null;
  let line=null,column=null;
  if(position!=null){
   const before=s.slice(0,position);
   line=before.split("\n").length;column=position-before.lastIndexOf("\n");
  }else{
   const lm=message.match(/line (\d+) column (\d+)/i);
   if(lm){line=Number(lm[1]);column=Number(lm[2])}
  }
  /* Pistas sobre el texto sin cadenas: una URL o una comilla dentro de un
     texto no debe dar un aviso falso. */
  const bare=s.replace(/"(?:\\.|[^"\\])*"/g,'""'),hints=[];
  if(/,\s*[\]}]/.test(bare))hints.push("trailingComma");
  if(bare.includes("'"))hints.push("singleQuotes");
  if(/\/\/|\/\*/.test(bare))hints.push("comments");
  if(/(?:^|[{,])\s*[A-Za-z_$][\w$]*\s*:/m.test(bare))hints.push("unquotedKeys");
  if(/\b(?:undefined|NaN|Infinity)\b/.test(bare))hints.push("specialValues");
  const secretKeys=[...new Set([...s.matchAll(/"([^"]+)"\s*:/g)].map(m=>m[1]).filter(secretJSONKey))];
  return {...base,secretKeys,secret:secretKeys.length>0,warnings:secretKeys.length?["secret"]:[],
   errors:["syntax"],error:{code:"syntax",message,position,line,column,hints}};
 }
 const typeOf=v=>v===null?"null":Array.isArray(v)?"array":typeof v;
 const types={object:0,array:0,string:0,number:0,boolean:0,null:0};
 const tree=[],secretKeys=[];
 let totalKeys=0,totalItems=0,depth=0,nodes=0,treeTruncated=false;
 (function walk(v,path,level){
  nodes++;
  const type=typeOf(v);types[type]++;
  const size=type==="object"?Object.keys(v).length:type==="array"?v.length:null;
  if(tree.length<80)tree.push({path,type,size,depth:level});else treeTruncated=true;
  if(size==null)return;
  depth=Math.max(depth,level+1);
  if(type==="object"){
   totalKeys+=size;
   Object.keys(v).forEach(k=>{
    if(secretJSONKey(k)&&!secretKeys.includes(k))secretKeys.push(k);
    walk(v[k],path+(/^[A-Za-z_$][\w$]*$/.test(k)?"."+k:"["+JSON.stringify(k)+"]"),level+1);
   });
  }else{
   totalItems+=size;
   v.forEach((item,i)=>walk(item,path+"["+i+"]",level+1));
  }
 })(value,"root",0);
 const rootType=typeOf(value),formatted=JSON.stringify(value,null,2);
 return {...base,valid:true,value,formatted,pretty:formatted,minified:JSON.stringify(value),
  tree,treeTruncated,secretKeys,secret:secretKeys.length>0,warnings:secretKeys.length?["secret"]:[],
  stats:{rootType,rootSize:rootType==="object"?Object.keys(value).length:rootType==="array"?value.length:null,
   rootKeys:rootType==="object"?Object.keys(value):[],totalKeys,totalItems,depth,maxDepth:depth,
   nodes,characters:s.length,types}};
}
function formatJSON(text,spaces){
 const r=checkJSON(text);
 return r.valid?JSON.stringify(r.value,null,spaces==null?2:spaces):null;
}
function minifyJSON(text){const r=checkJSON(text);return r.valid?r.minified:null}
TEMPLATES.xml=(lang,kind)=>kind==="product"?`<?xml version="1.0" encoding="UTF-8"?>
<!-- ${lang==="en"?"One root, every tag closed, attributes in quotes":"Una sola raíz, cada etiqueta cerrada, atributos entre comillas"} -->
<product id="cafe-01" currency="USD">
  <name>${lang==="en"?"Ground coffee":"Café molido"}</name>
  <price>8.50</price>
  <stock>24</stock>
  <tags>
    <tag>${lang==="en"?"breakfast":"desayuno"}</tag>
    <tag>${lang==="en"?"local &amp; fresh":"local &amp; fresco"}</tag>
  </tags>
</product>`:`<?xml version="1.0" encoding="UTF-8"?>
<!-- ${lang==="en"?"The sitemap Google reads: one url per page":"El sitemap que lee Google: un url por página"} -->
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
  <url>
    <loc>https://ejemplo.com/</loc>
    <changefreq>weekly</changefreq>
    <priority>1.0</priority>
  </url>
  <url>
    <loc>https://ejemplo.com/aprender/</loc>
    <changefreq>weekly</changefreq>
    <priority>0.8</priority>
  </url>
</urlset>`;
TEMPLATES.mjs=lang=>lang==="en"?`// app.mjs — an ES module. Run it yourself with: node app.mjs
import { greet } from "./greetings.mjs";   // full extension, always
import { readFile } from "node:fs/promises";

export function total(prices) {
  return prices.reduce((sum, p) => sum + p, 0);
}

const name = process.argv[2] || "world";
console.log(greet(name), total([3, 4, 5]));
// top-level await works in .mjs, not in CommonJS
const text = await readFile(new URL("./notes.txt", import.meta.url), "utf8");
console.log(text.length, "characters");`:`// app.mjs — un módulo ES. Córrelo tú con: node app.mjs
import { saludar } from "./saludos.mjs";   // extensión completa, siempre
import { readFile } from "node:fs/promises";

export function total(precios) {
  return precios.reduce((suma, p) => suma + p, 0);
}

const nombre = process.argv[2] || "mundo";
console.log(saludar(nombre), total([3, 4, 5]));
// el await de nivel superior funciona en .mjs, no en CommonJS
const texto = await readFile(new URL("./notas.txt", import.meta.url), "utf8");
console.log(texto.length, "caracteres");`;
TEMPLATES.python=lang=>lang==="en"?`# app.py — Python lab. This page does NOT run it:
# save it and run it yourself with: python3 app.py
import math


def greet(name):
    return f"Hello, {name}"


class Counter:
    def __init__(self):
        self.total = 0

    def add(self, amount):
        self.total += amount
        return self.total


if __name__ == "__main__":
    counter = Counter()
    print(greet("Ana"))
    print("Total:", counter.add(3), "root:", math.sqrt(81))
`:`# app.py — laboratorio Python. Esta página NO lo ejecuta:
# guárdalo y córrelo tú con: python3 app.py
import math


def saludar(nombre):
    return f"Hola, {nombre}"


class Contador:
    def __init__(self):
        self.total = 0

    def sumar(self, cantidad):
        self.total += cantidad
        return self.total


if __name__ == "__main__":
    contador = Contador()
    print(saludar("Ana"))
    print("Total:", contador.sumar(3), "raíz:", math.sqrt(81))
`;
TEMPLATES.brevo=lang=>lang==="en"
 ?{senderName:"My App",senderEmail:"hello@example.com",toEmail:"ana@example.com",toName:"Ana",
   subject:"Welcome, Ana",html:"<h1>Hi, Ana</h1>\n<p>Your account is ready.</p>",templateId:"",params:'{"name":"Ana"}'}
 :{senderName:"Mi App",senderEmail:"hola@ejemplo.com",toEmail:"ana@ejemplo.com",toName:"Ana",
   subject:"Bienvenida, Ana",html:"<h1>Hola, Ana</h1>\n<p>Tu cuenta ya está lista.</p>",templateId:"",params:'{"nombre":"Ana"}'};
TEMPLATES.json=(lang,kind)=>JSON.stringify(kind==="package"
 ?{name:lang==="en"?"my-app":"mi-app",version:"1.0.0",private:true,type:"module",
   description:lang==="en"?"My first app with modules":"Mi primera app con módulos",
   scripts:{start:"node app.mjs",test:"node --test"},keywords:["javascript","json"],dependencies:{}}
 :lang==="en"
 ?{name:"Ana",active:true,nickname:null,level:3,languages:["Spanish","English"],
   profile:{city:"San Juan",darkMode:true},
   tasks:[{id:1,title:"Learn JSON",done:true},{id:2,title:"Format a file",done:false}]}
 :{nombre:"Ana",activa:true,apodo:null,nivel:3,idiomas:["español","inglés"],
   perfil:{ciudad:"San Juan",modoOscuro:true},
   tareas:[{id:1,titulo:"Aprender JSON",hecha:true},{id:2,titulo:"Formatear un archivo",hecha:false}]},null,2);
function debounce(fn,ms){let h;return(...a)=>{clearTimeout(h);h=setTimeout(()=>fn(...a),ms)}}
function render(el,ctx){
 const {lang,t}=ctx;let mode=ctx.mode||"web",file="html",width="100%";
 let web=TEMPLATES.web(lang),react=TEMPLATES.react(lang),sb=TEMPLATES.supabase(lang),sql=TEMPLATES.sql[lang];
 let conn={url:"",key:""}; // solo memoria de esta sesión; nunca localStorage
 let logs=[];
 let xmlKind="sitemap",xml=TEMPLATES.xml(lang,xmlKind),mjs=TEMPLATES.mjs(lang),brevo=TEMPLATES.brevo(lang);
 let jsonKind="datos",jsonText=TEMPLATES.json(lang,jsonKind);
 let python=TEMPLATES.python(lang);
 let gitState=createGitState(),gitHistory=[];
 el.innerHTML=`
 <div class="edtabs" role="tablist" aria-label="${esc(t.editor)}">
  ${[["web","HTML · CSS · JS"],["react","JSX · React"],["python","Python"],["json","JSON"],["xml","XML"],["mjs",".mjs"],["supabase","Supabase"],["git","Git"],["brevo","Brevo"]].map(([m,n])=>`<button class="edtab" role="tab" data-mode="${m}" aria-selected="${m===mode}">${n}</button>`).join("")}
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
  if(mode==="python"){paintPython();return}
  if(mode==="json"){paintJSON();return}
  if(mode==="xml"){paintXML();return}
  if(mode==="mjs"){paintMjs();return}
  if(mode==="git"){paintGit();return}
  if(mode==="brevo"){paintBrevo();return}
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
 function labDownload(name,content){
  const u=URL.createObjectURL(new Blob([content],{type:"text/plain"}));
  const l=document.createElement("a");l.href=u;l.download=name;l.click();setTimeout(()=>URL.revokeObjectURL(u),500);
 }
 function wireLab(handlers){
  body.querySelectorAll("[data-lab]").forEach(b=>b.onclick=()=>handlers[b.dataset.lab]&&handlers[b.dataset.lab]());
 }
 function labTab(ta){
  ta.addEventListener("keydown",e=>{if(e.key==="Tab"){e.preventDefault();ta.setRangeText("  ",ta.selectionStart,ta.selectionEnd,"end");ta.dispatchEvent(new Event("input"))}});
 }
 function labActions(){
  return `<span style="margin-left:auto" class="row">
   <button class="iconbtn" data-lab="reset">${esc(t.reset)}</button>
   <button class="iconbtn" data-lab="copy">${esc(t.copy)}</button>
   <button class="iconbtn" data-lab="download">${esc(t.download)}</button></span>`;
 }
 function paintJSON(){
  const L=LAB[lang]||LAB.es;
  const dataName=lang==="en"?"data.json":"datos.json";
  body.innerHTML=`<div class="split" data-show="code">
   <div class="pane codepane"><div class="panebar">
    ${[["datos",dataName],["package","package.json"]].map(([k,n])=>`<button class="filetab" data-json="${k}" aria-selected="${k===jsonKind}">${n}</button>`).join("")}
    ${labActions()}</div>
    <textarea class="code" id="edcode" spellcheck="false" aria-label="JSON"></textarea>
    <div class="row" style="padding:.7rem 1rem;gap:.5rem">
     <button class="iconbtn" data-lab="format">${esc(L.jsonFormat)}</button>
     <button class="iconbtn" data-lab="minify">${esc(L.jsonMinify)}</button></div></div>
   <div class="pane previewpane"><div class="panebar"><span class="live"><i></i>${esc(L.check)} · ${esc(t.auto)}</span></div>
    <div id="labout" style="padding:1.1rem"></div></div></div>
   <p class="muted small">${esc(L.jsonNote)}</p>`;
  const ta=body.querySelector("#edcode");ta.value=jsonText;labTab(ta);
  const summary=()=>{
   const r=checkJSON(jsonText); // parse local; sin red y sin guardar nada
   body.querySelectorAll('[data-lab="format"],[data-lab="minify"]').forEach(b=>{b.disabled=!r.valid});
   const secret=r.secret?`<div class="warn">${esc(L.jsonSecretWarn)}
     <p>${r.secretKeys.map(k=>`<span class="pill"><code>${esc(k)}</code></span>`).join(" ")}</p></div>`:"";
   if(!r.valid){
    const e=r.error||{};
    const where=e.line!=null?`<p><span class="pill">${esc(L.line)} ${e.line} · ${esc(L.column)} ${e.column}${e.position!=null?` · ${esc(L.position)} ${e.position}`:""}</span></p>`:"";
    body.querySelector("#labout").innerHTML=`${secret}
     <div class="feedback bad"><b>${esc(L.jsonBad)}</b>
     <p>${esc(e.code==="empty"?L.jsonEmpty:L.jsonSyntax)}</p>
     ${(e.hints||[]).map(c=>`<p>${esc(L.jsonHints[c]||c)}</p>`).join("")}
     ${e.message?`<p class="small"><code>${esc(e.message)}</code></p>`:""}</div>${where}`;
    return;
   }
   const s=r.stats;
   const size=s.rootSize==null?"":` · ${s.rootSize} ${esc(s.rootType==="array"?L.jsonItems:L.jsonKeys)}`;
   body.querySelector("#labout").innerHTML=`${secret}
    <div class="feedback good"><b>${esc(L.jsonValid)}</b></div>
    <h3>${esc(L.jsonStats)}</h3>
    <p><span class="pill">${esc(L.root)}: ${esc(L.jsonTypes[s.rootType]||s.rootType)}${size}</span>
    <span class="pill">${s.totalKeys} ${esc(L.jsonTotalKeys)}</span>
    <span class="pill">${esc(L.jsonDepth)} ${s.depth}</span>
    <span class="pill">${s.nodes} ${esc(L.jsonNodes)}</span>
    <span class="pill">${s.characters} ${esc(L.jsonChars)} · ${r.minified.length} ${esc(L.jsonMinified)}</span></p>
    <p>${Object.keys(s.types).filter(k=>s.types[k]).map(k=>`<span class="pill">${s.types[k]} ${esc(s.types[k]===1?L.jsonTypes[k]:L.jsonTypesMany[k])}</span>`).join(" ")}</p>
    <h3>${esc(L.jsonTree)}</h3>
    <div class="codebox"><pre>${esc(r.tree.map(x=>"  ".repeat(x.depth)+x.path+": "+(L.jsonTypes[x.type]||x.type)+(x.size==null?"":" ("+x.size+")")).join("\n"))}</pre></div>
    ${r.treeTruncated?`<p class="muted small">${esc(L.jsonTruncated)}</p>`:""}`;
  };
  const auto=debounce(summary,250);
  ta.addEventListener("input",()=>{jsonText=ta.value;auto()});
  body.querySelectorAll("[data-json]").forEach(b=>b.onclick=()=>{jsonKind=b.dataset.json;jsonText=TEMPLATES.json(lang,jsonKind);paint()});
  const rewrite=text=>{if(text!=null){jsonText=text;ta.value=text;summary();ta.focus()}};
  wireLab({reset:()=>{jsonText=TEMPLATES.json(lang,jsonKind);paint()},
   copy:()=>navigator.clipboard&&navigator.clipboard.writeText(jsonText),
   download:()=>labDownload(jsonKind==="package"?"package.json":dataName,jsonText),
   format:()=>rewrite(formatJSON(jsonText)),
   minify:()=>rewrite(minifyJSON(jsonText))});
  summary();
 }
 function paintXML(){
  const L=LAB[lang]||LAB.es;
  body.innerHTML=`<div class="split" data-show="code">
   <div class="pane codepane"><div class="panebar">
    ${[["sitemap","sitemap.xml"],["product","product.xml"]].map(([k,n])=>`<button class="filetab" data-xml="${k}" aria-selected="${k===xmlKind}">${n}</button>`).join("")}
    ${labActions()}</div>
    <textarea class="code" id="edcode" spellcheck="false" aria-label="XML"></textarea></div>
   <div class="pane previewpane"><div class="panebar"><span class="live"><i></i>${esc(L.check)} · ${esc(t.auto)}</span></div>
    <div id="labout" style="padding:1.1rem"></div></div></div>
   <p class="muted small">${esc(L.xmlNote)}</p>`;
  const ta=body.querySelector("#edcode");ta.value=xml;labTab(ta);
  const summary=()=>{
   const r=validateXMLText(xml);
   body.querySelector("#labout").innerHTML=`
    <div class="feedback ${r.valid?"good":"bad"}"><b>${esc(r.valid?L.xmlValid:L.xmlBad)}</b>
    ${r.errors.map(c=>`<p>${esc(L.xmlErrors[c]||c)}</p>`).join("")}
    ${r.warnings.map(c=>`<p class="muted small">${esc(L.xmlWarnings[c]||c)}</p>`).join("")}</div>
    <p><span class="pill">${esc(L.root)}: <code>${esc(r.root||"—")}</code></span>
    <span class="pill">${r.elementCount} ${esc(L.elements)}</span></p>
    <div class="codebox"><pre>${esc(xml)}</pre></div>`;
  };
  const auto=debounce(summary,250);
  ta.addEventListener("input",()=>{xml=ta.value;auto()}); // validación local; sin red
  body.querySelectorAll("[data-xml]").forEach(b=>b.onclick=()=>{xmlKind=b.dataset.xml;xml=TEMPLATES.xml(lang,xmlKind);paint()});
  wireLab({reset:()=>{xml=TEMPLATES.xml(lang,xmlKind);paint()},
   copy:()=>navigator.clipboard&&navigator.clipboard.writeText(xml),
   download:()=>labDownload(xmlKind==="product"?"product.xml":"sitemap.xml",xml)});
  summary();
 }
 function paintMjs(){
  const L=LAB[lang]||LAB.es;
  body.innerHTML=`<div class="split" data-show="code">
   <div class="pane codepane"><div class="panebar"><span class="filetab" aria-selected="true">app.mjs</span>${labActions()}</div>
    <textarea class="code" id="edcode" spellcheck="false" aria-label=".mjs"></textarea></div>
   <div class="pane previewpane"><div class="panebar"><span class="live"><i></i>${esc(L.check)} · ${esc(t.auto)}</span></div>
    <div id="labout" style="padding:1.1rem"></div></div></div>
   <p class="muted small">${esc(L.mjsNote)}</p>`;
  const ta=body.querySelector("#edcode");ta.value=mjs;labTab(ta);
  const pills=xs=>xs.length?xs.map(x=>`<span class="pill"><code>${esc(x)}</code></span>`).join(" "):`<span class="muted">${esc(L.none)}</span>`;
  const summary=()=>{
   const r=checkMjs(mjs);
   body.querySelector("#labout").innerHTML=`
    <h3>${esc(L.imports)}</h3><p>${pills(r.imports.concat(r.dynamicImports))}</p>
    <h3>${esc(L.exports)}</h3><p>${pills(r.exports)}</p>
    <div class="feedback ${r.warnings.length?"bad":"good"}">${r.warnings.length
      ?r.warnings.map(c=>`<p>${esc(L.mjsWarnings[c]||c)}</p>`).join(""):`<b>${esc(L.mjsOk)}</b>`}</div>
    <div class="codebox"><pre>node app.mjs</pre></div>`;
  };
  const auto=debounce(summary,250);
  ta.addEventListener("input",()=>{mjs=ta.value;auto()}); // revisión estática; nunca se ejecuta
  wireLab({reset:()=>{mjs=TEMPLATES.mjs(lang);paint()},
   copy:()=>navigator.clipboard&&navigator.clipboard.writeText(mjs),
   download:()=>labDownload("app.mjs",mjs)});
  summary();
 }
 function paintPython(){
  const L=LAB[lang]||LAB.es;
  body.innerHTML=`<div class="split" data-show="code">
   <div class="pane codepane"><div class="panebar"><span class="filetab" aria-selected="true">app.py</span>${labActions()}</div>
    <textarea class="code" id="edcode" spellcheck="false" aria-label="Python"></textarea></div>
   <div class="pane previewpane"><div class="panebar"><span class="live"><i></i>${esc(L.check)} · ${esc(t.auto)}</span></div>
    <div id="labout" style="padding:1.1rem"></div></div></div>
   <p class="muted small">${esc(L.pyNote)}</p>`;
  const ta=body.querySelector("#edcode");ta.value=python;labTab(ta);
  const summary=()=>{
   const r=checkPython(python); // revisión estática local; Python nunca se ejecuta aquí
   body.querySelectorAll('[data-lab="copy"],[data-lab="download"]').forEach(b=>{b.disabled=r.secret});
   const s=r.stats;
   body.querySelector("#labout").innerHTML=`
    ${r.secret?`<div class="warn">${esc(L.secretWarn)}</div>`:""}
    <div class="feedback ${r.valid&&!r.warnings.length?"good":"bad"}">${r.valid&&!r.warnings.length?`<b>${esc(L.pyOk)}</b>`
      :r.errors.concat(r.warnings).map(c=>`<p>${esc(L.pyWarnings[c]||c)}</p>`).join("")}</div>
    <p><span class="pill">${s.lines} ${esc(L.pyLines)}</span>
    <span class="pill">${s.functions} ${esc(L.pyFunctions)}</span>
    <span class="pill">${s.classes} ${esc(L.pyClasses)}</span>
    <span class="pill">${esc(L.imports)}: ${s.imports.length?s.imports.map(x=>`<code>${esc(x)}</code>`).join(" "):esc(L.none)}</span>
    <span class="pill">${s.prints} print</span></p>
    <div class="codebox"><pre>python3 app.py</pre></div>`;
  };
  const auto=debounce(summary,250);
  ta.addEventListener("input",()=>{python=ta.value;auto()});
  wireLab({reset:()=>{python=TEMPLATES.python(lang);paint()},
   copy:()=>{if(!checkPython(python).secret&&navigator.clipboard)navigator.clipboard.writeText(python)},
   download:()=>{if(!checkPython(python).secret)labDownload("app.py",python)}});
  summary();
 }
 function paintGit(){
  const L=LAB[lang]||LAB.es;
  const examples=["git status","git add .",`git commit -m "${lang==="en"?"my progress":"mi avance"}"`,
   "git switch -c feature","git log --oneline","git push"];
  body.innerHTML=`<div class="warn">${esc(L.gitNote)}</div>
  <div class="split" data-show="code" style="margin-top:1rem">
   <div class="pane codepane"><div class="panebar"><span class="filetab" aria-selected="true">git — ${lang==="en"?"simulator":"simulador"}</span>
    <span style="margin-left:auto" class="row"><button class="iconbtn" data-lab="reset">${esc(L.gitReset)}</button></span></div>
    <div style="padding:1rem" class="grid">
     <label><code>$</code> <input type="text" id="gitcmd" style="width:100%" placeholder="git status" autocomplete="off" spellcheck="false" aria-label="Git"></label>
     <button class="btn" id="gitrun">▶ ${esc(L.gitRun)}</button>
     <p class="muted small">${esc(L.gitTry)}</p>
     <p>${examples.map(x=>`<button class="iconbtn" data-gitex="${esc(x)}"><code>${esc(x)}</code></button>`).join(" ")}</p>
    </div></div>
   <div class="pane previewpane"><div class="panebar"><span class="live"><i></i>${esc(L.gitState)}</span>
    <span style="margin-left:auto" class="row"><button class="iconbtn" data-lab="copy">${esc(t.copy)}</button>
    <button class="iconbtn" data-lab="download">${esc(t.download)}</button></span></div>
    <div id="labout" style="padding:1.1rem"></div></div></div>`;
  const input=body.querySelector("#gitcmd");
  const summary=()=>{
   body.querySelector("#labout").innerHTML=`
    <p><span class="pill">${esc(L.branch)}: <code>${esc(gitState.branch)}</code></span>
    <span class="pill">${gitState.staged.length} ${esc(L.staged)}</span>
    <span class="pill">${gitState.modified.length} ${esc(L.modified)}</span>
    <span class="pill">${gitState.untracked.length} ${esc(L.untracked)}</span>
    <span class="pill">${gitState.commits.length} ${esc(L.commits)}</span></p>
    <div class="codebox"><pre>${esc(gitHistory.length?gitHistory.join("\n\n"):L.gitEmpty)}</pre></div>`;
  };
  const run=()=>{
   const value=input.value.trim();if(!value)return;
   const r=runGitCommand(gitState,value); // estado en memoria; Git real no se toca
   gitHistory.push("$ "+value+(r.output?"\n"+r.output:""));
   gitHistory=gitHistory.slice(-20);
   input.value="";summary();input.focus();
  };
  body.querySelector("#gitrun").addEventListener("click",run);
  input.addEventListener("keydown",e=>{if(e.key==="Enter")run()});
  body.querySelectorAll("[data-gitex]").forEach(b=>b.onclick=()=>{input.value=b.dataset.gitex;run()});
  wireLab({reset:()=>{gitState=createGitState();gitHistory=[];paint()},
   copy:()=>navigator.clipboard&&navigator.clipboard.writeText(gitHistory.join("\n\n")),
   download:()=>labDownload("git-simulator.txt",gitHistory.join("\n\n"))});
  summary();
 }
 function paintBrevo(){
  const L=LAB[lang]||LAB.es;
  const field=(k,type)=>`<label>${esc(L[k])}<br><input type="${type||"text"}" id="br-${k}" style="width:100%" autocomplete="off"></label>`;
  body.innerHTML=`<div class="warn">${esc(L.brevoNote)}</div>
  <div class="split" data-show="code" style="margin-top:1rem">
   <div class="pane codepane"><div class="panebar"><span class="filetab" aria-selected="true">Brevo · payload</span>
    <span style="margin-left:auto" class="row"><button class="iconbtn" data-lab="reset">${esc(t.reset)}</button></span></div>
    <div style="padding:1rem" class="grid">
     ${field("senderName")}${field("senderEmail","email")}${field("toEmail","email")}${field("toName")}${field("subject")}
     <label>${esc(L.html)}<br><textarea class="code" id="br-html" style="min-height:110px;border-radius:12px" spellcheck="false"></textarea></label>
     ${field("templateId","number")}
     <label>${esc(L.params)}<br><textarea class="code" id="br-params" style="min-height:70px;border-radius:12px" spellcheck="false"></textarea></label>
     <span class="muted small">${esc(L.templateHint)}</span></div></div>
   <div class="pane previewpane"><div class="panebar"><span class="live"><i></i>${esc(L.brevoPreview)}</span>
    <span style="margin-left:auto" class="row"><button class="iconbtn" data-lab="copy">${esc(t.copy)}</button>
    <button class="iconbtn" data-lab="download">${esc(t.download)}</button></span></div>
    <div id="labout" style="padding:1.1rem"></div></div></div>`;
  const keys=["senderName","senderEmail","toEmail","toName","subject","html","templateId","params"];
  keys.forEach(k=>{body.querySelector("#br-"+k).value=brevo[k]==null?"":brevo[k]});
  const summary=()=>{
   const r=brevoCheck(brevo); // solo se revisa y se muestra: no hay botón de enviar
   body.querySelectorAll('[data-lab="copy"],[data-lab="download"]').forEach(b=>{b.disabled=r.secret});
   body.querySelector("#labout").innerHTML=`
    ${r.secret?`<div class="warn">${esc(L.secretWarn)}</div>`:""}
    ${r.valid||r.errors.length?`<div class="feedback ${r.valid?"good":"bad"}">${r.valid?`<b>${esc(L.brevoValid)}</b>`
      :r.errors.map(c=>`<p>${esc(L.brevoErrors[c]||c)}</p>`).join("")}</div>`:""}
    <div class="codebox"><pre>${esc(JSON.stringify(r.payload,null,2))}</pre></div>
    <p class="muted small">SMTP · 587 · STARTTLS</p>`;
  };
  const auto=debounce(summary,250);
  keys.forEach(k=>body.querySelector("#br-"+k).addEventListener("input",e=>{brevo[k]=e.target.value;auto()}));
  const json=()=>{const r=brevoCheck(brevo);return r.secret?null:JSON.stringify(r.payload,null,2)};
  wireLab({reset:()=>{brevo=TEMPLATES.brevo(lang);paint()},
   copy:()=>{const j=json();if(j&&navigator.clipboard)navigator.clipboard.writeText(j)},
   download:()=>{const j=json();if(j)labDownload("brevo-payload.json",j)}});
  summary();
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
return {render,webDoc,reactDoc,supabaseDoc,debounce,TEMPLATES,LAB,checkJSON,jsonCheck:checkJSON,formatJSON,minifyJSON,validateXMLText,checkMjs,mjsCheck:checkMjs,createGitState,runGitCommand,gitSim,brevoPayload,brevoCheck,checkPython,pythonCheck:checkPython};
})();
if(typeof module!=="undefined"&&module.exports)module.exports=CVEditor;
if(typeof window!=="undefined")window.CVEditor=CVEditor;
