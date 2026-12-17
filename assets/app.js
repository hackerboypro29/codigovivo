"use strict";
const {TRACKS,CONCEPTS,ITEMS,COUNTS,PLAN=[],CAPSTONES=[]}=window.CV;
const I18N={
es:{home:"Inicio",learn:"Aprender",practice:"Prácticas",exams:"Exámenes",editor:"Editor",fast:"Ruta rápida",tagline:"HTML, CSS, JavaScript, JSON, Python de principiante a profesional, JSX, React, XML, .mjs, Supabase, Git, Brevo, TypeScript, herramientas, seguridad, SQL, pruebas, algoritmos y apps reales — entendiendo el porqué.",
heroA:"Aprende a crear la web,",heroB:"código a código.",heroP:"Lecciones de HTML, CSS, JavaScript, JSON, Python completo de principiante a profesional (60 lecciones y miles de ejemplos y exámenes), JSX, React, XML, .mjs, Supabase, Git, Brevo, TypeScript, herramientas y producción, HTTP y seguridad, SQL profundo, pruebas, algoritmos y apps web reales que explican por qué funciona cada patrón, para qué se usa en apps reales y cómo recordarlo rápido. Miles de prácticas con explicación al instante y un editor con vista previa y laboratorios seguros.",
start:"Empezar a aprender",openEditor:"Abrir el editor",lessons:"lecciones",practices:"prácticas y preguntas",tracks:"rutas",free:"gratis, sin cuenta",
yourProgress:"Tu progreso",xp:"XP",streak:"días de racha",mastery:"dominio",done:"completadas",correct:"aciertos",review:"para repasar",resetProgress:"Reiniciar progreso",resetProgressConfirm:"¿Borrar tu progreso de CódigoVivo en este navegador? Se van XP, lecciones, respuestas, errores y racha. No se puede deshacer.",
chooseTrack:"Escoge tu ruta",chooseP:"De la primera etiqueta y tu primer print en Python a una app con usuarios, datos, APIs, control de versiones y correo seguro. Cada ruta se puede estudiar sola o en orden.",
how:"Cómo se aprende rápido aquí",how1:"Entiende el porqué",how1p:"Cada concepto dice qué es, por qué funciona así, dónde se usa de verdad y el error que todos cometen.",
how2:"Practica de 14 maneras",how2p:"Elegir, completar, cazar errores, predecir, ordenar, escribir código, verdadero/falso, relacionar, depurar, buenas prácticas, comandos, seguridad, refactorizar y escenarios reales.",
how3:"Crea con preview en vivo",how3p:"Escribe HTML, CSS, JS o React y mira la página cambiar mientras escribes, y prueba laboratorios seguros de Python, JSON, XML, .mjs, Git y Brevo sin tocar nada real.",
all:"Todo",level:"Nivel",beginner:"Principiante",intermediate:"Intermedio",advanced:"Avanzado",search:"Buscar…",
what:"Qué es",why:"Por qué funciona así",use:"Para qué se usa en la vida real",commonError:"Error común",fastWay:"Forma rápida de aprenderlo",stepByStep:"Paso a paso",checkpoint:"Reto de comprobación",capstones:"Proyectos guiados completos",capstonesP:"Cinco productos de principio a despliegue, con pasos en orden, incluido uno completo en Python.",
markDone:"Marcar aprendida",learned:"Aprendida ✓",practiceThis:"Practicar esta ruta",back:"← Volver",copy:"Copiar",
type:"Tipo",mode:"Modo",allItems:"Todas",mistakes:"Mis errores",spaced:"Repaso espaciado",newOnly:"Nuevas",available:"disponibles",
check:"Comprobar",next:"Siguiente →",correctMsg:"Correcto. ",wrongMsg:"Casi. ",realUse:"Uso real: ",answerWas:"Respuesta: ",
writeHere:"Escribe tu respuesta…",orderHint:"Pulsa las piezas en el orden correcto.",resetOrder:"Reiniciar orden",noItems:"No hay prácticas con esos filtros todavía. Prueba con Todo.",
examTitle:"Exámenes con reloj",examP:"Mezclados o por ruta, con explicación en cada respuesta y nota final honesta.",questions:"preguntas",mixed:"Mezclado",startExam:"Empezar examen",
timeLeft:"Tiempo",question:"Pregunta",of:"de",score:"Nota",examDone:"Examen terminado",again:"Otro examen",reviewMistakes:"Repasar errores",timesUp:"Se acabó el tiempo.",
fastTitle:"Ruta rápida y chuletas",fastP:"Un plan por etapas, patrones que se repiten, atajos, proyectos pequeños y «si ves X, piensa Y» para cada ruta.",
route:"Ruta",patterns:"Patrones que se repiten",signals:"Si ves X, piensa Y",projects:"Proyectos pequeños",cheat:"Chuleta",
editorTitle:"Editor con vista previa en vivo",editorP:"Escribe y mira tu página al mismo tiempo. La vista se actualiza sola mientras escribes; el código web corre aislado en un marco seguro y Python, JSON, XML, .mjs, Git y Brevo son laboratorios locales que no ejecutan ni envían nada real.",
livePreview:"Vista previa en vivo",code:"Código",preview:"Vista previa",auto:"automática",consoleEmpty:"Consola: sin mensajes todavía.",
desktop:"Escritorio",tablet:"Tableta",mobile:"Móvil",refresh:"Actualizar",fullscreen:"Pantalla completa",reset:"Reiniciar",download:"Descargar",
editorHint:"Consejo: cambia un color, un texto o un número y mira la vista previa. Si algo falla, la consola lo explica sin romper el editor.",
sbSafetyTitle:"Seguridad Supabase:",sbSafety:"la vista de la consulta se actualiza sola, pero la base de datos NUNCA se toca al escribir: solo cuando pulsas Ejecutar. Usa la llave publicable de tu propio proyecto, jamás la service_role, y protege cada tabla con RLS.",
sbUrl:"URL de tu proyecto",sbKey:"Llave publicable (solo esta sesión)",runQuery:"Ejecutar consulta",sbSession:"No se guarda en el navegador ni se envía a ningún sitio salvo tu proyecto Supabase.",
queryPreview:"Vista de la consulta · en vivo",sbAutoNote:"Esto se actualiza mientras escribes. Nada se ejecuta hasta pulsar Ejecutar.",table:"Tabla",
sbNeed:"Pon la URL https://tu-proyecto.supabase.co y tu llave publicable para ejecutar.",running:"Ejecutando contra tu proyecto…",
checkSql:"Revisar SQL",sqlNote:"Una página estática no puede ejecutar SQL con seguridad: aquí lo practicas, lo revisas y lo copias al SQL Editor de tu proyecto.",
sqlDanger:"Ojo: hay UPDATE o DELETE que puede no llevar WHERE.",sqlOk:"Se ve bien: termina en ; y sin borrados a ciegas.",sqlSemi:"Falta el ; final.",
types:{choice:"Opción múltiple",fill:"Completar código",error:"Detectar el error",predict:"Predecir el resultado",order:"Ordenar",write:"Escribir código",boolean:"Verdadero o falso",match:"Relacionar",debug:"Depurar",best:"Buena práctica",command:"Comando",security:"Seguridad",refactor:"Refactorizar",scenario:"Escenario real"},
practiceTypes:"tipos de práctica",planTitle:"Plan de aprendizaje",planP:"Un camino original por etapas: entiende una base, construye algo pequeño con ella y solo entonces sube de nivel.",stage:"Etapa",focus:"Enfoque",build:"Construye",
studyTitle:"Cómo estudiar sin quemarte",studyTips:["Sesiones cortas y seguidas ganan: 25 minutos hoy valen más que 5 horas un domingo al mes.","Primero la lección, luego prácticas de esa ruta el mismo día: leer sin practicar se evapora.","Escribe el código a mano en el editor y rómpelo a propósito; el error que viste no se olvida.","Repite tus errores con el repaso espaciado hasta que salgan sin pensar.","Termina cada etapa construyendo su proyecto pequeño, aunque quede feo: terminado enseña más que perfecto.","Git desde temprano: un commit por avance pequeño es tu botón de deshacer."],
footerP:"CódigoVivo es un proyecto abierto y gratuito. Tu progreso vive solo en tu navegador.",theme:"Tema",menu:"Menú"},
en:{home:"Home",learn:"Learn",practice:"Practice",exams:"Exams",editor:"Editor",fast:"Fast track",tagline:"HTML, CSS, JavaScript, JSON, Python from beginner to professional, JSX, React, XML, .mjs, Supabase, Git, Brevo, TypeScript, tools, security, SQL, testing, algorithms and real apps — understanding the why.",
heroA:"Learn to build the web,",heroB:"code by code.",heroP:"Lessons on HTML, CSS, JavaScript, JSON, complete Python from beginner to professional (60 lessons and thousands of examples and exams), JSX, React, XML, .mjs, Supabase, Git, Brevo, TypeScript, tools and production, HTTP and security, deep SQL, testing, algorithms and real web apps that explain why each pattern works, what it is used for in real apps and how to remember it fast. Thousands of practices with instant explanations and an editor with live preview and safe labs.",
start:"Start learning",openEditor:"Open the editor",lessons:"lessons",practices:"practices and questions",tracks:"tracks",free:"free, no account",
yourProgress:"Your progress",xp:"XP",streak:"day streak",mastery:"mastery",done:"completed",correct:"correct",review:"to review",resetProgress:"Reset progress",resetProgressConfirm:"Erase your CódigoVivo progress in this browser? XP, lessons, answers, mistakes and streak will be gone. This cannot be undone.",
chooseTrack:"Choose your track",chooseP:"From your first tag and your first Python print to an app with users, data, APIs, version control and safe email. Study each track alone or in order.",
how:"How you learn fast here",how1:"Understand the why",how1p:"Every concept says what it is, why it works that way, where it is really used and the mistake everyone makes.",
how2:"Practice 14 ways",how2p:"Choose, complete, hunt errors, predict, order, write code, true/false, match, debug, best practices, commands, security, refactor and real scenarios.",
how3:"Build with live preview",how3p:"Write HTML, CSS, JS or React and watch the page change as you type, and try safe Python, JSON, XML, .mjs, Git and Brevo labs that never touch anything real.",
all:"All",level:"Level",beginner:"Beginner",intermediate:"Intermediate",advanced:"Advanced",search:"Search…",
what:"What it is",why:"Why it works this way",use:"What it is used for in real life",commonError:"Common mistake",fastWay:"Fast way to learn it",stepByStep:"Step by step",checkpoint:"Checkpoint challenge",capstones:"Complete guided projects",capstonesP:"Five products from start to deployment, with steps in order, including a complete Python one.",
markDone:"Mark as learned",learned:"Learned ✓",practiceThis:"Practice this track",back:"← Back",copy:"Copy",
type:"Type",mode:"Mode",allItems:"All",mistakes:"My mistakes",spaced:"Spaced review",newOnly:"New",available:"available",
check:"Check",next:"Next →",correctMsg:"Correct. ",wrongMsg:"Close. ",realUse:"Real use: ",answerWas:"Answer: ",
writeHere:"Write your answer…",orderHint:"Tap the pieces in the correct order.",resetOrder:"Reset order",noItems:"No practices with those filters yet. Try All.",
examTitle:"Timed exams",examP:"Mixed or by track, with an explanation on every answer and an honest final score.",questions:"questions",mixed:"Mixed",startExam:"Start exam",
timeLeft:"Time",question:"Question",of:"of",score:"Score",examDone:"Exam finished",again:"Another exam",reviewMistakes:"Review mistakes",timesUp:"Time is up.",
fastTitle:"Fast track and cheat sheets",fastP:"A staged plan, repeating patterns, shortcuts, small projects and “if you see X, think Y” for every track.",
route:"Route",patterns:"Patterns that repeat",signals:"If you see X, think Y",projects:"Small projects",cheat:"Cheat sheet",
editorTitle:"Editor with live preview",editorP:"Write and see your page at the same time. The preview updates by itself as you type; web code runs isolated in a safe frame, and Python, JSON, XML, .mjs, Git and Brevo are local labs that never run or send anything real.",
livePreview:"Live preview",code:"Code",preview:"Preview",auto:"automatic",consoleEmpty:"Console: no messages yet.",
desktop:"Desktop",tablet:"Tablet",mobile:"Mobile",refresh:"Refresh",fullscreen:"Fullscreen",reset:"Reset",download:"Download",
editorHint:"Tip: change a color, a text or a number and watch the preview. If something fails, the console explains it without breaking the editor.",
sbSafetyTitle:"Supabase safety:",sbSafety:"the query preview updates by itself, but the database is NEVER touched while typing: only when you click Run. Use your own project's publishable key, never service_role, and protect every table with RLS.",
sbUrl:"Your project URL",sbKey:"Publishable key (this session only)",runQuery:"Run query",sbSession:"Not stored in the browser and sent nowhere except your Supabase project.",
queryPreview:"Query preview · live",sbAutoNote:"This updates as you type. Nothing runs until you click Run.",table:"Table",
sbNeed:"Enter your https://your-project.supabase.co URL and publishable key to run.",running:"Running against your project…",
checkSql:"Check SQL",sqlNote:"A static page cannot safely execute SQL: practice it here, check it, and copy it into your project's SQL Editor.",
sqlDanger:"Careful: an UPDATE or DELETE may have no WHERE.",sqlOk:"Looks good: ends with ; and no blind deletes.",sqlSemi:"Missing the final ;.",
types:{choice:"Multiple choice",fill:"Complete the code",error:"Spot the error",predict:"Predict the result",order:"Order",write:"Write code",boolean:"True or false",match:"Match",debug:"Debug",best:"Best practice",command:"Command",security:"Security",refactor:"Refactor",scenario:"Real scenario"},
practiceTypes:"practice types",planTitle:"Learning plan",planP:"An original staged path: understand one base, build something small with it, and only then level up.",stage:"Stage",focus:"Focus",build:"Build",
studyTitle:"How to study without burning out",studyTips:["Short, frequent sessions win: 25 minutes today beat 5 hours one Sunday a month.","Lesson first, then that track's practices the same day: reading without practice evaporates.","Type the code by hand in the editor and break it on purpose; an error you have seen sticks.","Repeat your mistakes with spaced review until they come out without thinking.","Finish each stage by building its small project, even if it is ugly: finished teaches more than perfect.","Git from early on: one commit per small step is your undo button."],
footerP:"CódigoVivo is a free, open project. Your progress lives only in your browser.",theme:"Theme",menu:"Menu"}};
const $=(s,r=document)=>r.querySelector(s);
const esc=s=>String(s).replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
const store={get(k,d){try{const v=localStorage.getItem("cv-"+k);return v?JSON.parse(v):d}catch(e){return d}},
 set(k,v){try{localStorage.setItem("cv-"+k,JSON.stringify(v))}catch(e){}}};
let lang=new URLSearchParams(location.search).get("lang")||store.get("lang","es");
if(!I18N[lang])lang="es";
let theme=store.get("theme","dark");
let progress=store.get("progress",{lessons:{},answers:{},days:[]});
const t=()=>I18N[lang];
const tx=o=>o[lang]||o.es;
const countTracks=()=>COUNTS.tracks||TRACKS.length;
const countTypes=()=>COUNTS.types||Object.keys(t().types).length;
const countProjects=()=>COUNTS.projects!=null?COUNTS.projects:TRACKS.reduce((n,tr)=>n+(tr.projects||[]).length,0);
function save(){store.set("progress",progress)}
function touchDay(){const d=new Date().toISOString().slice(0,10);if(!progress.days.includes(d)){progress.days.push(d);save()}}
function streak(){let n=0;const d=new Date();for(;;){const s=d.toISOString().slice(0,10);if(progress.days.includes(s)){n++;d.setDate(d.getDate()-1)}else if(n===0){d.setDate(d.getDate()-1);if(!progress.days.includes(d.toISOString().slice(0,10)))break}else break}return n}
function stats(){
 const ans=Object.values(progress.answers),ok=ans.filter(a=>a.ok).length,les=Object.keys(progress.lessons).length;
 return {ok,les,xp:ok*10+les*25,mistakes:ans.filter(a=>!a.ok).length,mastery:Math.round(100*(ok+les*20)/(ITEMS.length+CONCEPTS.length*20))};
}
function applyChrome(){
 document.documentElement.lang=lang;document.documentElement.dataset.theme=theme;
 document.title=lang==="en"?"CódigoVivo — Learn HTML, CSS, JavaScript, JSON, Python, JSX, React, XML, .mjs, Supabase, Git and Brevo":"CódigoVivo — Aprende HTML, CSS, JavaScript, JSON, Python, JSX, React, XML, .mjs, Supabase, Git y Brevo";
 const T=t();
 $("#nav").innerHTML=[["inicio",T.home],["aprender",T.learn],["practicas",T.practice],["examenes",T.exams],["editor",T.editor],["ruta",T.fast]]
  .map(([h,n])=>`<a href="#${h}" data-route="${h}">${esc(n)}</a>`).join("");
 $("#langbtn").textContent=lang==="es"?"EN":"ES";
 $("#themebtn").textContent=theme==="dark"?"☀":"☾";
 $("#themebtn").setAttribute("aria-label",T.theme);$("#burger").setAttribute("aria-label",T.menu);
 $("#footp").textContent=T.footerP;
}
function trackCard(tr){
 const T=t(),les=CONCEPTS.filter(c=>c.track===tr.id),done=les.filter(c=>progress.lessons[c.id]).length;
 return `<article class="card track" style="--c:${tr.color}">
  <div class="row spread"><span class="mark">${esc(tr.mark)}</span><span class="pill">${esc(tx(tr.level))}</span></div>
  <h3 style="font-size:1.35rem;margin-top:.8rem">${esc(tr.name)}</h3><p>${esc(tx(tr.desc))}</p>
  <p class="small muted">${les.length} ${T.lessons} · ${(COUNTS.byTrack[tr.id]||0).toLocaleString(lang)} ${T.practice.toLowerCase()}</p>
  <div class="bar" role="progressbar" aria-valuenow="${Math.round(done/les.length*100)}" aria-valuemin="0" aria-valuemax="100"><i style="width:${done/les.length*100}%"></i></div>
  <div class="cta"><a class="btn small" href="#aprender/${tr.id}">${T.learn}</a><a class="btn small ghost" href="#practicas/${tr.id}">${T.practice}</a></div></article>`;
}
function viewHome(el){
 const T=t(),s=stats();
 el.innerHTML=`
 <section class="hero"><div>
  <span class="eyebrow"><span class="dot"></span>${esc(T.free)} · ES / EN</span>
  <h1>${esc(T.heroA)}<br><span class="grad">${esc(T.heroB)}</span></h1>
  <p class="lead">${esc(T.heroP)}</p>
  <div class="cta"><a class="btn" href="#aprender">${T.start}</a><a class="btn ghost" href="#editor">${T.openEditor}</a></div>
  <div class="stats">
   <div><b>${COUNTS.lessons}</b><span>${T.lessons}</span></div>
   <div><b>${COUNTS.items.toLocaleString(lang)}</b><span>${T.practices}</span></div>
   <div><b>${countTracks()}</b><span>${T.tracks}</span></div></div></div>
  <div class="window" aria-hidden="true"><div class="winbar"><i style="background:#ff7a59"></i><i style="background:#ffd23f"></i><i style="background:#3ecf8e"></i><span style="margin-left:.5rem">codigovivo — editor</span><span class="live" style="margin-left:auto"><i></i>LIVE</span></div>
  <pre><span class="tok-c">${lang==="en"?"// why it works: state changes, screen follows":"// por qué funciona: cambia el estado, sigue la pantalla"}</span>
<span class="tok-k">function</span> <span class="tok-f">App</span>() {
  <span class="tok-k">const</span> [n, setN] = <span class="tok-f">useState</span>(0);
  <span class="tok-k">return</span> &lt;button onClick={() =&gt; setN(n + 1)}&gt;
    ${lang==="en"?"Clicks":"Clics"}: {n}
  &lt;/button&gt;;
}

<span class="tok-c">supabase</span>.from(<span class="tok-s">'tareas'</span>)
  .select(<span class="tok-s">'id,titulo'</span>).limit(10)</pre></div>
 </section>
 <section class="block"><div class="row spread"><h2>${T.yourProgress}</h2><button class="btn small ghost" id="resetprogress" type="button">${T.resetProgress}</button></div><div class="kpi">
  ${[[s.xp,T.xp],[streak(),T.streak],[s.les+"/"+COUNTS.lessons,T.lessons+" "+T.done],[s.ok,T.correct],[s.mistakes,T.review],[s.mastery+"%",T.mastery]]
   .map(([v,n])=>`<div class="card"><b>${v}</b><span class="muted small">${esc(n)}</span></div>`).join("")}
 </div></section>
 <section class="block"><h2>${T.chooseTrack}</h2><p class="lead">${esc(T.chooseP)}</p>
  <div class="grid c3" style="margin-top:1.2rem">${TRACKS.map(trackCard).join("")}</div></section>
 <section class="block"><h2>${T.capstones}</h2><p class="lead">${esc(T.capstonesP)}</p><div class="grid c2" style="margin-top:1.2rem">${CAPSTONES.map(p=>`<article class="card"><h3>${esc(tx(p.title))}</h3><p>${esc(tx(p.goal))}</p><div class="cta"><a class="btn small" href="#ruta">${T.stepByStep}</a></div></article>`).join("")}</div></section>
 <section class="block"><h2>${T.how}</h2><div class="grid c3">
  ${[[T.how1,T.how1p],[lang==="en"?`Practice ${countTypes()} ways`:`Practica de ${countTypes()} maneras`,T.how2p],[T.how3,T.how3p]].map(([a,b],i)=>`<div class="card"><span class="mark" style="--c:${["#3ecf8e","#53d8fb","#8b6cff"][i]}">${i+1}</span><h3 style="margin-top:.7rem">${esc(a)}</h3><p>${esc(b)}</p></div>`).join("")}
 </div></section>`;
 $("#resetprogress",el).onclick=()=>{if(!window.confirm(T.resetProgressConfirm))return;progress={lessons:{},answers:{},days:[]};save();viewHome(el)};
}
function viewLearn(el,trackId,lessonId){
 const T=t();
 if(lessonId){
  const c=CONCEPTS.find(x=>x.id===lessonId);if(!c)return viewLearn(el,trackId);
  const tr=TRACKS.find(x=>x.id===c.track);
  el.innerHTML=`<section class="block detail" style="max-width:860px;margin:0 auto">
   <a href="#aprender/${c.track}">${T.back}</a>
   <div class="row" style="margin-top:1rem"><span class="mark" style="--c:${tr.color}">${esc(tr.mark)}</span>
   <span class="pill">${tr.name}</span><span class="pill">${T.level} ${c.level} · ${[T.beginner,T.intermediate,T.advanced][c.level-1]}</span></div>
   <h1 style="font-size:clamp(2rem,4vw,3rem)">${esc(tx(c.title))}</h1>
   <div class="codebox"><pre>${esc(c.code)}</pre></div>
   <button class="iconbtn" id="copycode">${T.copy}</button>
   <h4>${T.what}</h4><p>${esc(tx(c.what))}</p>
   <h4>${T.why}</h4><p>${esc(tx(c.why))}</p>
   <h4>${T.use}</h4><p>${esc(tx(c.use))}</p>
   <h4>${T.commonError}</h4><div class="err">${esc(tx(c.error))}</div>
   <h4>${T.fastWay}</h4><div class="fast"><b>${esc(tx(c.fast))}</b></div>
   ${c.steps?`<h4>${T.stepByStep}</h4><ol>${c.steps.map(x=>`<li>${esc(tx(x))}</li>`).join("")}</ol>
   <h4>${T.checkpoint}</h4><div class="card"><p>${esc(tx(c.checkpoint))}</p></div>`:""}
   <div class="cta"><button class="btn" id="done">${progress.lessons[c.id]?T.learned:T.markDone}</button>
   <a class="btn ghost" href="#practicas/${c.track}">${T.practiceThis}</a>
   <a class="btn ghost" href="#editor">${T.openEditor}</a></div></section>`;
  $("#copycode").onclick=()=>navigator.clipboard&&navigator.clipboard.writeText(c.code);
  $("#done").onclick=e=>{progress.lessons[c.id]=1;touchDay();save();e.target.textContent=T.learned};
  return;
 }
 const list=trackId?CONCEPTS.filter(c=>c.track===trackId):CONCEPTS;
 el.innerHTML=`<section class="block"><h1>${T.learn}</h1>
  <div class="filters"><a class="edtab" href="#aprender" aria-selected="${!trackId}">${T.all}</a>
  ${TRACKS.map(tr=>`<a class="edtab" href="#aprender/${tr.id}" aria-selected="${trackId===tr.id}">${tr.name}</a>`).join("")}
  <input type="search" id="q" placeholder="${T.search}" aria-label="${T.search}"></div>
  <div class="grid c3" id="lessons"></div></section>`;
 const paint=q=>{
  const rows=list.filter(c=>!q||(tx(c.title)+" "+tx(c.what)).toLowerCase().includes(q));
  $("#lessons").innerHTML=rows.map(c=>{const tr=TRACKS.find(x=>x.id===c.track);return `
   <a class="card lesson track" style="--c:${tr.color};text-decoration:none;color:inherit" href="#aprender/${c.track}/${c.id}">
    <div class="row spread"><span class="pill">${tr.name} · ${T.level} ${c.level}</span>${progress.lessons[c.id]?'<span class="pill">✓</span>':""}</div>
    <h3 style="margin-top:.7rem">${esc(tx(c.title))}</h3><p class="small">${esc(tx(c.what))}</p>
    <p class="small" style="color:var(--brand)">${esc(tx(c.fast))}</p></a>`}).join("")||`<p class="muted">${T.noItems}</p>`;
 };
 paint("");$("#q").oninput=e=>paint(e.target.value.toLowerCase());
}

function norm(s){return String(s).trim().toLowerCase().replace(/\s+/g,"").replace(/;$/,"").replace(/"/g,"'")}
function shuffle(a){const x=a.slice();for(let i=x.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[x[i],x[j]]=[x[j],x[i]]}return x}
function record(item,ok){
 const old=progress.answers[item.id]||{box:0};
 progress.answers[item.id]={ok,box:ok?Math.min(5,(old.box||0)+1):0,ts:Date.now()};
 touchDay();save();
}
function renderQuestion(el,item,onNext){
 const T=t(),tr=TRACKS.find(x=>x.id===item.track);let answered=false,selected=null,picked=[];
 el.innerHTML=`<article class="card qcard">
  <div class="row spread"><span class="row"><span class="mark" style="--c:${tr.color};width:38px;height:38px">${esc(tr.mark)}</span>
  <span class="pill">${tr.name}</span><span class="pill">${T.level} ${item.level}</span><span class="pill">${esc(T.types[item.type]||item.type)}</span></span></div>
  <h3 style="font-size:1.25rem;margin-top:1rem">${esc(tx(item.prompt))}</h3>
  ${item.code?`<div class="codebox"><pre>${esc(item.code)}</pre></div>`:""}
  <div id="qbody"></div><div id="qfeed" aria-live="polite"></div>
  <div class="cta"><button class="btn" id="qcheck">${T.check}</button><button class="btn ghost" id="qnext" hidden>${T.next}</button></div></article>`;
 const body=$("#qbody",el);
 if(item.options){
  body.innerHTML=`<div class="opts">${item.options.map((o,i)=>`<button class="opt" data-i="${i}">${esc(tx(o))}</button>`).join("")}</div>`;
  body.querySelectorAll(".opt").forEach(b=>b.onclick=()=>{if(answered)return;selected=+b.dataset.i;body.querySelectorAll(".opt").forEach(x=>x.classList.toggle("sel",x===b))});
 }else if(item.type==="order"){
  const shuffled=shuffle(item.steps.map((s,i)=>({s,i})));
  const paintSteps=()=>{
   body.innerHTML=`<p class="muted small">${T.orderHint}</p>
    <div class="steps">${picked.map((p,i)=>`<div class="opt sel"><b>${i+1}.</b> <code>${esc(tx(item.steps[p]))}</code></div>`).join("")}</div>
    <div class="steps">${shuffled.filter(x=>!picked.includes(x.i)).map(x=>`<button class="opt step" data-i="${x.i}"><code>${esc(tx(x.s))}</code></button>`).join("")}</div>
    <button class="iconbtn" id="oreset">${T.resetOrder}</button>`;
   body.querySelectorAll(".step").forEach(b=>b.onclick=()=>{if(!answered){picked.push(+b.dataset.i);paintSteps()}});
   const r=$("#oreset",body);if(r)r.onclick=()=>{if(!answered){picked=[];paintSteps()}};
  };paintSteps();
 }else{
  body.innerHTML=`<input class="answer" type="text" id="qinput" placeholder="${esc(T.writeHere)}" autocomplete="off" spellcheck="false">`;
  $("#qinput",body).addEventListener("keydown",e=>{if(e.key==="Enter")$("#qcheck",el).click()});
 }
 $("#qcheck",el).onclick=()=>{
  if(answered)return;let ok=false,answerText="";
  if(item.options){if(selected===null)return;ok=selected===item.answer;answerText=tx(item.options[item.answer]);
   body.querySelectorAll(".opt").forEach((b,i)=>{b.classList.toggle("good",i===item.answer);b.classList.toggle("bad",i===selected&&!ok)});
  }else if(item.type==="order"){if(picked.length!==item.steps.length)return;ok=picked.every((p,i)=>p===i);answerText=item.steps.map(s=>tx(s)).join(" → ");
  }else{const v=$("#qinput",body).value;if(!v.trim())return;ok=item.expected.some(x=>norm(x)===norm(v));answerText=item.expected[0]}
  answered=true;record(item,ok);
  $("#qfeed",el).innerHTML=`<div class="feedback ${ok?"good":"bad"}"><b>${ok?T.correctMsg:T.wrongMsg}</b>${esc(tx(item.explain))}
   ${ok?"":`<p><b>${T.answerWas}</b><code>${esc(answerText)}</code></p>`}
   <p class="muted small">${T.realUse}${esc(tx(item.use))}</p></div>`;
  $("#qcheck",el).hidden=true;const n=$("#qnext",el);n.hidden=false;n.focus();
  n.onclick=()=>onNext(ok);
 };
}
function viewPractice(el,trackId){
 const T=t();
 el.innerHTML=`<section class="block"><h1>${T.practice}</h1>
  <p class="lead">${COUNTS.items.toLocaleString(lang)} ${T.practices} · ${countTypes()} ${lang==="en"?"ways to practice":"maneras de practicar"} · ${countTracks()} ${T.tracks}</p>
  <div class="filters">
   <select id="f-track" aria-label="${T.tracks}"><option value="">${T.all}</option>${TRACKS.map(tr=>`<option value="${tr.id}" ${tr.id===trackId?"selected":""}>${tr.name}</option>`).join("")}</select>
   <select id="f-level" aria-label="${T.level}"><option value="">${T.level}: ${T.all}</option>${[1,2,3].map(n=>`<option value="${n}">${T.level} ${n}</option>`).join("")}</select>
   <select id="f-type" aria-label="${T.type}"><option value="">${T.type}: ${T.all}</option>${Object.entries(T.types).map(([k,v])=>`<option value="${k}">${esc(v)}</option>`).join("")}</select>
   <select id="f-mode" aria-label="${T.mode}"><option value="all">${T.allItems}</option><option value="new">${T.newOnly}</option><option value="mistakes">${T.mistakes}</option><option value="spaced">${T.spaced}</option></select>
   <input type="search" id="f-q" placeholder="${T.search}">
   <span class="pill" id="f-count"></span></div>
  <div id="qzone"></div></section>`;
 let queue=[];
 function refill(){
  const tr=$("#f-track").value,lv=$("#f-level").value,ty=$("#f-type").value,mo=$("#f-mode").value,q=$("#f-q").value.toLowerCase();
  const now=Date.now();
  const list=ITEMS.filter(i=>(!tr||i.track===tr)&&(!lv||i.level===+lv)&&(!ty||i.type===ty)
   &&(!q||(tx(i.prompt)+" "+i.code).toLowerCase().includes(q))
   &&(mo==="all"||(mo==="new"&&!progress.answers[i.id])
     ||(mo==="mistakes"&&progress.answers[i.id]&&!progress.answers[i.id].ok)
     ||(mo==="spaced"&&progress.answers[i.id]&&now-progress.answers[i.id].ts>Math.pow(2,progress.answers[i.id].box)*3600e3)));
  $("#f-count").textContent=list.length.toLocaleString(lang)+" "+T.available;
  queue=shuffle(list);next();
 }
 function next(){
  const item=queue.pop();
  if(!item){$("#qzone").innerHTML=`<div class="card qcard"><p>${T.noItems}</p></div>`;return}
  renderQuestion($("#qzone"),item,()=>queue.length?next():refill());
 }
 el.querySelectorAll("select,input").forEach(x=>x.addEventListener("change",refill));
 $("#f-q").addEventListener("input",refill);
 refill();
}
function viewExams(el){
 const T=t();
 el.innerHTML=`<section class="block"><h1>${T.examTitle}</h1><p class="lead">${esc(T.examP)}</p>
  <div class="card qcard"><div class="filters">
   <select id="e-track"><option value="">${T.mixed} (${countTracks()} ${T.tracks})</option>${TRACKS.map(tr=>`<option value="${tr.id}">${tr.name}</option>`).join("")}</select>
   <select id="e-level"><option value="">${T.level}: ${T.all}</option>${[1,2,3].map(n=>`<option value="${n}">${T.level} ${n}</option>`).join("")}</select>
   <select id="e-n">${[10,20,30].map(n=>`<option value="${n}">${n} ${T.questions}</option>`).join("")}</select>
   <button class="btn" id="e-start">${T.startExam}</button></div>
   <div id="ezone"></div></div></section>`;
 $("#e-start").onclick=()=>{
  const tr=$("#e-track").value,lv=$("#e-level").value,n=+$("#e-n").value;
  const pool=shuffle(ITEMS.filter(i=>(!tr||i.track===tr)&&(!lv||i.level===+lv))).slice(0,n);
  let i=0,ok=0,seconds=n*60,timer;
  const zone=$("#ezone");
  function finish(up){
   clearInterval(timer);
   zone.innerHTML=`<div class="feedback ${ok/pool.length>=.7?"good":"bad"}"><h3>${T.examDone}</h3>
    ${up?`<p>${T.timesUp}</p>`:""}<p style="font-size:2rem"><b>${T.score}: ${ok}/${pool.length} · ${Math.round(ok/pool.length*100)}%</b></p>
    <div class="bar"><i style="width:${ok/pool.length*100}%"></i></div>
    <div class="cta"><button class="btn" id="e-again">${T.again}</button><a class="btn ghost" href="#practicas">${T.reviewMistakes}</a></div></div>`;
   $("#e-again").onclick=()=>viewExams(el);
  }
  function step(){
   if(i>=pool.length)return finish(false);
   zone.innerHTML=`<div class="row spread"><span class="pill">${T.question} ${i+1} ${T.of} ${pool.length}</span>
    <span class="pill" id="e-clock">${T.timeLeft}: ${Math.floor(seconds/60)}:${String(seconds%60).padStart(2,"0")}</span></div>
    <div class="bar" style="margin:.7rem 0"><i style="width:${i/pool.length*100}%"></i></div><div id="e-q"></div>`;
   renderQuestion($("#e-q"),pool[i],good=>{if(good)ok++;i++;step()});
  }
  timer=setInterval(()=>{seconds--;const c=$("#e-clock");
   if(c)c.textContent=`${T.timeLeft}: ${Math.floor(seconds/60)}:${String(Math.max(0,seconds%60)).padStart(2,"0")}`;
   if(seconds<=0)finish(true)},1000);
  step();
 };
}
function viewFast(el){
 const T=t();
 const plan=Array.isArray(PLAN)?PLAN:[];
 el.innerHTML=`<section class="block"><h1>${T.fastTitle}</h1><p class="lead">${esc(T.fastP)}</p>
  <div class="kpi" style="margin-top:1.2rem">
   ${[[COUNTS.lessons,T.lessons],[COUNTS.items.toLocaleString(lang),T.practices],[countTracks(),T.tracks],[countTypes(),T.practiceTypes],[countProjects(),T.projects]]
    .map(([v,n])=>`<div class="card"><b>${v}</b><span class="muted small">${esc(n)}</span></div>`).join("")}
  </div>
  ${plan.length?`<h2 style="margin-top:2rem">${T.planTitle}</h2><p class="lead">${esc(T.planP)}</p>
  <div class="grid c2" style="margin-top:1.2rem">${plan.map((st,i)=>`
   <article class="card">
    <div class="row"><span class="mark" style="--c:${(TRACKS.find(x=>x.id===(st.tracks||[])[0])||{}).color||"#3ecf8e"}">${i+1}</span>
    <span class="pill">${T.stage} ${i+1}</span></div>
    <h3 style="margin-top:.7rem">${esc(tx(st.title))}</h3>
    <h4>${T.focus}</h4><p>${esc(tx(st.focus))}</p>
    <h4>${T.build}</h4><p>${esc(tx(st.build))}</p>
    <p>${(st.tracks||[]).map(id=>{const tr=TRACKS.find(x=>x.id===id);return tr?`<a class="pill" href="#aprender/${tr.id}">${esc(tr.name)}</a>`:""}).join(" ")}</p>
   </article>`).join("")}</div>`:""}
  ${CAPSTONES.length?`<h2 style="margin-top:2rem">${T.capstones}</h2><p class="lead">${esc(T.capstonesP)}</p>
  <div class="grid c2" style="margin-top:1.2rem">${CAPSTONES.map(p=>`<article class="card"><h3>${esc(tx(p.title))}</h3><p>${esc(tx(p.goal))}</p><ol>${p.steps.map(x=>`<li>${esc(tx(x))}</li>`).join("")}</ol></article>`).join("")}</div>`:""}
  <h2 style="margin-top:2rem">${T.studyTitle}</h2>
  <div class="card" style="margin-top:1rem"><ul>${T.studyTips.map(x=>`<li>${esc(x)}</li>`).join("")}</ul></div>
  <div class="grid c2" style="margin-top:1.2rem">${TRACKS.map(tr=>`
   <article class="card track" style="--c:${tr.color}">
    <div class="row"><span class="mark">${esc(tr.mark)}</span><h2 style="margin:0">${tr.name}</h2></div>
    <h4>${T.route}</h4><p>${esc(tx(tr.route))}</p>
    <h4>${T.patterns}</h4><ul>${tr.patterns.map(p=>`<li>${esc(tx(p))}</li>`).join("")}</ul>
    <h4>${T.signals}</h4><ul>${tr.signals.map(p=>`<li>${esc(tx(p))}</li>`).join("")}</ul>
    <h4>${T.projects}</h4><p>${tr.projects.map(p=>`<span class="pill">${esc(tx(p))}</span>`).join(" ")}</p>
    <h4>${T.cheat}</h4><table>${tr.cheat.map(([c,es,en])=>`<tr><td><code>${esc(c)}</code></td><td class="muted">${esc(lang==="en"?en:es)}</td></tr>`).join("")}</table>
    <div class="cta"><a class="btn small" href="#aprender/${tr.id}">${T.learn}</a><a class="btn small ghost" href="#practicas/${tr.id}">${T.practice}</a></div>
   </article>`).join("")}</div></section>`;
}
function viewEditor(el,mode){
 const T=t();
 el.innerHTML=`<section class="block"><h1>${T.editorTitle}</h1><p class="lead">${esc(T.editorP)}</p><div id="editor"></div></section>`;
 window.CVEditor.render($("#editor"),{lang,t:T,mode:["web","react","python","json","xml","mjs","supabase","git","brevo"].includes(mode)?mode:"web"});
}
function route(){
 applyChrome();
 const parts=(location.hash.replace(/^#/,"")||"inicio").split("/");
 document.querySelectorAll("#nav a").forEach(a=>a.toggleAttribute("aria-current",a.dataset.route===parts[0]));
 $("#nav").classList.remove("open");
 const el=$("#app");window.scrollTo(0,0);
 if(parts[0]==="aprender")viewLearn(el,parts[1],parts[2]);
 else if(parts[0]==="practicas")viewPractice(el,parts[1]);
 else if(parts[0]==="examenes")viewExams(el);
 else if(parts[0]==="editor")viewEditor(el,parts[1]);
 else if(parts[0]==="ruta")viewFast(el);
 else viewHome(el);
}
$("#langbtn").onclick=()=>{lang=lang==="es"?"en":"es";store.set("lang",lang);route()};
$("#themebtn").onclick=()=>{theme=theme==="dark"?"light":"dark";store.set("theme",theme);applyChrome()};
$("#burger").onclick=()=>$("#nav").classList.toggle("open");
window.addEventListener("hashchange",route);
route();
