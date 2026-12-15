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
ok(CV.TRACKS.length===6,"6 rutas");
ok(CV.CONCEPTS.length===72,"72 lecciones");
for(const tr of CV.TRACKS)ok(CV.CONCEPTS.filter(c=>c.track===tr.id).length===12,tr.id+" 12 lecciones");
ok(CV.ITEMS.length>=5000,"al menos 5000 prácticas: "+CV.ITEMS.length);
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
for(const t of ["choice","fill","error","predict","order","write","boolean","match"])ok(types.has(t),"tipo "+t);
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
ok(appsrc.includes('id="resetprogress"')&&appsrc.includes("Reiniciar progreso")&&appsrc.includes("Reset progress"),"botón de reiniciar progreso ES/EN");
ok(appsrc.includes("window.confirm(T.resetProgressConfirm)"),"reinicio pide confirmación");
ok(appsrc.includes("progress={lessons:{},answers:{},days:[]};save();viewHome(el)"),"reinicio borra lecciones, respuestas y racha y repinta");
/* Páginas, SEO, enlaces, secretos */
const pages=["index.html","en/index.html",...readdirSync(root).filter(f=>f.startsWith("aprender-")),
 ...readdirSync(new URL("en/",root)).filter(f=>f.startsWith("learn-")).map(f=>"en/"+f)];
ok(pages.length===14,"14 páginas SEO: "+pages.length);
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
ok((sm.match(/<loc>/g)||[]).length===14,"sitemap 14 URLs");
ok(read("robots.txt").includes("sitemap.xml"),"robots apunta al sitemap");
ok(read("index.html").includes(String(CV.ITEMS.length).replace(/(\d)(\d{3})$/,"$1.$2"))||read("index.html").includes(String(CV.ITEMS.length)),"conteo real en portada");
const all=pages.map(read).join("")+read("assets/data.js")+read("assets/app.js")+edsrc;
ok(!/(service_role\s*[:=]\s*['"][A-Za-z0-9]|sb_secret_|eyJhbGciOi|ghp_[A-Za-z0-9]|github_pat_)/.test(all),"sin secretos");
console.log(`OK ${n} comprobaciones · ${CV.ITEMS.length} prácticas · ${CV.CONCEPTS.length} lecciones ·`,JSON.stringify(CV.COUNTS.byTrack),JSON.stringify(CV.COUNTS.byType));
