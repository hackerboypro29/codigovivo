import {createRequire} from "node:module";
import {readFileSync,existsSync,readdirSync} from "node:fs";
import assert from "node:assert";
import vm from "node:vm";
const require=createRequire(import.meta.url);
const CV=require("../assets/data.js");
const ED=require("../assets/editor.js");
const root=new URL("../",import.meta.url);
const read=p=>readFileSync(new URL(p,root),"utf8");
let n=0;const ok=(c,m)=>{assert(c,m);n++};
/* Contenido */
ok(CV.TRACKS.length===18,"18 rutas");
ok(CV.CONCEPTS.length===300,"300 lecciones");
for(const tr of CV.TRACKS.slice(0,11))ok(CV.CONCEPTS.filter(c=>c.track===tr.id).length===20,tr.id+" 20 lecciones");
for(const [id,nn] of Object.entries({ts:12,tools:12,security:12,sql:12,testing:10,algo:10,webapps:12})){
 ok(CV.CONCEPTS.filter(c=>c.track===id).length===nn,id+" "+nn+" lecciones nuevas");
 ok(CV.CONCEPTS.filter(c=>c.track===id).every(c=>c.steps&&c.steps.length===3&&c.steps.every(x=>x.es&&x.en)&&c.checkpoint.es&&c.checkpoint.en&&c.code.includes(c.key)),id+" paso a paso, reto y token bilingües");
 for(const lv of [1,2,3])ok(CV.ITEMS.some(i=>i.track===id&&i.level===lv),id+" nivel "+lv+" en exámenes");
}
ok(CV.CAPSTONES.length===4&&CV.CAPSTONES.every(p=>p.title.es&&p.title.en&&p.goal.es&&p.goal.en&&p.steps.length>=6&&p.steps.every(x=>x.es&&x.en)),"4 proyectos guiados bilingües");
const BASELINE=5008; /* total verificado antes de la expansión */
ok(CV.ITEMS.length-BASELINE>5000,"más de 5000 prácticas nuevas: "+(CV.ITEMS.length-BASELINE));
ok(CV.ITEMS.length===12912,"total exacto 12912: "+CV.ITEMS.length);
ok(CV.PLAN.length===14&&CV.PLAN.every(x=>x.title.es&&x.title.en&&x.focus.es&&x.focus.en&&x.build.es&&x.build.en&&x.tracks.length),"plan original bilingüe de 14 etapas");
ok(CV.COUNTS.tracks===18&&CV.COUNTS.types===14&&CV.COUNTS.projects===63&&CV.COUNTS.capstones===4,"conteos rutas/tipos/proyectos");
for(const id of ["html","css","js","json","jsx","react","xml","mjs","supabase","git","brevo"]){
 ok(CV.COUNTS.byTrack[id]>500,id+" banco de examen amplio");
 for(const lv of [1,2,3])ok(CV.ITEMS.some(i=>i.track===id&&i.level===lv),id+" nivel "+lv+" en exámenes");
}
ok(!/(youtube\.com|youtu\.be|freecodecamp|classcentral|kepowob)/i.test(read("assets/data.js")),"sin enlaces ni vídeos del correo");
ok(CV.COUNTS.items===CV.ITEMS.length,"conteo honesto");
const ids=new Set(),prompts={es:new Set(),en:new Set()};
const types=new Set();
for(const i of CV.ITEMS){
 ok(!ids.has(i.id),"id único "+i.id);ids.add(i.id);types.add(i.type);
 for(const l of ["es","en"]){
  ok(i.prompt[l]&&i.explain[l]&&i.use[l],i.id+" bilingüe "+l);
  const k=i.prompt[l]+"||"+i.code+"||"+(i.options?i.options.map(o=>o[l]).join("|"):"")+"||"+(i.expected||[]).join("|")+"||"+(i.steps||[]).map(s=>s[l]).join("|");
  ok(!prompts[l].has(k),"sin duplicado "+l+" "+i.id);prompts[l].add(k);
 }
 ok([1,2,3].includes(i.level),i.id+" nivel");
 if(i.options){
  ok(i.options.length>=2&&i.options.length<=4,i.id+" opciones");
  ok(i.answer>=0&&i.answer<i.options.length,i.id+" respuesta en rango");
  ok(new Set(i.options.map(o=>o.es)).size===i.options.length,i.id+" opciones únicas");
  for(const o of i.options)ok(o.es&&o.en,i.id+" opción bilingüe");
 }else if(i.type==="order"){ok(i.steps.length>=3,i.id+" pasos")}
 else ok(i.expected&&i.expected.length&&i.expected[0],i.id+" esperado");
}
for(const t of ["choice","fill","error","predict","order","write","boolean","match","debug","best","command","security","refactor","scenario"])ok(types.has(t)&&CV.COUNTS.byType[t]>=100,"tipo real "+t);
for(const c of CV.CONCEPTS)for(const k of ["title","what","why","use","error","fast"])
 ok(c[k].es&&c[k].en,c.id+" "+k+" bilingüe");
/* Editor: preview, sandbox, debounce, Supabase manual */
const web=ED.webDoc("<h1>Hola</h1>","h1{color:red}","console.log(1)</script><script>alert(1)");
ok(web.includes("<h1>Hola</h1>")&&web.includes("color:red"),"webDoc incluye código");
ok(!web.includes("console.log(1)</script><script>"),"webDoc escapa </script> del usuario");
const react=ED.reactDoc("function App(){return <p>{1+1}</p>}","es");
ok(react.includes("react@18.3.1")&&react.includes("@babel/standalone@7.26.4"),"React CDN fijado");
ok(react.includes("createRoot"),"React monta App");
const edsrc=read("assets/editor.js");
ok(edsrc.includes('sandbox="allow-scripts"'),"iframe sandboxed");
ok(!edsrc.includes("allow-same-origin"),"sin same-origin: el preview no toca localStorage del padre");
ok(edsrc.includes("debounce(update,350)"),"auto-preview con debounce 350ms");
ok(edsrc.includes('addEventListener("input"'),"preview al escribir");
ok(edsrc.includes("sbrun"),"Supabase solo con botón Ejecutar");
ok(!/localStorage\.setItem\([^)]*(key|sb)/i.test(edsrc),"la llave Supabase no se persiste");
await new Promise(res=>{let calls=0;const f=ED.debounce(()=>calls++,20);f();f();f();
 setTimeout(()=>{ok(calls===1,"debounce agrupa teclas");res()},60)});
/* Scripts clásicos del navegador: comparten ámbito global y no deben chocar */
const browserScope=vm.createContext({window:{},console,setTimeout,clearTimeout});
vm.runInContext(read("assets/data.js"),browserScope,{filename:"data.js"});
vm.runInContext(read("assets/editor.js"),browserScope,{filename:"editor.js"});
vm.runInContext("const {TRACKS,CONCEPTS,ITEMS,COUNTS}=window.CV;",browserScope,{filename:"app-declarations.js"});
ok(browserScope.window.CV.ITEMS.length===CV.ITEMS.length,"data.js + editor.js + declaraciones de app.js sin colisión global");
/* Reinicio de progreso: visible, bilingüe y con confirmación */
const appsrc=read("assets/app.js");
ok(appsrc.includes("stepByStep")&&appsrc.includes("CAPSTONES"),"paso a paso y proyectos guiados en la interfaz");
ok(appsrc.includes('id="resetprogress"')&&appsrc.includes("Reiniciar progreso")&&appsrc.includes("Reset progress"),"botón de reiniciar progreso ES/EN");
ok(appsrc.includes("window.confirm(T.resetProgressConfirm)"),"reinicio pide confirmación");
ok(appsrc.includes("progress={lessons:{},answers:{},days:[]};save();viewHome(el)"),"reinicio borra lecciones, respuestas y racha y repinta");
/* Laboratorios seguros */
ok(ED.validateXMLText("<r><a>1</a></r>").valid,"XML válido local");
ok(!ED.validateXMLText("<r><a></r>").valid,"XML roto detectado");
ok(ED.checkMjs("import x from './x.mjs'; export const y=1;").exports.length>=1,".mjs exportaciones");
ok(ED.gitSim(["git status"]).ok!==undefined,"simulador Git en memoria");
ok(ED.brevoCheck(ED.brevoPayload({senderName:"A",senderEmail:"a@b.co",toEmail:"c@d.co",toName:"C",subject:"Hola",html:"<p>Hola</p>"})).valid,"payload Brevo local válido");
ok(ED.checkJSON('{"a":[1,true,null]}').valid&&ED.checkJSON('{"a":[1,true,null]}').stats.totalKeys===1,"JSON válido local");
ok(!ED.checkJSON('{"a":1,}').valid,"JSON con coma final detectado");
ok(ED.minifyJSON('{ "a" : 1 }')==='{"a":1}'&&ED.formatJSON('{"a":1}').includes("\n"),"JSON formatear/minificar");
ok(!/fetch\(/.test(edsrc),"editor sin fetch: JSON/Brevo/Git/XML/.mjs no envían nada");
/* Páginas, SEO, enlaces, secretos */
const pages=["index.html","en/index.html",...readdirSync(root).filter(f=>f.startsWith("aprender-")),
 ...readdirSync(new URL("en/",root)).filter(f=>f.startsWith("learn-")).map(f=>"en/"+f)];
ok(pages.length===38,"38 páginas SEO: "+pages.length);
for(const p of pages){
 const h=read(p);
 ok(/<title>[^<]+<\/title>/.test(h)&&h.includes('name="description"')&&h.includes('rel="canonical"'),p+" SEO básico");
 ok(h.includes("hreflang"),p+" hreflang");
 for(const m of h.matchAll(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/g))JSON.parse(m[1]);
 n++;
 for(const m of h.matchAll(/(?:href|src)="([^"#]+)"/g)){
  const u=m[1].split("?")[0].split("#")[0];
  if(!u||/^https?:/.test(u)||u.startsWith("mailto:"))continue;
  const base=p.includes("/")?new URL("en/",root):root;
  ok(existsSync(new URL(u,base))||existsSync(new URL(u+"index.html",base)),p+" enlace roto: "+u);
 }
}
const sm=read("sitemap.xml");
ok((sm.match(/<loc>/g)||[]).length===38,"sitemap 38 URLs");
ok(read("robots.txt").includes("sitemap.xml"),"robots apunta al sitemap");
ok(read("en/index.html").includes("12,912")&&read("en/index.html").includes("300 lessons")&&read("en/index.html").includes("learn-typescript.html")&&read("en/index.html").includes("learn-json.html"),"conteo real en portada EN"); /* index.html ES local no se toca: la copia de GitHub lleva la etiqueta de Google; sus conteos se editan allí con cuidado */
const all=pages.map(read).join("")+read("assets/data.js")+read("assets/app.js")+edsrc;
ok(!/(service_role\s*[:=]\s*['"][A-Za-z0-9]|sb_secret_|eyJhbGciOi|ghp_[A-Za-z0-9]|github_pat_)/.test(all),"sin secretos");
console.log(`OK ${n} comprobaciones · ${CV.ITEMS.length} prácticas · ${CV.CONCEPTS.length} lecciones ·`,JSON.stringify(CV.COUNTS.byTrack),JSON.stringify(CV.COUNTS.byType));
