import {createRequire} from "node:module";
import {writeFileSync,mkdirSync} from "node:fs";
const require=createRequire(import.meta.url);
const {TRACKS,CONCEPTS,COUNTS}=require("../assets/data.js");
const BASE="https://hackerboypro29.github.io/codigovivo";
const esc=s=>String(s).replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
const slug={html:"html",css:"css",js:"javascript",python:"python",jsx:"jsx",react:"react",json:"json",xml:"xml",mjs:"mjs",supabase:"supabase",git:"git-github",brevo:"brevo",ts:"typescript",tools:"herramientas-produccion",security:"http-apis-seguridad",sql:"sql",testing:"pruebas",algo:"algoritmos",webapps:"apps-web-reales"};
const slugEn={...slug,tools:"tools-production",security:"http-apis-security",testing:"testing",algo:"algorithms",webapps:"real-web-apps"};
const slugOf=(lang,id)=>(lang==="es"?slug:slugEn)[id];
function page(lang,tr){
 const es=lang==="es",L=o=>o[lang];
 const title=es?`Aprende ${tr.name} desde cero — lecciones, prácticas y editor en vivo | CódigoVivo`
               :`Learn ${tr.name} from scratch — lessons, practice and live editor | CódigoVivo`;
 const desc=es?`${L(tr.desc)} ${CONCEPTS.filter(c=>c.track===tr.id).length} lecciones con el porqué de cada patrón y ${COUNTS.byTrack[tr.id]} prácticas con explicación al instante. Gratis y sin cuenta.`
              :`${L(tr.desc)} ${CONCEPTS.filter(c=>c.track===tr.id).length} lessons with the why behind every pattern and ${COUNTS.byTrack[tr.id]} practices with instant explanations. Free, no account.`;
 const path=es?`/aprender-${slugOf("es",tr.id)}.html`:`/en/learn-${slugOf("en",tr.id)}.html`;
 const other=es?`/en/learn-${slugOf("en",tr.id)}.html`:`/aprender-${slugOf("es",tr.id)}.html`;
 const root=es?"./":"../";
 const lessons=CONCEPTS.filter(c=>c.track===tr.id);
 return `<!DOCTYPE html>
<html lang="${lang}">
<head>
<meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">
<title>${esc(title)}</title>
<meta name="description" content="${esc(desc)}">
<meta name="robots" content="index,follow">
<link rel="canonical" href="${BASE}${path}">
<link rel="alternate" hreflang="${lang}" href="${BASE}${path}">
<link rel="alternate" hreflang="${es?"en":"es"}" href="${BASE}${other}">
<link rel="alternate" hreflang="x-default" href="${BASE}/aprender-${slugOf("es",tr.id)}.html">
<meta property="og:type" content="article"><meta property="og:title" content="${esc(title)}">
<meta property="og:description" content="${esc(desc)}"><meta property="og:url" content="${BASE}${path}">
<meta property="og:image" content="${BASE}/assets/og.svg"><meta name="twitter:card" content="summary_large_image">
<link rel="icon" href="${root}assets/logo.svg" type="image/svg+xml">
<link rel="stylesheet" href="${root}assets/styles.css">
<script type="application/ld+json">${JSON.stringify({"@context":"https://schema.org","@type":"Course",name:title,description:desc,url:BASE+path,inLanguage:lang,isAccessibleForFree:true,provider:{"@type":"Organization",name:"CódigoVivo",url:BASE+"/"},hasCourseInstance:{"@type":"CourseInstance",courseMode:"online"}})}</script>
</head>
<body><header class="top"><div class="wrap topin"><a class="logo" href="${root}${es?"":"?lang=en"}"><img src="${root}assets/logo.svg" width="36" height="36" alt="">Código<b>Vivo</b></a>
<nav class="main" style="display:flex"><a href="${root}#aprender/${tr.id}">${es?"Aprender":"Learn"}</a><a href="${root}#practicas/${tr.id}">${es?"Prácticas":"Practice"}</a><a href="${root}#editor">${es?"Editor en vivo":"Live editor"}</a><a href="${BASE}${other}">${es?"EN":"ES"}</a></nav></div></header>
<main class="wrap"><section class="block">
<span class="eyebrow"><span class="dot"></span>${lessons.length} ${es?"lecciones":"lessons"} · ${COUNTS.byTrack[tr.id]} ${es?"prácticas":"practices"}</span>
<h1>${es?"Aprende":"Learn"} <span class="grad">${tr.name}</span> ${es?"entendiendo el porqué":"by understanding the why"}</h1>
<p class="lead">${esc(L(tr.desc))}</p>
<div class="cta"><a class="btn" href="${root}${es?"":"?lang=en"}#aprender/${tr.id}">${es?"Empezar las lecciones":"Start the lessons"}</a>
<a class="btn ghost" href="${root}${es?"":"?lang=en"}#practicas/${tr.id}">${es?"Practicar ahora":"Practice now"}</a>
<a class="btn ghost" href="${root}${es?"":"?lang=en"}#editor">${es?"Editor con vista previa en vivo":"Editor with live preview"}</a></div>
<h2 style="margin-top:2.5rem">${es?"La ruta":"The route"}</h2><p>${esc(L(tr.route))}</p>
<h2>${es?"Patrones que se repiten":"Patterns that repeat"}</h2><ul>${tr.patterns.map(p=>`<li>${esc(L(p))}</li>`).join("")}</ul>
${lessons.map(c=>`<article class="card detail" style="margin:1rem 0">
<h2>${esc(L(c.title))}</h2><div class="codebox"><pre>${esc(c.code)}</pre></div>
<h4>${es?"Qué es":"What it is"}</h4><p>${esc(L(c.what))}</p>
<h4>${es?"Por qué funciona así":"Why it works this way"}</h4><p>${esc(L(c.why))}</p>
<h4>${es?"Para qué se usa en la vida real":"What it is used for in real life"}</h4><p>${esc(L(c.use))}</p>
<h4>${es?"Error común":"Common mistake"}</h4><div class="err">${esc(L(c.error))}</div>
<h4>${es?"Forma rápida de aprenderlo":"Fast way to learn it"}</h4><div class="fast"><b>${esc(L(c.fast))}</b></div>
${c.steps?`<h4>${es?"Paso a paso":"Step by step"}</h4><ol>${c.steps.map(x=>`<li>${esc(L(x))}</li>`).join("")}</ol><h4>${es?"Reto de comprobación":"Checkpoint challenge"}</h4><p>${esc(L(c.checkpoint))}</p>`:""}
</article>`).join("\n")}
<h2>${es?"Sigue aprendiendo":"Keep learning"}</h2>
<nav class="row">${TRACKS.filter(x=>x.id!==tr.id).map(x=>`<a class="pill" href="${es?`aprender-${slugOf("es",x.id)}.html`:`learn-${slugOf("en",x.id)}.html`}">${x.name}</a>`).join("")}</nav>
</section></main>
<footer><div class="wrap"><p>CódigoVivo — ${es?"gratis, sin cuenta, en español e inglés.":"free, no account, in Spanish and English."}</p></div></footer>
</body></html>\n`;
}
mkdirSync(new URL("../en",import.meta.url),{recursive:true});
const urls=[["/", "1.0"],["/en/","0.9"]];
for(const tr of TRACKS){
 writeFileSync(new URL(`../aprender-${slugOf("es",tr.id)}.html`,import.meta.url),page("es",tr));
 writeFileSync(new URL(`../en/learn-${slugOf("en",tr.id)}.html`,import.meta.url),page("en",tr));
 urls.push([`/aprender-${slugOf("es",tr.id)}.html`,"0.8"],[`/en/learn-${slugOf("en",tr.id)}.html`,"0.7"]);
}
writeFileSync(new URL("../sitemap.xml",import.meta.url),
`<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n`+
urls.map(([u,p])=>`  <url><loc>${BASE}${u}</loc><changefreq>weekly</changefreq><priority>${p}</priority></url>`).join("\n")+
`\n</urlset>\n`);
console.log("pages",TRACKS.length*2,"sitemap",urls.length,"items",COUNTS.items);
