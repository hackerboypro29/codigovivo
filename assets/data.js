(()=>{
"use strict";
/* CódigoVivo — contenido bilingüe y motor determinista de prácticas.
   Sin claves, sin servicios externos de traducción. */
const L=(es,en)=>({es,en});
/* ---- Expansión original: XML, .mjs, Git/GitHub, Brevo + plan ---- */
const NEW_TRACKS=[
{id:"xml",name:"XML",mark:"<x/>",color:"#f59e0b",level:L("Datos con etiquetas","Tagged data"),
 desc:L("Documentos estrictos para sitemaps, feeds, SVG, configuración e intercambio de datos.","Strict documents for sitemaps, feeds, SVG, configuration and data exchange."),
 route:L("1) Documento bien formado. 2) Atributos y espacios de nombres. 3) Sitemap, RSS y SVG. 4) Leer, validar y proteger.","1) Well-formed documents. 2) Attributes and namespaces. 3) Sitemaps, RSS and SVG. 4) Reading, validating and protecting."),
 patterns:[L("Cada apertura tiene su cierre: <dato>…</dato> o <dato/>.","Every opening has its closing: <data>…</data> or <data/>."),L("Un solo elemento raíz contiene todo el documento.","One root element contains the whole document."),L("Elemento para el contenido; atributo para el dato corto que lo describe.","Element for content; attribute for the short fact describing it.")],
 signals:[L("Si ves <?xml, piensa: declaración, codificación y versión.","If you see <?xml, think: declaration, encoding and version."),L("Si ves xmlns, piensa: de qué vocabulario son estas etiquetas.","If you see xmlns, think: which vocabulary these tags belong to."),L("Si un parser falla por un &, casi seguro falta escaparlo.","If a parser fails on an &, it almost certainly needs escaping.")],
 projects:[L("Sitemap de tu sitio","Your site's sitemap"),L("Feed de novedades","News feed"),L("Iconos SVG propios","Your own SVG icons"),L("Lector XML en el navegador","XML reader in the browser")],
 cheat:[["<?xml version=\"1.0\" encoding=\"UTF-8\"?>","declaración","declaration"],["<dato/>","elemento vacío","empty element"],["&amp; &lt; &gt;","caracteres escapados","escaped characters"],["xmlns=\"urn:…\"","vocabulario del documento","document vocabulary"],["new DOMParser()","texto XML a árbol","XML text to tree"],["<urlset> <url> <loc>","piezas del sitemap","sitemap pieces"],["<![CDATA[ … ]]>","texto sin interpretar","uninterpreted text"]]},
{id:"mjs",name:".mjs",mark:"MJS",color:"#2dd4bf",level:L("Módulos modernos","Modern modules"),
 desc:L("JavaScript con import y export en Node: archivos, paquetes, entorno y arquitectura limpia.","JavaScript with import and export in Node: files, packages, environment and clean architecture."),
 route:L("1) ESM e import/export. 2) Rutas, paquetes y Node. 3) Archivos, entorno y await. 4) Carga dinámica y arquitectura.","1) ESM and import/export. 2) Paths, packages and Node. 3) Files, environment and await. 4) Dynamic loading and architecture."),
 patterns:[L("export publica; import pide por el nombre exacto.","export publishes; import asks by the exact name."),L("En ESM de Node, la ruta local lleva extensión: ./precios.mjs.","In Node ESM, local paths carry the extension: ./prices.mjs."),L("node: delante significa «viene con Node», no de npm.","node: in front means “ships with Node”, not from npm.")],
 signals:[L("Si ves require, ese archivo piensa en CommonJS.","If you see require, that file thinks in CommonJS."),L("Si falta __dirname, piensa import.meta.url.","If __dirname is missing, think import.meta.url."),L("Si un import devuelve undefined, sospecha un ciclo.","If an import returns undefined, suspect a cycle.")],
 projects:[L("CLI que ordena archivos","CLI that tidies files"),L("Generador de sitemap","Sitemap generator"),L("Script de respaldo con fs","Backup script with fs"),L("Librería pequeña con pruebas","Small library with tests")],
 cheat:[["export const total=…","publicar con nombre","publish by name"],["import { total } from './x.mjs'","pedir con nombre","ask by name"],["export default …","la pieza principal","the main piece"],["import fs from 'node:fs/promises'","archivos de Node","Node files"],["await import('./x.mjs')","cargar cuando hace falta","load when needed"],["import.meta.url","dónde vive este archivo","where this file lives"],["\"type\":\"module\"","ESM en todo el proyecto","ESM across the project"]]},
{id:"git",name:"Git · GitHub",mark:"⎇",color:"#f87171",level:L("La historia del código","The code's history"),
 desc:L("Versiones, ramas, colaboración, publicación y secretos bien guardados, sin miedo a romper.","Versions, branches, collaboration, publishing and well-kept secrets, without fear of breaking things."),
 route:L("1) Repo, commit y diff. 2) Ramas y conflictos. 3) Remoto, PR y deshacer. 4) Actions, Pages y seguridad.","1) Repo, commit and diff. 2) Branches and conflicts. 3) Remote, PRs and undoing. 4) Actions, Pages and security."),
 patterns:[L("status dice dónde estás; add elige; commit guarda la foto.","status says where you are; add chooses; commit saves the photo."),L("Una rama es una etiqueta móvil sobre un commit, no una copia.","A branch is a moving label on a commit, not a copy."),L("Commits pequeños con un motivo claro se revisan y deshacen fácil.","Small commits with one clear reason are easy to review and undo.")],
 signals:[L("Si ves <<<<<<<, hay un conflicto esperando tu decisión.","If you see <<<<<<<, a conflict is waiting for your decision."),L("Si push es rechazado, el remoto tiene trabajo que no tienes.","If push is rejected, the remote has work you do not."),L("Si un secreto entró a un commit, ya no basta borrarlo: rótalo.","If a secret entered a commit, deleting is not enough: rotate it.")],
 projects:[L("Repo personal con historial limpio","Personal repo with clean history"),L("Función en rama con PR","Feature branch with PR"),L("Sitio publicado con Pages","Site published with Pages"),L("Pruebas automáticas con Actions","Automatic tests with Actions")],
 cheat:[["git status","dónde estoy","where am I"],["git add . && git commit -m \"…\"","elegir y guardar","choose and save"],["git diff","qué cambió sin guardar","what changed unsaved"],["git switch -c rama","rama nueva","new branch"],["git pull / git push","traer y enviar","fetch in and send out"],["git restore archivo","descartar cambios locales","discard local changes"],["git revert <commit>","deshacer sin reescribir","undo without rewriting"], [".gitignore","lo que nunca se guarda","what is never saved"]]},
{id:"brevo",name:"Brevo",mark:"✉",color:"#818cf8",level:L("El correo de tu app","Your app's email"),
 desc:L("Correos transaccionales y de Auth con dominio verificado, plantillas, eventos y secretos en el servidor.","Transactional and Auth email with a verified domain, templates, events and secrets on the server."),
 route:L("1) Tipos de correo y dominio. 2) API desde el servidor. 3) Plantillas y SMTP de Auth. 4) Eventos, entrega y producción.","1) Email types and domain. 2) API from the server. 3) Templates and Auth SMTP. 4) Events, deliverability and production."),
 patterns:[L("La llave vive en el servidor o en secretos; el navegador solo pide la acción.","The key lives on the server or in secrets; the browser only requests the action."),L("Transaccional responde a una acción; marketing necesita permiso.","Transactional answers an action; marketing needs permission."),L("Enviar es la mitad: webhooks cuentan si llegó, rebotó o se abrió.","Sending is half: webhooks tell if it arrived, bounced or opened.")],
 signals:[L("Si ves una llave de API en código del navegador, alto: es secreta.","If you see an API key in browser code, stop: it is secret."),L("Si el correo cae en spam, revisa SPF, DKIM y reputación.","If mail lands in spam, check SPF, DKIM and reputation."),L("Si Auth no envía, revisa host, puerto 587 y credencial SMTP.","If Auth does not send, check host, port 587 and the SMTP credential.")],
 projects:[L("Correo de bienvenida desde el servidor","Welcome email from the server"),L("Plantilla con variables","Template with variables"),L("SMTP propio para Supabase Auth","Your own SMTP for Supabase Auth"),L("Panel de rebotes con webhooks","Bounce panel with webhooks")],
 cheat:[["process.env.BREVO_API_KEY","llave solo en servidor","key on server only"],["SPF + DKIM + DMARC","dominio que se identifica","domain that identifies itself"],["sender / to / subject","quién, a quién, qué","who, to whom, what"],["templateId + params","plantilla con datos","template with data"],["SMTP puerto 587","envío con STARTTLS","sending with STARTTLS"],["webhook: delivered, bounce","lo que pasó después","what happened next"],["idempotency key","no enviar dos veces","never send twice"]]}
];
const NEW_CONCEPT_ROWS=[
["xml",1,"declaracion","Declaración y bien formado","Declaration and well-formed","<?xml version=\"1.0\" encoding=\"UTF-8\"?>\n<catalogo><curso>HTML</curso></catalogo>","La primera línea declara versión y codificación; el resto obedece reglas estrictas.","The first line declares version and encoding; the rest obeys strict rules.","A diferencia de HTML, XML no perdona: un error y el parser se detiene.","Unlike HTML, XML does not forgive: one error and the parser stops.","Archivos de datos que otra máquina debe leer sin adivinar.","Data files another machine must read without guessing.","Espacios o texto antes de <?xml, o dos elementos raíz.","Spaces or text before <?xml, or two root elements.","Bien formado = una raíz, todo cerrado, todo entre comillas.","Well-formed = one root, everything closed, everything quoted."],
["xml",1,"elementos","Elementos y anidamiento","Elements and nesting","<curso>\n <titulo>CSS</titulo>\n <nivel>1</nivel>\n</curso>","Etiquetas que tú nombras y anidas como cajas dentro de cajas.","Tags you name and nest like boxes inside boxes.","El árbol da significado: el padre dice de qué es cada dato.","The tree gives meaning: the parent says what each fact belongs to.","Catálogos, configuración y respuestas de servicios viejos.","Catalogs, configuration and older service responses.","Cruzar etiquetas: <a><b></a></b> nunca es válido.","Crossing tags: <a><b></a></b> is never valid.","Lo que abre último, cierra primero.","What opens last closes first."],
["xml",1,"atributos","Atributos","Attributes","<curso id=\"css\" nivel=\"1\">CSS</curso>\n<!-- id describe; el texto es el contenido -->","Datos cortos pegados a la etiqueta, siempre entre comillas.","Short facts attached to the tag, always in quotes.","Un atributo no se repite ni guarda estructura; un elemento sí.","An attribute never repeats or holds structure; an element can.","Identificadores, idiomas, fechas y estados.","Identifiers, languages, dates and states.","Meter listas enteras dentro de un atributo.","Stuffing whole lists into one attribute.","¿Se repite o crece? Elemento. ¿Etiqueta corta? Atributo.","Repeats or grows? Element. Short label? Attribute."],
["xml",1,"entidades","Entidades y escape","Entities and escaping","<nota>Pan &amp; café: 5 &lt; 10</nota>\n<ejemplo><![CDATA[ if (a < b) {} ]]></ejemplo>","Formas seguras de escribir &, < y > sin romper el árbol.","Safe ways to write &, < and > without breaking the tree.","El parser lee < como etiqueta; la entidad le dice que es texto.","The parser reads < as a tag; the entity says it is text.","Títulos con símbolos y código dentro de datos.","Titles with symbols and code inside data.","Pegar texto del usuario sin escapar.","Pasting user text unescaped.","&amp; primero; CDATA cuando hay mucho código.","&amp; first; CDATA when there is lots of code."],
["xml",2,"nombres","Espacios de nombres","Namespaces","<catalogo xmlns=\"urn:ejemplo:catalogo\"\n xmlns:img=\"urn:ejemplo:imagenes\">\n <img:foto nombre=\"portada\"/></catalogo>","Apellidos que separan etiquetas iguales de vocabularios distintos.","Surnames separating identical tags from different vocabularies.","titulo puede ser de un libro o de una página; el namespace lo aclara.","title can belong to a book or a page; the namespace settles it.","Sitemaps con imágenes, feeds y documentos mezclados.","Sitemaps with images, feeds and mixed documents.","Cambiar el prefijo y creer que cambió el significado.","Changing the prefix and thinking meaning changed.","El URI es la identidad; el prefijo, solo el apodo.","The URI is the identity; the prefix, just the nickname."],
["xml",2,"sitemap","Sitemap para buscadores","Sitemap for search engines","<urlset xmlns=\"http://www.sitemaps.org/schemas/sitemap/0.9\">\n <url><loc>https://tusitio.com/cursos</loc>\n <lastmod>2026-12-14</lastmod></url>\n</urlset>","La lista oficial de páginas que quieres que Google conozca.","The official list of pages you want Google to know.","El buscador no adivina rutas: el sitemap se las entrega con fechas.","Search engines do not guess routes: the sitemap hands them over with dates.","Sitios nuevos, muchas páginas y contenido que cambia.","New sites, many pages and changing content.","URLs relativas, páginas borradas o fechas inventadas.","Relative URLs, deleted pages or invented dates.","Solo páginas vivas, absolutas y que quieres indexar.","Only live, absolute pages you want indexed."],
["xml",2,"rss","RSS y Atom","RSS and Atom","<rss version=\"2.0\"><channel>\n <title>Novedades</title>\n <item><title>Clase nueva</title><guid>clase-9</guid></item>\n</channel></rss>","Feeds que avisan de contenido nuevo sin visitar la página.","Feeds announcing new content without visiting the page.","El lector compara guid y fechas para saber qué es nuevo.","The reader compares guid and dates to know what is new.","Blogs, podcasts y novedades de tu app.","Blogs, podcasts and your app's news.","Cambiar el guid y republicar todo como nuevo.","Changing the guid and republishing everything as new.","Canal = la publicación; item = cada entrega.","Channel = the publication; item = each delivery."],
["xml",2,"svg","SVG: dibujo en XML","SVG: drawing in XML","<svg viewBox=\"0 0 100 100\" role=\"img\" aria-label=\"Círculo\">\n <circle cx=\"50\" cy=\"50\" r=\"40\" fill=\"gold\"/></svg>","Gráficos descritos con etiquetas, nítidos a cualquier tamaño.","Graphics described with tags, sharp at any size.","No hay píxeles guardados: el navegador dibuja las formas al momento.","No pixels are stored: the browser draws the shapes on the spot.","Iconos, logos, gráficos y diagramas que CSS puede pintar.","Icons, logos, charts and diagrams CSS can color.","Olvidar viewBox y pelear con la escala.","Forgetting viewBox and fighting the scale.","viewBox es el lienzo; width, cuánto se ve.","viewBox is the canvas; width, how big it shows."],
["xml",3,"domparser","Leer XML con DOMParser","Reading XML with DOMParser","const doc=new DOMParser().parseFromString(texto,'application/xml');\nif(doc.querySelector('parsererror')) throw new Error('XML roto');\nconst titulos=[...doc.querySelectorAll('titulo')].map(n=>n.textContent);","El navegador convierte texto XML en un árbol consultable.","The browser turns XML text into a queryable tree.","Es el mismo DOM de HTML, así que querySelector también manda aquí.","It is the same DOM as HTML, so querySelector rules here too.","Importar feeds, catálogos y archivos que sube el usuario.","Importing feeds, catalogs and files users upload.","No revisar parsererror: el fallo no lanza excepción.","Not checking parsererror: failure throws no exception.","Parsear, revisar error, consultar: en ese orden.","Parse, check error, query: in that order."],
["xml",3,"xpath","XPath y consultas","XPath and querying","//curso[nivel='1']/titulo\n/catalogo/curso[1]   // el primero, no el cero","Rutas que escogen nodos por posición, texto o atributo.","Paths choosing nodes by position, text or attribute.","Describe dónde está el dato en vez de recorrer el árbol a mano.","It describes where data sits instead of walking the tree by hand.","Documentos grandes, pruebas y transformaciones.","Large documents, tests and transforms.","Olvidar que XPath cuenta desde 1 y que los namespaces cuentan.","Forgetting XPath counts from 1 and namespaces matter.","/ = hijo directo; // = donde sea; [ ] = condición.","/ = direct child; // = anywhere; [ ] = condition."],
["xml",3,"xsd","XSD y validación","XSD and validation","<xs:element name=\"nivel\">\n <xs:simpleType><xs:restriction base=\"xs:integer\">\n  <xs:minInclusive value=\"1\"/></xs:restriction></xs:simpleType>\n</xs:element>","Un contrato que dice qué elementos, tipos y valores se aceptan.","A contract stating which elements, types and values are accepted.","Bien formado solo es sintaxis; válido significa que cumple el contrato.","Well-formed is only syntax; valid means it honors the contract.","Intercambio con bancos, gobiernos y sistemas estrictos.","Exchange with banks, governments and strict systems.","Confiar en que el otro sistema siempre manda bien los datos.","Trusting the other system to always send clean data.","Sintaxis = se puede leer; esquema = se puede creer.","Syntax = readable; schema = believable."],
["xml",3,"seguridad-xml","Seguridad: XXE y documentos enormes","Security: XXE and huge documents","// En el servidor: parser sin DTD ni entidades externas\n// límite de tamaño + tiempo antes de parsear","Apagar entidades externas y poner límites antes de leer XML ajeno.","Turning off external entities and setting limits before reading foreign XML.","Una entidad externa puede leer archivos del servidor; una anidada puede explotar la memoria.","An external entity can read server files; a nested one can blow up memory.","Subidas de usuario, feeds de terceros e integraciones.","User uploads, third-party feeds and integrations.","Parsear XML no confiable con la configuración por defecto.","Parsing untrusted XML with default settings.","XML ajeno = entrada hostil hasta demostrar lo contrario.","Foreign XML = hostile input until proven otherwise."],
["mjs",1,"esm-cjs","ESM contra CommonJS","ESM versus CommonJS","// archivo .mjs (ESM):\nimport { total } from './precios.mjs';\n// archivo .cjs (CommonJS), otro mundo:\nconst { total: totalCjs } = require('./precios.cjs');","Dos sistemas de módulos: el moderno del lenguaje y el histórico de Node.","Two module systems: the language's modern one and Node's historic one.","ESM se analiza antes de correr; CommonJS carga al ejecutar require.","ESM is analyzed before running; CommonJS loads when require runs.","Leer código viejo sin confundirlo con el tuyo.","Reading old code without confusing it with yours.","Usar require y __dirname dentro de un .mjs.","Using require and __dirname inside an .mjs.","import/export = ESM; require/module.exports = CJS.","import/export = ESM; require/module.exports = CJS."],
["mjs",1,"named","Export e import con nombre","Named export and import","export const IVA=.21;\nexport const total=n=>n*(1+IVA);\n// otro archivo:\nimport { total, IVA } from './precios.mjs';","Publicar varias piezas y pedirlas por su nombre exacto.","Publishing several pieces and asking by exact name.","Los nombres son el contrato: si no existe, Node falla al arrancar.","Names are the contract: if one is missing, Node fails at startup.","Utilidades, constantes y funciones de un mismo tema.","Utilities, constants and functions on one theme.","Pedir { Total } cuando se exportó total.","Asking for { Total } when total was exported.","Llaves = nombre exacto, mayúsculas incluidas.","Braces = exact name, capitals included."],
["mjs",1,"default","Export por defecto","Default export","export default function pintar(){ … }\nimport pintar from './pintar.mjs'; // sin llaves","La pieza principal del archivo, una sola por módulo.","The file's main piece, only one per module.","Quien importa elige el nombre, así que conviene solo cuando es obvio.","The importer chooses the name, so it fits only when obvious.","Un componente, una clase o una función protagonista.","One component, class or starring function.","Mezclar llaves y olvidar qué era default.","Mixing braces and forgetting what was default.","¿Una estrella clara? Default. ¿Varias? Nombres.","One clear star? Default. Several? Names."],
["mjs",1,"rutas","Rutas y extensiones","Paths and extensions","import { total } from './precios.mjs';\nimport datos from '../datos/cursos.json' with { type:'json' };","Rutas relativas completas, con extensión, desde el archivo que importa.","Complete relative paths, with extension, from the importing file.","Node ESM no adivina extensiones como hacía CommonJS.","Node ESM does not guess extensions like CommonJS did.","Proyectos con carpetas lib, datos y scripts.","Projects with lib, data and script folders.","'./precios' sin .mjs: error de módulo no encontrado.","'./precios' without .mjs: module not found.","./ aquí, ../ arriba, y la extensión siempre.","./ here, ../ up, extension always."],
["mjs",2,"package","package.json y type","package.json and type","{\n \"type\": \"module\",\n \"scripts\": { \"start\": \"node src/main.mjs\" }\n}","La ficha del proyecto: tipo de módulos, scripts y dependencias.","The project's record card: module type, scripts and dependencies.","Con type module, hasta los .js se leen como ESM.","With type module, even .js files read as ESM.","Todo proyecto Node que otro deba instalar y correr.","Every Node project someone else must install and run.","Cambiar type y romper scripts viejos con require.","Changing type and breaking old require scripts.",".mjs manda siempre; type decide los .js.",".mjs always wins; type decides .js files."],
["mjs",2,"npm","Paquetes de npm","npm packages","npm install zod\nimport { z } from 'zod'; // sin ./ : es paquete","Librerías de otros, instaladas en node_modules y anotadas en package.json.","Other people's libraries, installed in node_modules and noted in package.json.","El lockfile fija versiones exactas para que todos instalen lo mismo.","The lockfile pins exact versions so everyone installs the same thing.","Validación, fechas y clientes de servicios.","Validation, dates and service clients.","Instalar paquetes enormes para una función de tres líneas.","Installing huge packages for a three-line function.","Con ./ es tuyo; sin ./, paquete o Node.","With ./ it is yours; without, package or Node."],
["mjs",2,"builtins","Módulos de Node con node:","Node builtins with node:","import { readFile } from 'node:fs/promises';\nimport path from 'node:path';\nimport { randomUUID } from 'node:crypto';","La caja de herramientas que Node trae sin instalar nada.","The toolbox Node ships without installing anything.","El prefijo node: evita que un paquete se haga pasar por el original.","The node: prefix stops a package impersonating the original.","Archivos, rutas, cifrado, servidores y pruebas.","Files, paths, crypto, servers and tests.","Buscar en npm lo que Node ya regala.","Hunting npm for what Node already gives free.","Antes de instalar, pregunta si node: ya lo tiene.","Before installing, ask if node: already has it."],
["mjs",2,"fs-path-url","fs, path y url","fs, path and url","import { readFile, writeFile } from 'node:fs/promises';\nconst ruta=new URL('./datos.json', import.meta.url);\nconst texto=await readFile(ruta,'utf8');","Leer y escribir archivos con rutas que no dependen de dónde corres.","Reading and writing files with paths independent of where you run.","import.meta.url ancla la ruta al archivo, no a la terminal.","import.meta.url anchors the path to the file, not the terminal.","Generadores, respaldos, reportes y sitemaps.","Generators, backups, reports and sitemaps.","Rutas relativas que solo funcionan desde una carpeta.","Relative paths that only work from one folder.","Archivo vecino = new URL junto a import.meta.url.","Neighbor file = new URL beside import.meta.url."],
["mjs",3,"top-await","Top-level await","Top-level await","const texto=await readFile(ruta,'utf8');\nconsole.log(JSON.parse(texto).length);\n// sin envolver todo en una función async","Esperar promesas en la raíz del módulo, sin función envoltorio.","Awaiting promises at the module root, no wrapper function.","ESM puede pausar su propia carga hasta que el dato llegue.","ESM can pause its own loading until the data arrives.","Scripts que cargan configuración antes de trabajar.","Scripts loading configuration before working.","Await lento en un módulo que todos importan: todos esperan.","Slow await in a module everyone imports: everyone waits.","Ideal en scripts; con cuidado en librerías.","Great in scripts; careful in libraries."],
["mjs",3,"meta-env","import.meta y entorno","import.meta and environment","const puerto=process.env.PORT ?? 3000;\nif(!process.env.BREVO_API_KEY) throw new Error('Falta la llave');\nconsole.log(import.meta.url);","Datos del archivo y secretos que llegan desde fuera del código.","Facts about the file and secrets arriving from outside the code.","El entorno cambia por máquina sin tocar ni un commit.","Environment changes per machine without touching a commit.","Puertos, llaves de API y modos de producción.","Ports, API keys and production modes.","Escribir la llave real en el archivo «solo por ahora».","Writing the real key in the file “just for now”.","Secreto en process.env; en el código, solo su nombre.","Secret in process.env; in code, only its name."],
["mjs",3,"dinamico","Import dinámico","Dynamic import","const { pintar }=await import('./grafico.mjs');\n// se carga solo cuando el usuario lo pide","Cargar un módulo en el momento, con una promesa.","Loading a module on the spot, with a promise.","La ruta puede ser variable y el código pesado espera su turno.","The path can be a variable and heavy code waits its turn.","Paneles raros, idiomas y herramientas opcionales.","Rare panels, languages and optional tools.","Import dinámico para todo y perder errores tempranos.","Dynamic import for everything, losing early errors.","Estático por defecto; dinámico si pesa o varía.","Static by default; dynamic if heavy or variable."],
["mjs",3,"arquitectura-mjs","Ciclos, arquitectura y pruebas","Cycles, architecture and tests","// precios.mjs no importa carrito.mjs si carrito ya lo importa\nimport { test } from 'node:test';\nimport assert from 'node:assert/strict';\ntest('total',()=>assert.equal(total(100),121));","Flechas en una dirección y pruebas que vigilan cada pieza.","Arrows in one direction and tests watching each piece.","En un ciclo alguien recibe el módulo a medio cargar: undefined.","In a cycle someone gets the half-loaded module: undefined.","Proyectos que crecen sin volverse una bola de hilo.","Projects that grow without becoming a ball of yarn.","Arreglar el ciclo con más imports en vez de mover lo compartido.","Fixing the cycle with more imports instead of moving the shared part.","Lo compartido baja a un módulo que no importa a nadie.","Shared code drops into a module that imports nobody."],
["git",1,"repo","Repositorio, init y status","Repository, init and status","git init\ngit status   // qué cambió y qué está elegido","Una carpeta con memoria: Git guarda cada versión en .git.","A folder with memory: Git stores every version in .git.","No hay servidor central obligatorio; tu copia es el repo completo.","No central server is required; your copy is the whole repo.","Todo proyecto desde el primer día, aunque sea solo tuyo.","Every project from day one, even solo ones.","Trabajar semanas antes del primer commit.","Working for weeks before the first commit.","Ante la duda, git status: casi siempre dice el siguiente paso.","When in doubt, git status: it usually names the next step."],
["git",1,"commit","Add y commit","Add and commit","git add src/precios.mjs\ngit commit -m \"Calcula el total con impuestos\"","Elegir cambios y guardarlos como una foto con mensaje.","Choosing changes and saving them as a photo with a message.","El área de preparación deja separar dos arreglos en dos commits.","The staging area lets two fixes become two commits.","Historial que se lee como la historia del proyecto.","History that reads like the project's story.","Commit gigante llamado «cambios».","A giant commit named “changes”.","Un commit, un motivo; el mensaje dice por qué.","One commit, one reason; the message says why."],
["git",1,"log-diff","Log y diff","Log and diff","git log --oneline -10\ngit diff            // sin preparar\ngit diff --staged   // listo para commit","Ver la historia y comparar versiones línea por línea.","Seeing history and comparing versions line by line.","Git guarda fotos completas y calcula la diferencia al pedirla.","Git stores full photos and computes the difference on request.","Revisar antes de guardar y cazar cuándo entró un fallo.","Reviewing before saving and hunting when a bug entered.","Commit sin mirar el diff: secretos y ruido se cuelan así.","Committing without the diff: secrets and noise sneak in that way.","- es lo que sale; + es lo que entra.","- is what leaves; + is what enters."],
["git",1,"ramas","Ramas","Branches","git switch -c correo-bienvenida\ngit switch main\ngit branch","Líneas de trabajo paralelas que no tocan lo estable.","Parallel lines of work that leave the stable code alone.","Una rama es solo una etiqueta que avanza con cada commit.","A branch is just a label that moves with each commit.","Funciones nuevas, experimentos y arreglos urgentes.","New features, experiments and urgent fixes.","Trabajar todo en main y no poder publicar nada a medias.","Doing everything on main and never shipping half of it.","Rama corta, nombre claro, se borra al fusionar.","Short branch, clear name, deleted when merged."],
["git",2,"merge","Merge","Merge","git switch main\ngit merge correo-bienvenida","Unir dos historias en una, con sus commits intactos.","Joining two histories into one, commits intact.","Git compara el ancestro común y combina lo que no choca.","Git compares the common ancestor and combines what does not clash.","Llevar una función terminada a la línea principal.","Bringing a finished feature into the main line.","Ramas de meses que al final nadie se atreve a fusionar.","Months-old branches nobody dares to merge.","Fusiona seguido y pequeño: el dolor no se acumula.","Merge often and small: pain does not pile up."],
["git",2,"conflictos","Conflictos","Conflicts","<<<<<<< HEAD\nconst puerto=3000;\n=======\nconst puerto=8080;\n>>>>>>> rama","Dos personas tocaron las mismas líneas y Git pide tu decisión.","Two people touched the same lines and Git asks for your call.","Git marca el choque; tú dejas la versión correcta y haces commit.","Git marks the clash; you keep the right version and commit.","Trabajo en equipo real, sin perder el trabajo de nadie.","Real teamwork without losing anyone's work.","Borrar el bloque del otro sin leerlo.","Deleting the other block without reading it.","Conflicto no es error: es una pregunta con marcadores.","A conflict is not an error: it is a question with markers."],
["git",2,"remoto","Remoto: push y pull","Remote: push and pull","git remote add origin <url-del-repo>\ngit push -u origin main\ngit pull","Sincronizar tu historia con la copia de GitHub.","Syncing your history with the GitHub copy.","Push envía tus commits; pull trae y fusiona los de otros.","Push sends your commits; pull brings and merges others'.","Respaldo, otra computadora y colaboración.","Backup, another computer and collaboration.","Force push sobre trabajo ajeno para «arreglar» un rechazo.","Force pushing over others' work to “fix” a rejection.","Rechazo al empujar = primero pull, lee, después push.","Push rejected = pull first, read, then push."],
["git",2,"prs","Pull requests","Pull requests","git push -u origin correo-bienvenida\n// en GitHub: abrir PR, explicar, pedir revisión","Proponer una rama con explicación, revisión y pruebas visibles.","Proposing a branch with explanation, review and visible tests.","El PR convierte un diff en una conversación antes de fusionar.","A PR turns a diff into a conversation before merging.","Equipos, código abierto y tu yo del futuro revisando.","Teams, open source and your future self reviewing.","PR de 3.000 líneas sin descripción.","A 3,000-line PR with no description.","Pequeño, con el porqué arriba y cómo probarlo.","Small, with the why on top and how to test it."],
["git",3,"deshacer","Deshacer: restore y revert","Undoing: restore and revert","git restore src/app.mjs     // descarta lo no guardado\ngit revert <commit>         // commit nuevo que deshace","Volver atrás sin reescribir la historia compartida.","Going back without rewriting shared history.","Revert suma un commit inverso; nadie pierde su copia.","Revert adds an inverse commit; nobody loses their copy.","Errores en producción y archivos rotos al experimentar.","Production mistakes and files broken while experimenting.","reset --hard sobre commits ya publicados.","reset --hard over already published commits.","¿Ya se compartió? Revert. ¿Solo tuyo? Restore.","Already shared? Revert. Only yours? Restore."],
["git",3,"stash-rebase","Stash y rebase con cuidado","Stash and careful rebase","git stash push -m \"a medias\"\ngit stash pop\ngit rebase main   // solo ramas sin compartir","Guardar trabajo a medias y reordenar tu propia historia.","Shelving half-done work and reordering your own history.","Rebase reescribe commits con hashes nuevos: por eso solo los tuyos.","Rebase rewrites commits with new hashes: hence only yours.","Interrupciones urgentes y ramas limpias antes del PR.","Urgent interruptions and clean branches before the PR.","Rebase de una rama que otro ya descargó.","Rebasing a branch someone already pulled.","Historia compartida no se reescribe; la tuya, con calma.","Shared history is never rewritten; yours, calmly."],
["git",3,"actions-pages","GitHub Actions y Pages","GitHub Actions and Pages","# .github/workflows/pruebas.yml\non: [push]\njobs:\n  probar:\n    runs-on: ubuntu-latest\n    steps: [ { uses: actions/checkout@v4 }, { run: node --test } ]","Robots que prueban cada push y un sitio estático publicado del repo.","Robots testing every push and a static site published from the repo.","Cada push dispara el flujo; Pages sirve la rama o carpeta elegida.","Each push triggers the workflow; Pages serves the chosen branch or folder.","Pruebas automáticas, builds y tu página en vivo gratis.","Automatic tests, builds and your page live for free.","Publicar sin probar porque «en mi máquina funciona».","Publishing untested because “it works on my machine”.","Si lo haces en cada push, que lo haga Actions.","If you do it on every push, let Actions do it."],
["git",3,"secretos-git","Secretos, seguridad y .gitignore","Secrets, security and .gitignore","# .gitignore\nnode_modules/\n.env\n*.log\n# la llave real va en los secretos del repo, no en el código","Lo que nunca entra al repo y dónde viven las llaves de verdad.","What never enters the repo and where real keys live.","Git recuerda todo: borrar un secreto después no lo saca de la historia.","Git remembers everything: deleting a secret later does not remove it from history.","Llaves de Brevo y Supabase en Actions sin exponerlas.","Brevo and Supabase keys in Actions without exposing them.","Subir .env una vez y creer que borrarlo basta.","Pushing .env once and believing deletion is enough.","Secreto expuesto = rotado; .gitignore desde el primer commit.","Exposed secret = rotated; .gitignore from the first commit."],
["brevo",1,"tipos","Transaccional contra marketing","Transactional versus marketing","// transaccional: recibo, código, aviso de tu acción\n// marketing: campaña a una lista con permiso y baja","El correo que responde a una acción no sigue las reglas del que vende.","Mail answering an action does not follow the rules of mail that sells.","La confianza y la ley tratan distinto un recibo y una campaña.","Trust and law treat a receipt and a campaign differently.","Confirmaciones y Auth por un lado; novedades por otro.","Confirmations and Auth on one side; news on the other.","Meter publicidad en el correo de recuperar contraseña.","Slipping ads into the password recovery email.","¿Lo pidió su acción? Transaccional. ¿Lo decidiste tú? Permiso.","Did their action ask for it? Transactional. Did you decide? Permission."],
["brevo",1,"dominio","Remitente y dominio: SPF y DKIM","Sender and domain: SPF and DKIM","// En el DNS de tu dominio, los registros que Brevo te da:\n// SPF  = quién puede enviar por mí\n// DKIM = firma que prueba que no se tocó\n// DMARC = qué hacer si algo no cuadra","Probar que el correo sale de tu dominio y no de un impostor.","Proving mail comes from your domain, not an impostor.","Gmail y Outlook revisan estas firmas antes de creer el remitente.","Gmail and Outlook check these signatures before trusting the sender.","Salir de spam y que tu nombre se vea profesional.","Escaping spam and looking professional.","Enviar desde un dominio sin verificar y culpar al contenido.","Sending from an unverified domain and blaming the content.","SPF autoriza, DKIM firma, DMARC pone la regla.","SPF authorizes, DKIM signs, DMARC sets the rule."],
["brevo",1,"payload","El payload de la API","The API payload","const correo={\n sender:{ name:'CódigoVivo', email:process.env.MAIL_FROM },\n to:[{ email:usuario.email, name:usuario.nombre }],\n subject:'Tu recibo', htmlContent, textContent };\n// html y texto plano: siempre las dos versiones","Un objeto claro: quién envía, a quién, asunto y cuerpo en dos formatos.","One clear object: who sends, to whom, subject and body in two formats.","Algunos lectores y filtros premian el texto plano honesto.","Some readers and filters reward honest plain text.","Recibos, avisos y correos de bienvenida.","Receipts, notices and welcome emails.","Direcciones sin validar y asunto vacío o engañoso.","Unvalidated addresses and empty or deceptive subjects.","Remitente verificado + dos versiones + asunto verdadero.","Verified sender + two versions + truthful subject."],
["brevo",1,"servidor","Fetch desde el servidor","Fetch from the server","// solo servidor o función backend, jamás el navegador\nconst r=await fetch('https://api.brevo.com/v3/smtp/email',{\n method:'POST',\n headers:{ 'api-key':process.env.BREVO_API_KEY, 'content-type':'application/json' },\n body:JSON.stringify(correo) });","Tu backend llama a Brevo; el navegador solo pide la acción a tu backend.","Your backend calls Brevo; the browser only asks your backend for the action.","Todo lo que llega al navegador es público, llave incluida.","Everything reaching the browser is public, key included.","Funciones serverless, un servidor Node o Actions.","Serverless functions, a Node server or Actions.","Pegar la llave en React porque «es un proyecto pequeño».","Pasting the key into React because “it is a small project”.","Si el usuario puede ver el código, ahí no va la llave.","If users can see the code, the key does not go there."],
["brevo",2,"secretos-brevo","Secretos y entorno","Secrets and environment","if(!process.env.BREVO_API_KEY) throw new Error('Falta BREVO_API_KEY');\n// local: .env ignorado por Git\n// producción: secretos del servidor o de GitHub","La llave vive en el entorno; el código solo conoce su nombre.","The key lives in the environment; code only knows its name.","Así rotas la llave sin commit y cada entorno tiene la suya.","You can rotate the key without a commit and each environment has its own.","Desarrollo, pruebas y producción separados de verdad.","Truly separate development, testing and production.","Misma llave en todo y .env subido al repo público.","One key everywhere and .env pushed to the public repo.","Nombre en el código, valor en secretos, rotación si se ve.","Name in code, value in secrets, rotate if seen."],
["brevo",2,"plantillas","Plantillas y variables","Templates and variables","const correo={ to:[{ email:usuario.email }],\n templateId:Number(process.env.BREVO_TEMPLATE_WELCOME),\n params:{ nombre:usuario.nombre, curso:'XML' } };","Diseño guardado en Brevo y datos que tu servidor rellena.","Design stored in Brevo and data your server fills in.","Cambias el diseño sin desplegar y el código no carga HTML gigante.","You change design without deploying and code carries no giant HTML.","Bienvenidas, recibos y avisos con la misma cara.","Welcomes, receipts and notices with one face.","Variables sin valor que saludan «Hola {{nombre}}».","Empty variables greeting “Hi {{nombre}}”.","Plantilla para la forma; params solo para los datos.","Template for shape; params only for data."],
["brevo",2,"smtp-auth","SMTP para Supabase Auth","SMTP for Supabase Auth","// En Supabase Auth, SMTP propio:\n// host y usuario: los que muestra tu panel de Brevo\n// puerto: 587 (STARTTLS)\n// contraseña: la credencial SMTP, pegada solo en ese panel","Que los correos de registro y recuperación salgan de tu dominio.","Signup and recovery mail leaving from your own domain.","El SMTP compartido de prueba tiene límites y poca confianza.","Shared test SMTP has low limits and little trust.","Apps reales con registro, recuperación y enlaces mágicos.","Real apps with signup, recovery and magic links.","Usar la llave de API donde va la credencial SMTP, o puerto equivocado.","Using the API key where the SMTP credential goes, or the wrong port.","587 + STARTTLS + credencial SMTP solo en el panel.","587 + STARTTLS + SMTP credential only in the panel."],
["brevo",2,"errores","Errores, reintentos e idempotencia","Errors, retries and idempotency","const clave=`recibo-${pedido.id}`; // la misma en cada reintento\n// 4xx: corrige los datos, no reintentes\n// 5xx o red: espera creciente y reintenta pocas veces","Fallar sin mandar el mismo recibo cinco veces.","Failing without sending the same receipt five times.","La red puede perder la respuesta aunque Brevo sí envió.","The network can lose the answer even when Brevo did send.","Pagos, códigos y cualquier correo que no debe duplicarse.","Payments, codes and any mail that must not duplicate.","Reintentar al instante y sin límite ante un 400.","Retrying instantly and endlessly on a 400.","Datos malos no se reintentan; red mala, con pausa y misma clave.","Bad data is not retried; bad network, with pauses and the same key."],
["brevo",3,"webhooks","Webhooks y eventos","Webhooks and events","// tu servidor recibe el evento, verifica su secreto y responde rápido\n// delivered · opened · clicked · hard_bounce · spam · unsubscribed\nawait guardarEvento(evento); // y el trabajo pesado, después","Brevo avisa a tu servidor qué pasó con cada correo.","Brevo tells your server what happened to each email.","Enviar no es entregar: el evento es la verdad posterior.","Sending is not delivering: the event is the later truth.","Limpiar rebotes, medir y avisar si un código no llegó.","Cleaning bounces, measuring and flagging undelivered codes.","Confiar en cualquier POST sin verificar y procesar duplicados.","Trusting any POST unverified and processing duplicates.","Verifica, guarda, responde rápido, espera duplicados.","Verify, store, answer fast, expect duplicates."],
["brevo",3,"contactos","Listas, contactos y permiso","Lists, contacts and consent","// alta con doble confirmación: la persona pide y confirma\n// cada campaña: baja visible y respetada al instante","Contactos que dijeron sí, con prueba de cuándo y dónde.","Contacts who said yes, with proof of when and where.","El permiso protege a la persona y también tu reputación de envío.","Permission protects the person and your sending reputation.","Novedades, cursos y comunidades que quieren escucharte.","News, courses and communities that want to hear you.","Comprar listas o suscribir a quien solo se registró.","Buying lists or subscribing people who merely signed up.","Registro no es permiso de marketing.","Signup is not marketing permission."],
["brevo",3,"entrega","Entregabilidad","Deliverability","// dominio verificado + lista limpia + volumen gradual\n// rebotes duros fuera, quejas atendidas, asunto honesto","Que el correo legítimo llegue a la bandeja y no a spam.","Legitimate mail reaching the inbox, not spam.","Los filtros puntúan tu historia: firmas, quejas, rebotes y aperturas.","Filters score your history: signatures, complaints, bounces and opens.","Lanzamientos y apps que crecen sin quemar el dominio.","Launches and apps growing without burning the domain.","Mil correos el primer día desde un dominio recién nacido.","A thousand emails on day one from a newborn domain.","La reputación se gana lento y se pierde en una campaña.","Reputation is earned slowly and lost in one campaign."],
["brevo",3,"produccion-brevo","Checklist de producción","Production checklist","// □ dominio verificado (SPF/DKIM/DMARC)  □ llave solo en servidor\n// □ plantilla probada con datos reales   □ webhooks guardando eventos\n// □ reintentos con idempotencia          □ baja y rebotes respetados","La revisión completa antes de enviar a personas de verdad.","The full check before sending to real people.","Cada casilla evita una clase entera de desastre silencioso.","Each box prevents a whole class of silent disaster.","Lanzar Auth, recibos o tu primera campaña con calma.","Launching Auth, receipts or your first campaign calmly.","Probar solo el camino feliz con tu propio correo.","Testing only the happy path with your own inbox.","Si no lo probaste fallando, no lo probaste.","If you did not test it failing, you did not test it."]
];
const PLAN=[
{title:L("1 · La página que se entiende","1 · The page that makes sense"),focus:L("HTML semántico, formularios, accesibilidad y metadatos. Estudia en sesiones cortas: lee una lección, ciérrala y escribe la estructura de memoria antes de mirar.","Semantic HTML, forms, accessibility and metadata. Study in short sessions: read a lesson, close it and write the structure from memory before looking."),build:L("Una página personal completa sin CSS: si se entiende desnuda, la estructura está bien. Navega solo con teclado y corrige lo que se pierda.","A complete personal page with no CSS: if it makes sense bare, the structure is right. Navigate by keyboard only and fix whatever gets lost."),tracks:["html"]},
{title:L("2 · Diseño que se adapta","2 · Design that adapts"),focus:L("Caja, Flexbox, Grid, variables y responsive. Practica prediciendo el resultado antes de recargar: adivinar y comprobar enseña más que copiar.","Box, Flexbox, Grid, variables and responsive design. Practice by predicting the result before reloading: guessing and checking teaches more than copying."),build:L("Viste la página anterior con tema oscuro y móvil primero. Rehace un diseño que admires mirando solo el resultado, no su código.","Dress the previous page with a dark theme, mobile first. Recreate a design you admire by looking only at the result, not its code."),tracks:["css","html"]},
{title:L("3 · Lógica con datos","3 · Logic with data"),focus:L("Funciones, arrays, objetos, DOM, eventos y async. Cada día, un problema pequeño sin buscar la solución los primeros veinte minutos.","Functions, arrays, objects, DOM, events and async. One small problem a day, with no looking up the answer for the first twenty minutes."),build:L("Un buscador con filter y una lista que se guarda en el navegador. Explica cada función en voz alta: si no sale, aún no es tuya.","A search box with filter and a list saved in the browser. Explain each function out loud: if it will not come out, it is not yours yet."),tracks:["js"]},
{title:L("4 · Memoria y respaldo","4 · Memory and backup"),focus:L("Git desde ya: commits pequeños, ramas, remoto y .gitignore. El hábito importa más que la teoría: guarda cada avance que funcione.","Git from now on: small commits, branches, remote and .gitignore. The habit matters more than theory: save every step that works."),build:L("Sube tus tres proyectos a GitHub y publica uno con Pages. Rompe algo a propósito en una rama y vuelve atrás sin miedo.","Push your three projects to GitHub and publish one with Pages. Break something on purpose in a branch and come back without fear."),tracks:["git"]},
{title:L("5 · Datos con etiquetas","5 · Tagged data"),focus:L("XML bien formado, namespaces, sitemap, RSS, SVG y lectura con DOMParser. Compara cada regla con HTML: lo estricto se recuerda por contraste.","Well-formed XML, namespaces, sitemaps, RSS, SVG and reading with DOMParser. Compare each rule with HTML: strictness sticks through contrast."),build:L("El sitemap y los iconos SVG de tu sitio, más un lector que importa un feed y lo pinta con tu CSS.","Your site's sitemap and SVG icons, plus a reader that imports a feed and renders it with your CSS."),tracks:["xml","html","js"]},
{title:L("6 · Interfaz como datos","6 · Interface as data"),focus:L("JSX: expresiones, props, listas con key y condiciones. Reescribe pantallas que ya hiciste en HTML; lo conocido deja ver lo nuevo.","JSX: expressions, props, keyed lists and conditions. Rewrite screens you already built in HTML; the familiar reveals the new."),build:L("Tu catálogo o lista anterior como componentes con props y datos en un array, todavía sin estado.","Your earlier catalog or list as components with props and data in an array, still without state."),tracks:["jsx","js"]},
{title:L("7 · Apps con estado","7 · Apps with state"),focus:L("React: estado, efectos, formularios, carga y error. Dibuja en papel qué estado existe y quién lo posee antes de programar.","React: state, effects, forms, loading and error. Sketch on paper what state exists and who owns it before coding."),build:L("Una app completa con datos falsos pero honestos: carga, error, vacío y éxito. Pide a alguien que la use sin explicarle nada.","A complete app with fake but honest data: loading, error, empty and success. Ask someone to use it with no explanation."),tracks:["react","jsx","css"]},
{title:L("8 · JavaScript fuera del navegador","8 · JavaScript outside the browser"),focus:L("Módulos .mjs en Node: import y export, fs, entorno, paquetes y pruebas. Lee errores completos; Node suele decir el archivo y la causa.",".mjs modules in Node: import and export, fs, environment, packages and tests. Read whole errors; Node usually names the file and the cause."),build:L("Un script que genera tu sitemap desde tus páginas y una librería pequeña con pruebas que corren en Actions.","A script that generates your sitemap from your pages and a small library with tests running in Actions."),tracks:["mjs","xml","git"]},
{title:L("9 · Usuarios y datos reales","9 · Real users and data"),focus:L("Supabase: tablas, SQL, Auth y RLS antes que pantallas bonitas. Prueba cada política como dos usuarios distintos, no como dueño.","Supabase: tables, SQL, Auth and RLS before pretty screens. Test every policy as two different users, not as the owner."),build:L("Tu app de React con registro, datos privados por usuario y tiempo real donde de verdad ayude.","Your React app with signup, private data per user and realtime where it truly helps."),tracks:["supabase","react","mjs"]},
{title:L("10 · Correo y producción","10 · Email and production"),focus:L("Brevo con dominio verificado, llave solo en servidor o secretos, plantillas, SMTP de Auth y webhooks. Revisa el checklist en voz alta antes de lanzar.","Brevo with a verified domain, key only on the server or in secrets, templates, Auth SMTP and webhooks. Read the checklist out loud before launching."),build:L("Producción completa: Auth con tu dominio, correo de bienvenida desde el servidor, pruebas en Actions y una lista de qué vigilar cada semana.","Full production: Auth on your domain, welcome email from the server, tests in Actions and a list of what to watch each week."),tracks:["brevo","supabase","git","mjs"]}
];

const TRACKS=[
{id:"html",name:"HTML",mark:"</>",color:"#ff7a59",level:L("La estructura","The structure"),
 desc:L("El esqueleto de cada página: texto, enlaces, formularios, accesibilidad y SEO.","The skeleton of every page: text, links, forms, accessibility and SEO."),
 route:L("1) Documento y texto. 2) Enlaces, imágenes y listas. 3) Semántica y formularios. 4) Accesibilidad y SEO.","1) Document and text. 2) Links, images and lists. 3) Semantics and forms. 4) Accessibility and SEO."),
 patterns:[L("Casi todo es <etiqueta atributo=\"valor\">contenido</etiqueta>.","Almost everything is <tag attribute=\"value\">content</tag>."),L("Si describe el significado, es HTML; si describe la apariencia, es CSS.","If it describes meaning, it is HTML; if it describes appearance, it is CSS."),L("Un formulario siempre combina label + control + botón.","A form always combines label + control + button.")],
 signals:[L("Si ves href, piensa: destino de un enlace.","If you see href, think: link destination."),L("Si ves alt, piensa: texto que sustituye la imagen.","If you see alt, think: text that replaces the image."),L("Si ves div por todas partes, busca la etiqueta semántica.","If you see div everywhere, look for the semantic tag.")],
 projects:[L("Página personal semántica","Semantic personal page"),L("Formulario de contacto accesible","Accessible contact form"),L("Artículo con SEO completo","Article with complete SEO")],
 cheat:[["<!DOCTYPE html>","modo estándar","standards mode"],["<a href=\"/ruta\">","enlace","link"],["<img src alt>","imagen accesible","accessible image"],["<label for=\"id\">","etiqueta de campo","field label"],["<main> <nav> <article>","regiones con significado","meaningful regions"],["<meta name=\"viewport\">","móvil correcto","correct mobile scaling"]]},
{id:"css",name:"CSS",mark:"{ }",color:"#4da3ff",level:L("El diseño","The design"),
 desc:L("Color, espacio, Flexbox, Grid, responsive y movimiento con criterio profesional.","Color, spacing, Flexbox, Grid, responsive design and professional motion."),
 route:L("1) Selectores y caja. 2) Texto y unidades. 3) Flexbox y Grid. 4) Responsive, variables y movimiento.","1) Selectors and box. 2) Text and units. 3) Flexbox and Grid. 4) Responsive, variables and motion."),
 patterns:[L("selector { propiedad: valor; } es toda la gramática.","selector { property: value; } is the whole grammar."),L("Flexbox ordena una fila o columna; Grid ordena filas y columnas.","Flexbox arranges a row or column; Grid arranges rows and columns."),L("Primero flujo normal, después Flex/Grid, posición absoluta al final.","Normal flow first, then Flex/Grid, absolute positioning last.")],
 signals:[L("Si ves justify-content, piensa: eje principal.","If you see justify-content, think: main axis."),L("Si algo desborda, revisa box-sizing y anchos fijos.","If something overflows, check box-sizing and fixed widths."),L("Si repites un color, conviértelo en variable.","If you repeat a color, turn it into a variable.")],
 projects:[L("Tarjetas con Flexbox","Flexbox cards"),L("Dashboard con Grid","Grid dashboard"),L("Tema oscuro con variables","Dark theme with variables")],
 cheat:[["box-sizing:border-box","caja predecible","predictable box"],["display:flex; gap:1rem","fila con aire","row with breathing room"],["grid-template-columns:repeat(3,1fr)","3 columnas iguales","3 equal columns"],["@media (max-width:700px)","reglas móviles","mobile rules"],["var(--color)","valor reutilizable","reusable value"],[":focus-visible","foco accesible","accessible focus"]]},
{id:"js",name:"JavaScript",mark:"JS",color:"#ffd23f",level:L("La lógica","The logic"),
 desc:L("Datos, funciones, DOM, eventos, arrays y código asíncrono que hace vivir la página.","Data, functions, DOM, events, arrays and async code that brings pages to life."),
 route:L("1) Valores y funciones. 2) Arrays y objetos. 3) DOM y eventos. 4) Métodos, async y módulos.","1) Values and functions. 2) Arrays and objects. 3) DOM and events. 4) Methods, async and modules."),
 patterns:[L("Datos → función → resultado: casi todo programa es eso.","Data → function → result: almost every program is that."),L("map transforma, filter escoge, reduce resume, find encuentra.","map transforms, filter chooses, reduce summarizes, find finds."),L("Evento → leer estado → cambiar datos → pintar.","Event → read state → change data → render.")],
 signals:[L("Si ves ===, piensa: mismo valor y mismo tipo.","If you see ===, think: same value and same type."),L("Si ves await, la función debe ser async.","If you see await, the function must be async."),L("Si ves [ ], pregúntate qué método de array evita el bucle.","If you see [ ], ask which array method avoids the loop.")],
 projects:[L("Contador y lista de tareas","Counter and to-do list"),L("Buscador con filter","Search with filter"),L("App que lee una API","App that reads an API")],
 cheat:[["const x = …","valor que no se reasigna","value that is not reassigned"],["arr.map(x=>…)","nuevo array transformado","new transformed array"],["el.addEventListener","reaccionar a acciones","react to actions"],["async / await","esperar sin bloquear","wait without blocking"],["`Hola ${nombre}`","texto con datos","text with data"],["JSON.parse / stringify","texto ↔ datos","text ↔ data"]]},
{id:"jsx",name:"JSX",mark:"<X/>",color:"#b78cff",level:L("HTML dentro de JS","HTML inside JS"),
 desc:L("La sintaxis de React: expresiones, props, listas, condiciones y estilos sin miedo.","React syntax: expressions, props, lists, conditions and styles without fear."),
 route:L("1) Etiquetas y llaves { }. 2) Atributos y estilos. 3) Condiciones y listas. 4) Props y composición.","1) Tags and braces { }. 2) Attributes and styles. 3) Conditions and lists. 4) Props and composition."),
 patterns:[L("Texto normal fuera; JavaScript siempre entre { }.","Plain text outside; JavaScript always inside { }."),L("Una lista en JSX casi siempre es datos.map(…).","A list in JSX is almost always data.map(…)."),L("class→className, for→htmlFor, y cierra toda etiqueta.","class→className, for→htmlFor, and close every tag.")],
 signals:[L("Si ves { }, ahí dentro manda JavaScript.","If you see { }, JavaScript rules inside."),L("Si ves &&, piensa: muestra esto solo si es verdad.","If you see &&, think: show this only if true."),L("Si falta key, React no sabe qué fila es cuál.","If key is missing, React cannot tell rows apart.")],
 projects:[L("Tarjeta con props","Card with props"),L("Lista de productos","Product list"),L("Mensajes con condiciones","Conditional messages")],
 cheat:[["{nombre}","insertar un valor","insert a value"],["className=\"card\"","clase CSS","CSS class"],["{ok && <p/>}","mostrar si es verdad","show if true"],["items.map(i=><li key={i.id}/>)","lista estable","stable list"],["<>…</>","fragmento sin div","fragment without div"],["style={{color:'red'}}","objeto de estilo","style object"]]},
{id:"react",name:"React",mark:"⚛",color:"#53d8fb",level:L("Las apps","The apps"),
 desc:L("Componentes, estado, efectos, formularios, datos y arquitectura de aplicaciones reales.","Components, state, effects, forms, data and real application architecture."),
 route:L("1) Componentes y props. 2) Estado y eventos. 3) Efectos y datos. 4) Context, reducer y rendimiento.","1) Components and props. 2) State and events. 3) Effects and data. 4) Context, reducer and performance."),
 patterns:[L("La interfaz es una foto del estado: cambia el estado, cambia la foto.","UI is a photo of state: change state, change the photo."),L("Props bajan, eventos suben.","Props go down, events go up."),L("Nunca mutas estado: creas una copia nueva.","Never mutate state: create a new copy.")],
 signals:[L("Si un valor cambia y se ve, probablemente es estado.","If a value changes and is visible, it is probably state."),L("Si hablas con el exterior, piensa useEffect.","If you talk to the outside, think useEffect."),L("Si pasas props por 5 niveles, piensa Context.","If you pass props through 5 levels, think Context.")],
 projects:[L("Chat con estado","Stateful chat"),L("Tienda con carrito","Shop with cart"),L("Dashboard con datos","Dashboard with data")],
 cheat:[["useState(0)","memoria del componente","component memory"],["useEffect(fn,[x])","efecto cuando cambia x","effect when x changes"],["setItems([...items,n])","añadir sin mutar","add without mutating"],["value + onChange","campo controlado","controlled field"],["useContext(Tema)","datos compartidos","shared data"],["useReducer","estado con acciones","state with actions"]]},
{id:"supabase",name:"Supabase",mark:"DB",color:"#3ecf8e",level:L("Los datos","The data"),
 desc:L("Postgres, SQL, Auth, RLS, Storage y Realtime para apps con usuarios de verdad.","Postgres, SQL, Auth, RLS, Storage and Realtime for apps with real users."),
 route:L("1) Tablas y SQL. 2) Consultas desde JS. 3) Auth y RLS. 4) Storage, Realtime y producción.","1) Tables and SQL. 2) Queries from JS. 3) Auth and RLS. 4) Storage, Realtime and production."),
 patterns:[L("from(tabla).select(columnas).filtro().orden() se lee como una frase.","from(table).select(columns).filter().order() reads like a sentence."),L("La llave publicable identifica; RLS es quien protege.","The publishable key identifies; RLS is what protects."),L("Cada tabla: id, dueño, fechas y políticas.","Every table: id, owner, timestamps and policies.")],
 signals:[L("Si ves auth.uid(), piensa: el usuario que pide.","If you see auth.uid(), think: the requesting user."),L("Si una consulta devuelve vacío, sospecha de RLS.","If a query returns empty, suspect RLS."),L("Si ves service_role en el navegador, alto: es secreta.","If you see service_role in the browser, stop: it is secret.")],
 projects:[L("Perfiles con Auth","Profiles with Auth"),L("Chat en tiempo real","Realtime chat"),L("Publicaciones con RLS","Posts with RLS")],
 cheat:[["supabase.from('t').select('*')","leer filas","read rows"],[".eq('id', id)","igual a","equal to"],[".insert({…})","crear fila","create row"],["enable row level security","activar RLS","enable RLS"],["auth.uid() = user_id","solo el dueño","owner only"],[".order('created_at')","ordenar por fecha","sort by date"]]}
];
TRACKS.splice(5,0,...NEW_TRACKS.slice(0,2));TRACKS.push(...NEW_TRACKS.slice(2));
/* Concepto: [ruta,nivel,id,títuloES,títuloEN,código, quéES,quéEN, porquéES,porquéEN, usoES,usoEN, errorES,errorEN, rápidoES,rápidoEN] */
const CONCEPT_ROWS=[
["html",1,"documento","Estructura del documento","Document structure","<!DOCTYPE html>\n<html lang=\"es\">\n<head><meta charset=\"utf-8\"><title>Hola</title></head>\n<body><h1>Hola</h1></body>\n</html>","El armazón mínimo que todo navegador espera.","The minimum frame every browser expects.","DOCTYPE activa el modo estándar; head guarda datos invisibles y body lo visible.","DOCTYPE enables standards mode; head holds invisible data and body the visible part.","Es el punto de partida de cada página, app y correo HTML.","It starts every page, app and HTML email.","Olvidar lang o charset: lectores y acentos sufren.","Forgetting lang or charset hurts screen readers and accents.","Memoriza: papel (DOCTYPE), idioma, cabeza, cuerpo.","Remember: paper (DOCTYPE), language, head, body."],
["html",1,"texto","Encabezados y texto","Headings and text","<h1>Título</h1>\n<p>Un <strong>dato</strong> importante.</p>","h1–h6 ordenan ideas; p agrupa párrafos; strong marca importancia.","h1–h6 rank ideas; p groups paragraphs; strong marks importance.","El navegador y Google leen la jerarquía, no el tamaño visual.","Browsers and Google read hierarchy, not visual size.","Artículos, landing pages y documentación navegable.","Articles, landing pages and navigable docs.","Usar h1 solo porque se ve grande.","Using h1 only because it looks big.","Lee solo los encabezados: si cuentan la historia, está bien.","Read only headings: if they tell the story, it works."],
["html",1,"enlaces","Enlaces","Links","<a href=\"/cursos\">Cursos</a>\n<a href=\"https://ejemplo.com\" target=\"_blank\" rel=\"noopener\">Fuera</a>","a con href conecta páginas, secciones, correos y archivos.","a with href connects pages, sections, email and files.","La web funciona porque cada recurso tiene una dirección enlazable.","The web works because every resource has a linkable address.","Menús, botones de navegación y referencias.","Menus, navigation buttons and references.","Usar un div con clic en vez de un enlace real.","Using a clickable div instead of a real link.","href = «hacia dónde»; texto del enlace = «qué encontraré».","href = “where to”; link text = “what I will find”."],
["html",1,"imagenes","Imágenes","Images","<img src=\"equipo.webp\" alt=\"Equipo trabajando\" width=\"800\" height=\"450\">","img inserta una imagen; alt la describe cuando no se ve.","img inserts an image; alt describes it when unseen.","src dice qué cargar y las medidas reservan espacio antes de cargar.","src says what to load and dimensions reserve space before loading.","Fotos de producto, avatares y portadas sin saltos.","Product photos, avatars and jump-free covers.","alt=\"imagen\" no ayuda a nadie.","alt=\"image\" helps nobody.","Pregunta: ¿qué perdería quien no la ve? Eso es el alt.","Ask: what would someone miss? That is the alt."],
["html",1,"listas","Listas","Lists","<ul><li>HTML</li><li>CSS</li></ul>\n<ol><li>Primero</li><li>Después</li></ol>","ul para conjuntos, ol para pasos, dl para términos.","ul for sets, ol for steps, dl for terms.","El lector de pantalla anuncia cuántos elementos hay y su orden.","Screen readers announce item count and order.","Menús, pasos, ingredientes y resultados.","Menus, steps, ingredients and results.","Párrafos con guiones fingiendo ser lista.","Paragraphs with dashes pretending to be a list.","¿Importa el orden? ol. ¿No? ul.","Order matters? ol. Not? ul."],
["html",2,"semantica","HTML semántico","Semantic HTML","<header>…</header><nav>…</nav>\n<main><article>…</article></main><footer>…</footer>","Etiquetas que nombran el papel de cada región.","Tags that name each region's role.","Las máquinas no ven diseño: leen nombres y estructura.","Machines do not see design: they read names and structure.","SEO, accesibilidad y código que otro entiende.","SEO, accessibility and code others understand.","Todo en div con clases como .caja2.","Everything in divs named .box2.","Nombra la cosa, no su apariencia.","Name the thing, not its appearance."],
["html",2,"formularios","Formularios","Forms","<form>\n <label for=\"correo\">Correo</label>\n <input id=\"correo\" type=\"email\" required>\n <button>Entrar</button>\n</form>","La forma nativa de pedir datos al usuario.","The native way to ask users for data.","El navegador valida, enfoca y envía sin JavaScript extra.","The browser validates, focuses and submits without extra JavaScript.","Login, registro, pagos y búsquedas.","Login, signup, payments and search.","Placeholder en vez de label.","Placeholder instead of label.","label + input + button: el trío inseparable.","label + input + button: the inseparable trio."],
["html",2,"inputs","Tipos de input","Input types","<input type=\"date\">\n<input type=\"number\" min=\"1\" max=\"10\">\n<input type=\"checkbox\">","Cada type trae teclado, validación y control adecuados.","Each type brings the right keyboard, validation and control.","El navegador sabe qué dato esperas y ayuda a escribirlo.","The browser knows the expected data and helps enter it.","Fechas de reserva, cantidades y opciones.","Booking dates, quantities and options.","type=\"text\" para todo.","type=\"text\" for everything.","Nombra el dato real: correo=email, día=date.","Name the real data: email=email, day=date."],
["html",2,"tablas","Tablas de datos","Data tables","<table><thead><tr><th>Curso</th><th>Nivel</th></tr></thead>\n<tbody><tr><td>HTML</td><td>1</td></tr></tbody></table>","Filas y columnas con encabezados que explican cada celda.","Rows and columns with headers explaining each cell.","th conecta cada dato con su significado para lectores de pantalla.","th connects each value to its meaning for screen readers.","Precios, notas, horarios y reportes.","Prices, grades, schedules and reports.","Usar tablas para maquetar la página.","Using tables for page layout.","Si cabe en una hoja de cálculo, es tabla.","If it fits a spreadsheet, it is a table."],
["html",3,"multimedia","Video, audio e iframe","Video, audio and iframe","<video controls src=\"clase.mp4\"></video>\n<iframe title=\"Mapa\" src=\"…\" loading=\"lazy\"></iframe>","Medios nativos y páginas incrustadas con título.","Native media and titled embedded pages.","controls da reproductor accesible; lazy retrasa cargas pesadas.","controls gives an accessible player; lazy delays heavy loads.","Clases, mapas, pagos y vistas previas.","Lessons, maps, payments and previews.","Autoplay con sonido e iframes sin title.","Autoplay with sound and untitled iframes.","Medio pesado = controls + lazy + título.","Heavy media = controls + lazy + title."],
["html",3,"accesibilidad","Accesibilidad y ARIA","Accessibility and ARIA","<button aria-expanded=\"false\">Menú</button>\n<p role=\"status\">Guardado</p>","Que teclado y lector de pantalla entiendan la interfaz.","Making interfaces understandable to keyboard and screen reader.","El HTML nativo ya trae roles; ARIA solo rellena huecos.","Native HTML already has roles; ARIA only fills gaps.","Menús, diálogos, avisos y apps para todos.","Menus, dialogs, notices and apps for everyone.","ARIA mal puesto es peor que nada.","Wrong ARIA is worse than none.","Primero la etiqueta correcta; ARIA después.","Right tag first; ARIA later."],
["html",3,"seo","Metadatos y SEO","Metadata and SEO","<title>Aprende HTML</title>\n<meta name=\"description\" content=\"…\">\n<link rel=\"canonical\" href=\"…\">","El resumen que leen buscadores y redes sociales.","The summary search engines and social networks read.","Google necesita título, descripción y una URL oficial.","Google needs a title, description and one official URL.","Aparecer en búsquedas y compartir bonito.","Ranking in search and sharing beautifully.","Mismo título en todas las páginas.","Same title on every page.","Cada página responde una pregunta distinta.","Each page answers a different question."],
["css",1,"selectores","Selectores","Selectors","p { }  .tarjeta { }  #menu { }\nnav a:hover { color: gold; }","Patrones que escogen qué elementos reciben estilo.","Patterns that choose which elements get styled.","CSS separa el «a quién» del «cómo se ve».","CSS separates “who” from “how it looks”.","Temas, componentes y estados interactivos.","Themes, components and interactive states.","Selectores gigantes atados al HTML.","Huge selectors tied to the HTML.",". = clase reutilizable, # = uno solo.",". = reusable class, # = only one."],
["css",1,"cascada","Cascada y especificidad","Cascade and specificity",".btn{color:blue}\n#enviar{color:green} /* gana el id */","Las reglas que deciden qué estilo gana en un conflicto.","Rules deciding which style wins a conflict.","Varias hojas conviven: origen, especificidad y orden desempatan.","Many sheets coexist: origin, specificity and order break ties.","Sistemas de diseño y correcciones sin !important.","Design systems and fixes without !important.","Usar !important como martillo.","Using !important as a hammer.","id > clase > etiqueta; empate = el último.","id > class > tag; tie = last one."],
["css",1,"caja","Modelo de caja","Box model","*{box-sizing:border-box}\n.card{width:300px;padding:20px;border:1px solid}","Contenido + padding + borde + margen en cada elemento.","Content + padding + border + margin on every element.","border-box hace que width incluya padding y borde.","border-box makes width include padding and border.","Tarjetas que no desbordan y espacios predecibles.","Cards that do not overflow and predictable spacing.","Sumar mal y romper la fila.","Bad math breaking the row.","Padding = aire dentro; margin = aire fuera.","Padding = air inside; margin = air outside."],
["css",1,"unidades","Colores y unidades","Colors and units","color:#e8f0ff; font-size:1rem;\nwidth:min(90%,70rem); height:100dvh;","Medidas absolutas, relativas y colores con intención.","Absolute and relative measures and intentional colors.","rem respeta el tamaño del usuario; % y fr se adaptan.","rem respects user font size; % and fr adapt.","Diseño responsive y accesible de verdad.","Truly responsive, accessible design.","Píxeles fijos para todo el texto.","Fixed pixels for all text.","Texto en rem, aire en rem, bordes en px.","Text in rem, spacing in rem, borders in px."],
["css",1,"tipografia","Tipografía","Typography","body{font:400 1rem/1.6 system-ui}\nh1{letter-spacing:-.02em;text-wrap:balance}","Tamaño, peso, interlínea y medida que se lee sin esfuerzo.","Size, weight, line height and measure read effortlessly.","La legibilidad nace del contraste y del aire entre líneas.","Readability comes from contrast and air between lines.","Blogs, dashboards y páginas de venta.","Blogs, dashboards and sales pages.","Líneas de 140 caracteres.","140-character lines.","1rem/1.6 y máximo ~70 caracteres por línea.","1rem/1.6 and about 70 characters per line."],
["css",2,"flexbox","Flexbox","Flexbox",".fila{display:flex;gap:1rem;\n justify-content:space-between;align-items:center}","Ordena elementos en una fila o columna flexible.","Arranges items in a flexible row or column.","El contenedor reparte espacio; los hijos negocian tamaño.","The container distributes space; children negotiate size.","Barras, botones, tarjetas y centrado perfecto.","Bars, buttons, cards and perfect centering.","Márgenes a mano en vez de gap.","Hand-made margins instead of gap.","justify = eje principal, align = el otro.","justify = main axis, align = the other."],
["css",2,"grid","Grid","Grid",".rejilla{display:grid;gap:1rem;\n grid-template-columns:repeat(auto-fit,minmax(240px,1fr))}","Filas y columnas declaradas por el contenedor.","Rows and columns declared by the container.","fr reparte el espacio sobrante en fracciones justas.","fr shares leftover space in fair fractions.","Dashboards, galerías y catálogos responsive.","Dashboards, galleries and responsive catalogs.","Grid para una simple fila de botones.","Grid for a simple button row.","auto-fit + minmax = responsive sin media queries.","auto-fit + minmax = responsive without media queries."],
["css",2,"posicion","Posición y capas","Position and layers",".padre{position:relative}\n.sello{position:absolute;top:8px;right:8px}","Sacar algo del flujo y anclarlo a una referencia.","Taking something out of flow and anchoring it.","absolute busca el ancestro posicionado más cercano.","absolute seeks the nearest positioned ancestor.","Sellos, menús, modales y cabeceras fijas.","Badges, menus, modals and sticky headers.","z-index sin posición no hace nada.","z-index without position does nothing.","absolute siempre pregunta: ¿relativo a quién?","absolute always asks: relative to whom?"],
["css",2,"responsive","Diseño responsive","Responsive design","@media (max-width:700px){\n .rejilla{grid-template-columns:1fr}\n}","Una página que se adapta a cada pantalla.","One page adapting to every screen.","Las media queries cambian reglas según el espacio real.","Media queries change rules by real space.","La mayoría de visitas llegan del móvil.","Most visits come from phones.","Diseñar solo en monitor grande.","Designing only on a big monitor.","Móvil primero: añade columnas al crecer.","Mobile first: add columns as it grows."],
["css",3,"variables","Variables y temas","Variables and themes",":root{--fondo:#0b1020;--texto:#eef}\nbody{background:var(--fondo);color:var(--texto)}","Valores con nombre que cambian en un solo sitio.","Named values changed in one place.","La variable se hereda y puede redefinirse por tema.","Variables inherit and can be redefined per theme.","Modo oscuro, marcas y sistemas de diseño.","Dark mode, brands and design systems.","Repetir el mismo hex 80 veces.","Repeating one hex 80 times.","Si lo escribes tres veces, es variable.","Written three times? It is a variable."],
["css",3,"movimiento","Transiciones y animación","Transitions and animation",".btn{transition:transform .18s}\n.btn:hover{transform:translateY(-2px)}\n@media (prefers-reduced-motion:reduce){*{transition:none}}","Movimiento breve que explica un cambio de estado.","Brief motion explaining a state change.","transform y opacity se animan sin recalcular diseño.","transform and opacity animate without layout recalculation.","Botones vivos y paneles que se sienten pro.","Lively buttons and pro-feeling panels.","Animar width y marear al usuario.","Animating width and dizzying users.","150–250 ms, transform/opacity, respeta reduced-motion.","150–250 ms, transform/opacity, respect reduced-motion."],
["css",3,"pseudo","Pseudo-clases y elementos","Pseudo-classes and elements","a:focus-visible{outline:2px solid}\nli:nth-child(odd){background:#111}\n.card::before{content:\"\"}","Estados y partes virtuales sin tocar el HTML.","States and virtual parts without touching HTML.","El navegador conoce hover, foco y posición entre hermanos.","The browser knows hover, focus and sibling position.","Foco visible, cebras y decoración limpia.","Visible focus, zebra rows and clean decoration.","Quitar el outline sin sustituto.","Removing outline with no replacement.",": = estado, :: = pieza inventada.",": = state, :: = invented piece."],
["js",1,"variables","Variables y tipos","Variables and types","const nombre='Luis'; let puntos=0;\nconst activo=true; const nada=null;","Nombres para valores: texto, número, booleano, null.","Names for values: text, number, boolean, null.","const impide reasignar y hace el flujo predecible.","const prevents reassignment and keeps flow predictable.","Usuarios, precios, estados y configuración.","Users, prices, states and settings.","let para todo y nombres como x2.","let everywhere and names like x2.","const por defecto; let solo si cambia.","const by default; let only if it changes."],
["js",1,"operadores","Operadores y comparación","Operators and comparison","total >= 50 && activo\nedad === 18   // valor y tipo","Cálculos, comparaciones y lógica verdadero/falso.","Math, comparisons and true/false logic.","=== no convierte tipos a escondidas como ==.","=== does not secretly convert types like ==.","Precios, permisos y reglas de negocio.","Prices, permissions and business rules.","= asigna; === compara.","= assigns; === compares.","&& exige todos; || se conforma con uno.","&& needs all; || settles for one."],
["js",1,"strings","Strings y plantillas","Strings and templates","const saludo=`Hola ${nombre}`;\nnombre.trim().toLowerCase();","Texto con métodos y huecos para datos.","Text with methods and slots for data.","Los strings son inmutables: cada método devuelve uno nuevo.","Strings are immutable: each method returns a new one.","Mensajes, buscadores y limpieza de formularios.","Messages, search and form cleanup.","Olvidar guardar el resultado de trim().","Forgetting to save trim()'s result.","Backticks cuando haya datos dentro.","Backticks when data goes inside."],
["js",1,"control","Condiciones y bucles","Conditions and loops","if(puntos>=10) nivel='pro';\nfor(const x of lista) console.log(x);","Decidir caminos y repetir sin copiar código.","Choosing paths and repeating without copying code.","El programa evalúa una condición en cada vuelta.","The program checks a condition each round.","Niveles, validación y listas largas.","Levels, validation and long lists.","Bucles sin final que congelan la página.","Endless loops freezing the page.","for…of para valores; while para «hasta que».","for…of for values; while for “until”."],
["js",1,"funciones","Funciones","Functions","const precio=(n,iva=.21)=>n*(1+iva);\nprecio(100); // 121","Una receta con entradas y un resultado.","A recipe with inputs and a result.","Encapsular evita repetir y permite probar piezas.","Encapsulation avoids repetition and enables testing.","Cálculos, formato y cada acción de la app.","Math, formatting and every app action.","Funciones gigantes que hacen diez cosas.","Giant functions doing ten things.","Verbo + cosa: calcularTotal, pintarLista.","Verb + thing: calculateTotal, renderList."],
["js",2,"arrays","Arrays","Arrays","const notas=[8,10,7];\nnotas[0]; notas.length; [...notas,9];","Listas ordenadas que empiezan en el índice 0.","Ordered lists starting at index 0.","El índice es la distancia desde el principio.","The index is distance from the start.","Productos, mensajes, cursos y resultados.","Products, messages, courses and results.","Pedir notas[3] en una lista de 3.","Asking notas[3] in a list of 3.","Último = length − 1, siempre.","Last = length − 1, always."],
["js",2,"objetos","Objetos y destructuring","Objects and destructuring","const user={nombre:'Ana',puntos:9};\nconst {nombre,puntos}=user;","Datos con etiquetas, como una ficha.","Labeled data, like a record card.","Las claves dan significado; el orden no importa.","Keys give meaning; order does not matter.","Usuarios, productos y respuestas de API.","Users, products and API responses.","Confundir user.nombre con user['nombre'] válido pero distinto uso.","Mixing dot and bracket access without knowing why.","Punto si sabes la clave; corchetes si es variable.","Dot if you know the key; brackets if variable."],
["js",2,"dom","El DOM","The DOM","const el=document.querySelector('#total');\nel.textContent='121 €';","El árbol vivo de la página que JS puede tocar.","The page's live tree JS can touch.","El navegador convierte HTML en objetos modificables.","The browser turns HTML into editable objects.","Actualizar precios, listas y avisos sin recargar.","Updating prices, lists and notices without reload.","innerHTML con texto del usuario (XSS).","innerHTML with user text (XSS).","querySelector busca; textContent escribe seguro.","querySelector finds; textContent writes safely."],
["js",2,"eventos","Eventos","Events","boton.addEventListener('click',e=>{\n puntos++; pintar();\n});","Reacciones a clics, teclas y formularios.","Reactions to clicks, keys and forms.","El navegador avisa; tu función decide qué hacer.","The browser notifies; your function decides.","Botones, buscadores en vivo y juegos.","Buttons, live search and games.","Llamar pintar() en vez de pasar pintar.","Calling pintar() instead of passing pintar.","Evento → datos → pintar, en ese orden.","Event → data → render, in that order."],
["js",3,"metodos","map, filter, reduce, find","map, filter, reduce, find","items.filter(i=>i.ok).map(i=>i.nombre)\nprecios.reduce((s,p)=>s+p,0);","Transformar listas declarando la intención.","Transforming lists by stating intent.","Cada método recorre y devuelve algo nuevo sin mutar.","Each method walks and returns something new.","Catálogos, totales y búsquedas reales.","Catalogs, totals and real search.","map cuando solo querías un efecto.","map when you only wanted a side effect.","map cambia, filter escoge, reduce resume.","map changes, filter chooses, reduce summarizes."],
["js",3,"async","Async, fetch y errores","Async, fetch and errors","async function cargar(){\n try{ const r=await fetch(url); return await r.json(); }\n catch(e){ mostrarError(); }\n}","Esperar red y archivos sin congelar la página.","Waiting for network without freezing the page.","Las promesas representan un valor que llegará.","Promises represent a value that will arrive.","APIs, Supabase, clima, pagos y chats.","APIs, Supabase, weather, payments and chats.","Olvidar await y leer una promesa como dato.","Forgetting await and reading a promise as data.","await = pausa aquí, la página sigue viva.","await = pause here, page stays alive."],
["js",3,"modulos","Módulos y organización","Modules and organization","export const total=…;\nimport { total } from './precios.js';","Archivos con fronteras claras y exportaciones.","Files with clear borders and exports.","Cada módulo esconde lo suyo y publica lo justo.","Each module hides its own and publishes just enough.","Apps grandes que varios pueden mantener.","Large apps teams can maintain.","Un archivo de 4.000 líneas.","One 4,000-line file.","Un archivo, una responsabilidad, un nombre claro.","One file, one job, one clear name."],
["jsx",1,"que-es","Qué es JSX","What JSX is","const titulo=<h1>Hola</h1>;\n// se compila a llamadas de JavaScript","Sintaxis tipo HTML que vive dentro de JavaScript.","HTML-like syntax living inside JavaScript.","Un compilador la convierte en objetos que React entiende.","A compiler turns it into objects React understands.","Toda interfaz React moderna.","Every modern React interface.","Creer que es HTML y pegar class o comentarios HTML.","Thinking it is HTML and pasting class or HTML comments.","Parece HTML, obedece a JavaScript.","Looks like HTML, obeys JavaScript."],
["jsx",1,"expresiones","Expresiones con { }","Expressions with { }","<p>{nombre} tiene {puntos*2} puntos</p>","Las llaves insertan cualquier expresión JS.","Braces insert any JS expression.","React evalúa la expresión y pinta su valor.","React evaluates the expression and renders its value.","Nombres, totales, fechas y estados.","Names, totals, dates and states.","Meter un if completo dentro de { }.","Putting a full if inside { }.","Si devuelve un valor, cabe en { }.","If it returns a value, it fits in { }."],
["jsx",1,"atributos","Atributos JSX","JSX attributes","<label htmlFor=\"c\">Correo</label>\n<input id=\"c\" className=\"campo\" />","Atributos en camelCase y etiquetas siempre cerradas.","camelCase attributes and always-closed tags.","class y for son palabras de JavaScript.","class and for are JavaScript words.","Formularios e imágenes en React.","Forms and images in React.","Dejar <br> o <img> sin cerrar.","Leaving <br> or <img> unclosed.","className, htmlFor, y /> al final.","className, htmlFor, and /> at the end."],
["jsx",1,"estilos","Estilos en objeto","Style objects","<div style={{backgroundColor:'#123',padding:16}} />","Estilo inline como objeto camelCase.","Inline style as a camelCase object.","La primera llave abre JS; la segunda, el objeto.","First brace opens JS; second, the object.","Valores dinámicos como barras de progreso.","Dynamic values like progress bars.","style=\"color:red\" como en HTML.","style=\"color:red\" like HTML.","Doble llave = JS + objeto.","Double braces = JS + object."],
["jsx",2,"condicional","Render condicional","Conditional rendering","{usuario ? <Perfil/> : <Entrar/>}\n{error && <p>{error}</p>}","Mostrar piezas según el estado.","Showing pieces based on state.","El ternario elige; && muestra o no muestra.","Ternary chooses; && shows or hides.","Sesiones, errores, cargas y permisos.","Sessions, errors, loading and permissions.","{cantidad && …} pinta un 0 suelto.","{count && …} renders a stray 0.","¿Dos caminos? Ternario. ¿Uno? &&.","Two paths? Ternary. One? &&."],
["jsx",2,"listas","Listas y keys","Lists and keys","{cursos.map(c=><li key={c.id}>{c.nombre}</li>)}","Convertir datos en elementos con identidad.","Turning data into elements with identity.","key deja a React seguir cada fila al cambiar.","key lets React track each row as it changes.","Chats, catálogos, notas y menús.","Chats, catalogs, grades and menus.","Usar el índice en listas que se reordenan.","Using index in reordering lists.","key = id real del dato, no su posición.","key = the data's real id, not its position."],
["jsx",2,"fragmentos","Fragmentos y raíz única","Fragments and single root","return <><h2>Título</h2><p>Texto</p></>;","Agrupar sin añadir un div al DOM.","Grouping without adding a div to the DOM.","Una función devuelve un valor; el fragmento lo envuelve.","A function returns one value; fragment wraps it.","Tablas, listas y diseño limpio.","Tables, lists and clean layout.","Divs envolventes que rompen Grid.","Wrapper divs breaking Grid.","<> cuando el envoltorio no significa nada.","<> when the wrapper means nothing."],
["jsx",2,"props-jsx","Pasar props","Passing props","<Tarjeta titulo=\"HTML\" nivel={1} activa />","Datos que entran a un componente como atributos.","Data entering a component as attributes.","Texto entre comillas; todo lo demás entre llaves.","Text in quotes; everything else in braces.","Tarjetas, botones y perfiles reutilizables.","Reusable cards, buttons and profiles.","nivel=\"1\" cuando esperas número.","nivel=\"1\" when you expect a number.","Comillas = texto; llaves = JavaScript.","Quotes = text; braces = JavaScript."],
["jsx",2,"children","Children y composición","Children and composition","function Panel({children}){return <section>{children}</section>}\n<Panel><p>Hola</p></Panel>","Lo que escribes dentro llega como children.","What you write inside arrives as children.","El componente pone el marco; tú, el contenido.","The component provides frame; you, content.","Modales, paneles, layouts y tarjetas.","Modals, panels, layouts and cards.","Props infinitas en vez de componer.","Endless props instead of composing.","Marco reutilizable + contenido libre.","Reusable frame + free content."],
["jsx",3,"eventos-jsx","Eventos en JSX","Events in JSX","<button onClick={()=>guardar(id)}>Guardar</button>","Manejadores camelCase que reciben funciones.","camelCase handlers receiving functions.","React llama tu función cuando ocurre el evento.","React calls your function when the event happens.","Botones, formularios y teclados.","Buttons, forms and keyboards.","onClick={guardar()} se ejecuta al pintar.","onClick={guardar()} runs while rendering.","Sin paréntesis, o flecha si hay argumentos.","No parentheses, or arrow if arguments."],
["jsx",3,"comentarios","Comentarios y texto seguro","Comments and safe text","{/* nota interna */}\n<p>{textoDelUsuario}</p>","Comentarios JS y texto escapado por React.","JS comments and React-escaped text.","React trata {texto} como texto, no como HTML.","React treats {text} as text, not HTML.","Chats y comentarios sin XSS por defecto.","Chats and comments XSS-safe by default.","dangerouslySetInnerHTML sin limpiar.","dangerouslySetInnerHTML without sanitizing.","El nombre dangerously es la advertencia.","The name dangerously is the warning."],
["jsx",3,"componentes-jsx","Componentes con mayúscula","Capitalized components","function Tarjeta(){…}\n<Tarjeta/>  {/* <tarjeta/> sería etiqueta HTML */}","La mayúscula distingue tu componente del HTML.","Capital letters distinguish components from HTML.","El compilador decide por la primera letra.","The compiler decides by the first letter.","Sistemas de componentes grandes.","Large component systems.","componente en minúscula que no pinta.","Lowercase component that never renders.","Mayúscula = mío; minúscula = del navegador.","Capital = mine; lowercase = browser's."],
["react",1,"componentes","Componentes","Components","function Saludo(){ return <h2>Hola</h2>; }","Funciones que devuelven una pieza de interfaz.","Functions returning a piece of interface.","React compone piezas pequeñas en pantallas grandes.","React composes small pieces into large screens.","Botones, chats, dashboards y tiendas.","Buttons, chats, dashboards and shops.","Un componente Dios de 900 líneas.","A 900-line God component.","Si tiene nombre propio, es componente.","If it has its own name, it is a component."],
["react",1,"props","Props","Props","function Precio({valor}){return <b>{valor} €</b>}\n<Precio valor={19} />","Entradas de solo lectura de un componente.","A component's read-only inputs.","El padre manda datos; el hijo los presenta.","Parent sends data; child presents it.","Reutilizar tarjetas con datos distintos.","Reusing cards with different data.","Intentar cambiar una prop.","Trying to change a prop.","Props bajan; nunca se editan abajo.","Props go down; never edited below."],
["react",1,"estado","useState","useState","const [n,setN]=useState(0);\n<button onClick={()=>setN(n+1)}>{n}</button>","Memoria que al cambiar repinta el componente.","Memory that re-renders when changed.","React guarda el valor entre pintadas y agenda la siguiente.","React keeps the value between renders and schedules the next.","Contadores, formularios, chats y carritos.","Counters, forms, chats and carts.","Cambiar n++ sin setN.","Changing n++ without setN.","Valor + su control remoto: [n, setN].","Value + its remote: [n, setN]."],
["react",1,"eventos-r","Eventos y actualizaciones","Events and updates","setN(n=>n+1); // seguro si hay varias seguidas","Actualizar desde el valor anterior real.","Updating from the real previous value.","El estado en pantalla puede ir detrás de la cola.","Rendered state may lag behind the queue.","Clics rápidos, temporizadores y juegos.","Fast clicks, timers and games.","Tres setN(n+1) que suman uno.","Three setN(n+1) adding only one.","Si depende de antes, usa función.","If it depends on before, use a function."],
["react",2,"listas-estado","Estado con arrays y objetos","Array and object state","setItems(xs=>[...xs,nuevo]);\nsetUser(u=>({...u,nombre:'Ana'}));","Copias nuevas en vez de mutar lo guardado.","New copies instead of mutating stored data.","React compara referencias para saber si cambió.","React compares references to detect change.","Listas de tareas, chats y perfiles.","To-dos, chats and profiles.","items.push(x) y esperar repintado.","items.push(x) and expecting re-render.","Spread = fotocopia con tu cambio.","Spread = photocopy with your change."],
["react",2,"formularios-r","Formularios controlados","Controlled forms","<input value={texto} onChange={e=>setTexto(e.target.value)} />","El estado es la única fuente del campo.","State is the field's single source.","Cada tecla actualiza estado y React repinta el valor.","Each key updates state and React re-renders value.","Login, buscadores y editores.","Login, search and editors.","value sin onChange: campo congelado.","value without onChange: frozen field.","value y onChange siempre en pareja.","value and onChange always together."],
["react",2,"efectos","useEffect","useEffect","useEffect(()=>{ cargar(id); },[id]);","Sincronizar con el exterior: red, título, suscripciones.","Syncing with outside: network, title, subscriptions.","Se ejecuta tras pintar y cuando cambian dependencias.","Runs after render and when dependencies change.","Cargar datos y escuchar Realtime.","Loading data and listening to Realtime.","Efectos para calcular lo que ya sabes.","Effects to compute what you already know.","¿Exterior? Efecto. ¿Cálculo? Directo.","Outside? Effect. Calculation? Direct."],
["react",2,"datos","Datos, carga y error","Data, loading and error","if(cargando) return <p>Cargando…</p>;\nif(error) return <p>{error}</p>;","Tres estados honestos para cada petición.","Three honest states for every request.","La red tarda y falla; la interfaz debe decirlo.","Networks lag and fail; UI must say so.","Toda app con API o Supabase.","Every API or Supabase app.","Pantalla blanca mientras carga.","Blank screen while loading.","Cargando, error, datos: el trío de la red.","Loading, error, data: the network trio."],
["react",3,"context","Context","Context","const Tema=createContext('oscuro');\nconst tema=useContext(Tema);","Datos compartidos sin pasar props por cada piso.","Shared data without passing props each floor.","El proveedor publica; los descendientes leen.","Provider publishes; descendants read.","Tema, idioma y sesión.","Theme, language and session.","Context para cada variable pequeña.","Context for every small variable.","Global de verdad: tema, idioma, usuario.","Truly global: theme, language, user."],
["react",3,"reducer","useReducer","useReducer","dispatch({type:'sumar',id});\nfunction reducer(estado,accion){ switch(accion.type){…} }","Estado complejo cambiado por acciones con nombre.","Complex state changed by named actions.","Toda transición vive en una función pura probable.","Every transition lives in one testable pure function.","Carritos, juegos y formularios grandes.","Carts, games and large forms.","Reducer que muta el estado.","Reducer mutating state.","Muchas acciones relacionadas = reducer.","Many related actions = reducer."],
["react",3,"rendimiento","Rendimiento y memo","Performance and memo","const total=useMemo(()=>sumar(items),[items]);","Evitar trabajo caro cuando nada cambió.","Avoiding expensive work when nothing changed.","React repinta hijos; memo pone una puerta con memoria.","React re-renders children; memo adds a remembering gate.","Listas enormes y gráficos.","Huge lists and charts.","Memoizar todo sin medir.","Memoizing everything without measuring.","Mide primero; optimiza el cuello real.","Measure first; optimize the real bottleneck."],
["react",3,"arquitectura","Arquitectura y rutas","Architecture and routes","src/pages  src/components  src/lib\n// datos fuera, interfaz dentro","Carpetas y rutas que crecen sin caos.","Folders and routes that grow without chaos.","Separar datos, páginas y piezas baja el acoplamiento.","Separating data, pages and pieces lowers coupling.","Apps que pasan de juguete a producto.","Apps growing from toy to product.","Toda la lógica dentro de App.jsx.","All logic inside App.jsx.","Página orquesta, componente pinta, lib calcula.","Page orchestrates, component renders, lib computes."],
["supabase",1,"tablas","Proyecto, tablas y columnas","Project, tables and columns","create table public.tareas(\n id uuid primary key default gen_random_uuid(),\n titulo text not null, hecha boolean default false);","Postgres guarda filas con tipos estrictos.","Postgres stores rows with strict types.","El esquema protege los datos aunque la app falle.","Schema protects data even if the app fails.","Usuarios, mensajes, pedidos y cursos.","Users, messages, orders and courses.","Todo como text y sin not null.","Everything text, no not null.","Tabla = cosa; fila = una; columna = dato.","Table = thing; row = one; column = fact."],
["supabase",1,"select","SQL: leer con SELECT","SQL: reading with SELECT","select id,titulo from public.tareas\nwhere hecha=false order by created_at desc limit 20;","Pedir columnas, filtrar, ordenar y limitar.","Ask columns, filter, sort and limit.","La base trabaja cerca de los datos y devuelve lo justo.","Database works near data and returns just enough.","Listas, reportes y paneles.","Lists, reports and dashboards.","select * sin límite en tablas grandes.","Unbounded select * on large tables.","Qué, de dónde, cuáles, en qué orden, cuántas.","What, from where, which, what order, how many."],
["supabase",1,"crud","Insertar, actualizar, borrar","Insert, update, delete","insert into tareas(titulo) values('Estudiar');\nupdate tareas set hecha=true where id=$1;","Las tres escrituras básicas de SQL.","SQL's three basic writes.","where decide qué filas tocas; sin él, todas.","where decides rows touched; without it, all.","Crear posts, completar tareas, limpiar datos.","Creating posts, finishing tasks, cleaning data.","update o delete sin where.","update or delete without where.","Antes de borrar, haz el select gemelo.","Before deleting, run the twin select."],
["supabase",1,"relaciones","Claves y relaciones","Keys and relationships","autor_id uuid references public.perfiles(id)","Llaves foráneas que conectan tablas sin duplicar.","Foreign keys connecting tables without duplication.","La base impide apuntar a algo que no existe.","Database prevents pointing at nothing.","Posts con autor, pedidos con cliente.","Posts with author, orders with customer.","Copiar el nombre del autor en cada post.","Copying author name into every post.","Guarda el id; el nombre vive en su tabla.","Store the id; name lives in its table."],
["supabase",2,"cliente","Cliente JavaScript","JavaScript client","const supabase=createClient(url, llavePublicable);","El puente entre tu app y la API de Supabase.","Bridge between app and Supabase API.","La llave publicable identifica el proyecto, no da poderes.","Publishable key identifies project, grants no powers.","Web, móvil y paneles internos.","Web, mobile and internal panels.","Poner la llave service_role en el navegador.","Putting service_role in the browser.","Publicable en cliente; secreta solo en servidor.","Publishable in client; secret only on server."],
["supabase",2,"consultas","Consultas y filtros JS","JS queries and filters","const {data,error}=await supabase.from('tareas')\n .select('id,titulo').eq('hecha',false).limit(20);","Una frase encadenada que se convierte en petición.","A chained sentence becoming a request.","Cada método añade una condición antes de enviar.","Each method adds a condition before sending.","Chats, catálogos y perfiles en vivo.","Chats, catalogs and live profiles.","Ignorar error y pintar data nula.","Ignoring error and rendering null data.","from → select → filtro → orden → límite.","from → select → filter → order → limit."],
["supabase",2,"auth","Auth y sesiones","Auth and sessions","await supabase.auth.signInWithPassword({email,password});\nconst {data:{user}}=await supabase.auth.getUser();","Usuarios, contraseñas y sesiones gestionadas.","Managed users, passwords and sessions.","Tokens firmados prueban quién pide en cada consulta.","Signed tokens prove who asks in each query.","Login, registro y recuperación.","Login, signup and recovery.","Guardar contraseñas en tu propia tabla.","Storing passwords in your own table.","Auth sabe quién; RLS decide qué puede.","Auth knows who; RLS decides what."],
["supabase",2,"rls","Row Level Security","Row Level Security","alter table public.tareas enable row level security;","Seguridad fila por fila dentro de Postgres.","Row-by-row security inside Postgres.","Aunque roben la llave pública, la base filtra por usuario.","Even with the public key, database filters by user.","Datos privados en apps públicas.","Private data in public apps.","Activar RLS sin políticas y ver todo vacío.","Enabling RLS with no policies, seeing empty.","RLS encendido + políticas = puerta con llave.","RLS on + policies = locked door."],
["supabase",3,"politicas","Políticas RLS","RLS policies","create policy \"dueño lee\" on public.tareas\nfor select using (auth.uid()=user_id);","Reglas por operación: leer, crear, cambiar, borrar.","Rules per operation: read, create, change, delete.","using filtra filas existentes; with check valida nuevas.","using filters existing rows; with check validates new.","Chats privados y paneles de cliente.","Private chats and customer panels.","Política abierta true para todo.","Open true policy for everything.","auth.uid() = user_id: solo lo mío.","auth.uid() = user_id: only mine."],
["supabase",3,"storage","Storage","Storage","await supabase.storage.from('fotos')\n .upload(ruta, archivo);","Archivos y fotos con políticas como las tablas.","Files and photos with table-like policies.","La base guarda la ruta; el archivo vive en un bucket.","Database stores path; file lives in a bucket.","Avatares, adjuntos y videos.","Avatars, attachments and videos.","Guardar imágenes en base64 en la tabla.","Base64 images inside tables.","Archivo al bucket, ruta a la tabla.","File to bucket, path to table."],
["supabase",3,"realtime","Realtime","Realtime","supabase.channel('chat')\n .on('postgres_changes',{event:'INSERT',table:'mensajes'},fn)\n .subscribe();","Avisos instantáneos cuando cambian los datos.","Instant notices when data changes.","Un socket empuja cambios sin preguntar cada segundo.","A socket pushes changes without polling.","Chats, juegos y paneles vivos.","Chats, games and live dashboards.","No cancelar la suscripción al salir.","Not unsubscribing on exit.","Suscribe al entrar, limpia al salir.","Subscribe on enter, clean on exit."],
["supabase",3,"produccion","Seguridad y producción","Security and production","-- índices, copias, RLS probado,\n-- secretos solo en servidor","Lo que separa una demo de un producto.","What separates a demo from a product.","Índices aceleran; pruebas de RLS evitan fugas.","Indexes speed up; RLS tests prevent leaks.","Lanzar con usuarios reales sin miedo.","Launching to real users safely.","Probar solo como administrador.","Testing only as admin.","Prueba como dueño, como otro y como nadie.","Test as owner, as other, as nobody."]
];
CONCEPT_ROWS.push(...NEW_CONCEPT_ROWS);
const CONCEPTS=CONCEPT_ROWS.map(r=>({track:r[0],level:r[1],id:r[0]+"-"+r[2],title:L(r[3],r[4]),code:r[5],what:L(r[6],r[7]),why:L(r[8],r[9]),use:L(r[10],r[11]),error:L(r[12],r[13]),fast:L(r[14],r[15])}));

/* ---------- Motor de prácticas: determinista, bilingüe, con respuestas calculadas ---------- */
const ITEMS=[];const _ids=new Set();
const O=x=>typeof x==="string"||typeof x==="number"?L(String(x),String(x)):x;
function _hash(s){let h=2166136261;for(let i=0;i<s.length;i++){h^=s.charCodeAt(i);h=Math.imul(h,16777619)}return h>>>0}
function _shuf(arr,seed){const a=arr.slice();let h=_hash(seed);for(let i=a.length-1;i>0;i--){h=(Math.imul(h,1103515245)+12345)>>>0;const j=h%(i+1);[a[i],a[j]]=[a[j],a[i]]}return a}
function add(it){if(_ids.has(it.id))throw new Error("ID duplicado "+it.id);_ids.add(it.id);ITEMS.push(it)}
function mc(id,track,level,type,prompt,code,correct,distractors,explain,use){
 const c=O(correct),seen=new Set([c.es]),ds=[];
 for(const d of distractors){const o=O(d);if(!seen.has(o.es)){seen.add(o.es);ds.push(o)}if(ds.length===3)break}
 const opts=_shuf([c,...ds],id);
 add({id,track,level,type,prompt,code:code||"",options:opts,answer:opts.findIndex(o=>o.es===c.es),explain,use});
}
function num(id,track,level,type,prompt,code,ans,explain,use,alts){
 const ds=[...(alts||[]),ans+1,ans-1,ans+2,ans+10,ans-10,ans*2,ans+5].filter(x=>x!==ans&&Number.isFinite(x));
 mc(id,track,level,type,prompt,code,String(ans),ds.map(String),explain,use);
}
function inp(id,track,level,type,prompt,code,expected,explain,use){
 add({id,track,level,type,prompt,code:code||"",expected:[].concat(expected).map(String),explain,use});
}
function ord(id,track,level,prompt,steps,explain,use){
 add({id,track,level,type:"order",prompt,code:"",steps:steps.map(O),explain,use});
}
function bool(id,track,level,prompt,code,isTrue,explain,use){
 mc(id,track,level,"boolean",prompt,code,isTrue?L("Verdadero","True"):L("Falso","False"),[isTrue?L("Falso","False"):L("Verdadero","True")],explain,use);
}
const USE={html:L("En páginas reales esto decide si Google y un lector de pantalla entienden tu contenido.","In real pages this decides whether Google and screen readers understand your content."),
css:L("En productos reales esto separa un diseño profesional de uno que se rompe en el móvil.","In real products this separates professional design from one that breaks on mobile."),
js:L("En apps reales esta lógica mueve precios, listas, chats y formularios.","In real apps this logic drives prices, lists, chats and forms."),
jsx:L("En React real así se pintan datos vivos sin tocar el DOM a mano.","In real React this renders live data without touching the DOM by hand."),
react:L("En apps React reales así se mantiene la pantalla sincronizada con los datos.","In real React apps this keeps the screen in sync with data."),
supabase:L("En Supabase real así se leen y protegen datos de usuarios de verdad.","In real Supabase this reads and protects real user data.")};
/* Preguntas de cada lección */
CONCEPTS.forEach((c,i)=>{
 const same=CONCEPTS.filter(x=>x.track===c.track&&x!==c);
 const pick=(k,n)=>[0,1,2].map(j=>same[(i+n+j*3)%same.length][k]);
 mc(c.id+"-que",c.track,c.level,"choice",L("¿Qué describe mejor «"+c.title.es+"»?","What best describes “"+c.title.en+"”?"),"",c.what,pick("what",1),L(c.why.es,c.why.en),c.use);
 mc(c.id+"-porque",c.track,c.level,"choice",L("¿Por qué funciona así «"+c.title.es+"»?","Why does “"+c.title.en+"” work this way?"),c.code,c.why,pick("why",2),c.what,c.use);
 mc(c.id+"-uso",c.track,c.level,"match",L("Relaciona «"+c.title.es+"» con su uso real.","Match “"+c.title.en+"” with its real use."),"",c.use,pick("use",3),c.why,c.use);
 mc(c.id+"-error",c.track,c.level,"error",L("¿Cuál es el error común en «"+c.title.es+"»?","What is the common mistake in “"+c.title.en+"”?"),"",c.error,pick("error",4),c.fast,c.use);
 mc(c.id+"-rapido",c.track,c.level,"choice",L("Forma rápida de recordar «"+c.title.es+"»:","Fast way to remember “"+c.title.en+"”:"),"",c.fast,pick("fast",5),c.why,c.use);
 bool(c.id+"-vf",c.track,c.level,L("¿Verdadero o falso? Buena práctica en «"+c.title.es+"»: "+c.error.es,"True or false? Good practice in “"+c.title.en+"”: "+c.error.en),"",false,L("Eso es justo el error común. "+c.fast.es,"That is exactly the common mistake. "+c.fast.en),c.use);
});
/* HTML */
const TAGS=[["h1","el título principal","the main heading"],["p","un párrafo","a paragraph"],["a","un enlace","a link"],["ul","una lista sin orden","an unordered list"],["ol","una lista con orden","an ordered list"],["li","un elemento de lista","a list item"],["nav","la navegación principal","the main navigation"],["main","el contenido principal","the main content"],["header","la cabecera","the header"],["footer","el pie de página","the footer"],["article","una pieza independiente","a self-contained piece"],["section","una sección temática","a thematic section"],["form","un formulario","a form"],["label","la etiqueta de un campo","a field label"],["button","un botón de acción","an action button"],["table","una tabla de datos","a data table"],["th","un encabezado de tabla","a table header"],["td","una celda de datos","a data cell"],["strong","importancia fuerte","strong importance"],["em","énfasis","emphasis"],["blockquote","una cita larga","a long quote"],["code","código en línea","inline code"],["pre","texto con formato previo","preformatted text"],["figure","una figura con pie","a figure with caption"],["figcaption","el pie de una figura","a figure caption"],["details","contenido desplegable","disclosure content"],["summary","el título desplegable","the disclosure title"],["select","un menú de opciones","an options menu"],["option","una opción del menú","a menu option"],["textarea","texto de varias líneas","multi-line text"]];
TAGS.forEach(([t,es,en],i)=>{
 const others=[1,5,11].map(j=>TAGS[(i+j)%TAGS.length]);
 mc("html-tag-"+t,"html",1,"choice",L("¿Para qué sirve <"+t+">?","What is <"+t+"> for?"),"",L("Para "+es,"For "+en),others.map(o=>L("Para "+o[1],"For "+o[2])),L("<"+t+"> nombra "+es+"; el nombre es lo que leen buscadores y lectores de pantalla.","<"+t+"> names "+en+"; the name is what search engines and screen readers read."),USE.html);
 mc("html-tagm-"+t,"html",1,"match",L("Necesitas "+es+". ¿Qué etiqueta?","You need "+en+". Which tag?"),"","<"+t+">",others.map(o=>"<"+o[0]+">"),L("La etiqueta semántica correcta es <"+t+">.","The correct semantic tag is <"+t+">."),USE.html);
 inp("html-tagf-"+t,"html",1,"fill",L("Completa el cierre de la etiqueta.","Complete the closing tag."),"<"+t+">contenido</___>",t,L("Toda etiqueta no vacía se cierra con </"+t+">: barra y el mismo nombre.","Every non-void tag closes with </"+t+">: slash and the same name."),USE.html);
 const wrong=TAGS[(i+7)%TAGS.length][0]===t?"div":TAGS[(i+7)%TAGS.length][0];
 mc("html-tage-"+t,"html",2,"error",L("Detecta el error.","Spot the error."),"<"+t+">contenido</"+wrong+">",L("El cierre </"+wrong+"> no coincide con <"+t+">","The closing </"+wrong+"> does not match <"+t+">"),[L("Falta un atributo class","A class attribute is missing"),L("El texto debe ir en mayúsculas","Text must be uppercase"),L("Sobra el contenido","The content is extra")],L("Apertura y cierre deben compartir nombre o el navegador repara a su manera.","Opening and closing must share a name or the browser repairs it its own way."),USE.html);
 inp("html-tagw-"+t,"html",1,"write",L("Escribe solo la etiqueta de apertura para "+es+".","Write only the opening tag for "+en+"."),"","<"+t+">",L("<"+t+"> abre "+es+".","<"+t+"> opens "+en+"."),USE.html);
 bool("html-tagv-"+t,"html",1,L("¿Verdadero o falso? <"+t+"> se usa para "+es+".","True or false? <"+t+"> is used for "+en+"."),"",true,L("Correcto: ese es su significado, no su apariencia.","Correct: that is its meaning, not its appearance."),USE.html);
});
const ATTRS=[["href","a","el destino del enlace","the link destination"],["src","img","el archivo de la imagen","the image file"],["alt","img","el texto que sustituye la imagen","the text replacing the image"],["for","label","el id del campo asociado","the associated field id"],["id","input","el nombre único del elemento","the element's unique name"],["class","div","una clase reutilizable de estilo","a reusable style class"],["type","input","la clase de dato esperado","the expected data kind"],["required","input","que el campo es obligatorio","that the field is required"],["placeholder","input","una pista temporal, no la etiqueta","a temporary hint, not the label"],["lang","html","el idioma del documento","the document language"],["charset","meta","la codificación de caracteres","the character encoding"],["content","meta","el valor del metadato","the metadata value"],["rel","link","la relación con el recurso","the relationship to the resource"],["target","a","dónde se abre el enlace","where the link opens"],["loading","img","cuándo cargar el recurso","when to load the resource"],["title","iframe","el nombre accesible del marco","the frame's accessible name"],["min","input","el valor mínimo","the minimum value"],["max","input","el valor máximo","the maximum value"],["name","input","la clave enviada del campo","the field's submitted key"],["value","input","el valor actual del campo","the field's current value"]];
ATTRS.forEach(([a,t,es,en],i)=>{
 const others=[2,6,13].map(j=>ATTRS[(i+j)%ATTRS.length]);
 mc("html-attr-"+a+"-"+t,"html",1,"choice",L("En <"+t+">, ¿qué indica el atributo "+a+"?","In <"+t+">, what does the "+a+" attribute say?"),"",L(es[0].toUpperCase()+es.slice(1),en[0].toUpperCase()+en.slice(1)),others.map(o=>L(o[2][0].toUpperCase()+o[2].slice(1),o[3][0].toUpperCase()+o[3].slice(1))),L(a+" configura <"+t+">: "+es+".",a+" configures <"+t+">: "+en+"."),USE.html);
 inp("html-attrf-"+a+"-"+t,"html",2,"fill",L("Completa el atributo que indica "+es+".","Complete the attribute that says "+en+"."),"<"+t+" ___=\"…\">",a,L("Se llama "+a+"; los atributos siempre van en la apertura.","It is called "+a+"; attributes always go in the opening tag."),USE.html);
 mc("html-attrm-"+a+"-"+t,"html",1,"match",L("Relaciona: "+es,"Match: "+en),"",a,others.map(o=>o[0]),L(a+" es el atributo de "+es+".",a+" is the attribute for "+en+"."),USE.html);
});
const INPUTS=[["email","un correo","an email"],["password","una contraseña oculta","a hidden password"],["date","una fecha","a date"],["number","una cantidad","a quantity"],["tel","un teléfono","a phone number"],["url","una dirección web","a web address"],["checkbox","una opción sí/no","a yes/no option"],["radio","una opción entre varias","one option among many"],["file","un archivo","a file"],["color","un color","a color"],["range","un valor deslizante","a slider value"],["search","una búsqueda","a search"],["time","una hora","a time"],["hidden","un dato invisible","invisible data"]];
INPUTS.forEach(([t,es,en],i)=>{
 const others=[1,4,9].map(j=>INPUTS[(i+j)%INPUTS.length][0]);
 mc("html-in-"+t,"html",1,"choice",L("¿Qué type pide "+es+"?","Which type asks for "+en+"?"),"",'type="'+t+'"',others.map(o=>'type="'+o+'"'),L("type=\""+t+"\" trae teclado y validación adecuados en el móvil.","type=\""+t+"\" brings the right mobile keyboard and validation."),USE.html);
 inp("html-inw-"+t,"html",2,"write",L("Escribe el input completo para "+es+" (solo con su type).","Write the full input for "+en+" (type only)."),"",' <input type="'+t+'">'.trim(),L("El navegador sabe qué esperas gracias a type=\""+t+"\".","The browser knows what you expect thanks to type=\""+t+"\"."),USE.html);
 bool("html-inv-"+t,"html",1,L("¿Verdadero o falso? type=\""+t+"\" ayuda al navegador a validar "+es+".","True or false? type=\""+t+"\" helps the browser validate "+en+"."),"",t!=="hidden",t!=="hidden"?L("Sí: validación y teclado nativos, gratis.","Yes: native validation and keyboard, free."):L("hidden no se muestra ni se valida con el usuario; valídalo en el servidor.","hidden is not shown or user-validated; validate on the server."),USE.html);
});
const PAGES=[["cursos","courses"],["precios","pricing"],["contacto","contact"],["perfil","profile"],["chat","chat"],["tienda","shop"],["blog","blog"],["ayuda","help"],["cursos/html","courses/html"],["cursos/react","courses/react"],["cuenta/ajustes","account/settings"],["pedidos","orders"]];
PAGES.forEach(([p,pe],i)=>{
 mc("html-link-"+i,"html",1,"choice",L("¿Qué enlace lleva a /"+p+"?","Which link goes to /"+p+"?"),"",'<a href="/'+p+'">'+p+"</a>",['<a src="/'+p+'">'+p+"</a>",'<link href="/'+p+'">'+p+"</link>",'<a href="#'+p+'">'+p+"</a>"],L("a + href con ruta absoluta; src es para recursos incrustados.","a + href with absolute path; src is for embedded resources."),USE.html);
 inp("html-linkf-"+i,"html",1,"fill",L("Completa la ruta del enlace a "+p+".","Complete the link path to "+p+"."),'<a href="___">'+p+"</a>","/"+p,L("La barra inicial parte de la raíz del sitio.","The leading slash starts at the site root."),USE.html);
 ord("html-doc-"+i,"html",1,L("Ordena el documento de la página «"+p+"».","Order the “"+pe+"” page document."),["<!DOCTYPE html>",'<html lang="es">',"<head>…</head>","<body>…</body>","</html>"],L("Primero el modo, después idioma, cabeza invisible y cuerpo visible.","Mode first, then language, invisible head and visible body."),USE.html);
 ord("html-form-"+i,"html",2,L("Ordena un formulario accesible en «"+p+"».","Order an accessible form on “"+pe+"”."),["<form>",'<label for="correo">','<input id="correo" type="email">',"<button>Enviar</button>","</form>"],L("La etiqueta anuncia, el campo recibe y el botón envía.","Label announces, field receives, button submits."),USE.html);
});

/* CSS */
const PROPS=[["color","el color del texto","text color","#eef"],["background","el fondo","the background","#0b1020"],["display","cómo se comporta la caja","how the box behaves","flex"],["gap","el aire entre hijos","space between children","1rem"],["padding","el aire interior","inner space","1rem"],["margin","el aire exterior","outer space","1rem"],["border","el borde completo","the full border","1px solid #333"],["border-radius","las esquinas redondas","rounded corners","12px"],["font-size","el tamaño del texto","text size","1rem"],["font-weight","el grosor del texto","text weight","700"],["line-height","la altura de línea","line height","1.6"],["text-align","la alineación del texto","text alignment","center"],["width","el ancho","the width","100%"],["max-width","el ancho máximo","maximum width","70rem"],["height","el alto","the height","100dvh"],["position","el esquema de posición","positioning scheme","relative"],["z-index","la capa al solapar","the overlap layer","10"],["overflow","qué pasa si desborda","what happens on overflow","auto"],["opacity","la transparencia","transparency",".8"],["cursor","la forma del puntero","pointer shape","pointer"],["transition","el cambio suave","smooth change","transform .2s"],["transform","mover o girar sin diseño","move or rotate without layout","translateY(-2px)"],["box-shadow","la sombra de la caja","box shadow","0 8px 24px #0006"],["object-fit","cómo llena la imagen","how the image fills","cover"],["flex-wrap","si la fila se parte","whether the row wraps","wrap"],["justify-content","el eje principal flex","flex main axis","space-between"],["align-items","el eje cruzado flex","flex cross axis","center"],["grid-template-columns","las columnas de la rejilla","grid columns","1fr 1fr"],["letter-spacing","el aire entre letras","space between letters","-.02em"],["text-decoration","subrayados y líneas","underlines and lines","none"],["list-style","las viñetas de lista","list markers","none"],["outline","el contorno de foco","focus outline","2px solid gold"]];
PROPS.forEach(([p,es,en,v],i)=>{
 const others=[3,9,17].map(j=>PROPS[(i+j)%PROPS.length]);
 mc("css-prop-"+p,"css",1,"choice",L("¿Qué controla "+p+"?","What does "+p+" control?"),"",L(es[0].toUpperCase()+es.slice(1),en[0].toUpperCase()+en.slice(1)),others.map(o=>L(o[1][0].toUpperCase()+o[1].slice(1),o[2][0].toUpperCase()+o[2].slice(1))),L(p+" controla "+es+".",p+" controls "+en+"."),USE.css);
 mc("css-propm-"+p,"css",1,"match",L("Relaciona: "+es,"Match: "+en),"",p,others.map(o=>o[0]),L("La propiedad es "+p+".","The property is "+p+"."),USE.css);
 inp("css-propf-"+p,"css",1,"fill",L("Completa la propiedad para "+es+".","Complete the property for "+en+"."),".caja{ ___: "+v+"; }",p,L("selector { propiedad: valor; } — aquí, "+p+".","selector { property: value; } — here, "+p+"."),USE.css);
 mc("css-prope-"+p,"css",2,"error",L("Detecta el error de sintaxis.","Spot the syntax error."),".caja{ "+p+" = "+v+"; }",L("CSS usa dos puntos, no =","CSS uses a colon, not ="),[L("Sobra el punto y coma","The semicolon is extra"),L("La clase no puede llevar punto","Classes cannot have a dot"),L("Falta una etiqueta HTML","An HTML tag is missing")],L("La gramática es propiedad: valor; con dos puntos.","Grammar is property: value; with a colon."),USE.css);
});
[8,10,12,14,18,20,24,28,32,36,40,48,56,64,72,80,96,128].forEach(px=>{
 const rem=px/16;
 mc("css-rem-"+px,"css",1,"predict",L("Con raíz de 16px, ¿cuánto es "+px+"px en rem?","With a 16px root, what is "+px+"px in rem?"),"",rem+"rem",[(px/10)+"rem",(px/20)+"rem",(rem*2)+"rem"],L(px+" ÷ 16 = "+rem+"rem. rem respeta el tamaño que eligió el usuario.",px+" ÷ 16 = "+rem+"rem. rem respects the user's chosen size."),USE.css);
 inp("css-remf-"+px,"css",2,"fill",L("Escribe "+px+"px en rem (raíz 16px), con unidad.","Write "+px+"px in rem (16px root), with unit."),"font-size: ___;",rem+"rem",L(px+" ÷ 16 = "+rem+".",px+" ÷ 16 = "+rem+"."),USE.css);
});
[320,400,480,600,800,1000,1200].forEach(w=>[10,20,25,30,40,50,60,75,80,90].forEach(p=>{
 const a=w*p/100;
 num("css-pct-"+w+"-"+p,"css",1,"predict",L("Un hijo al "+p+"% de un contenedor de "+w+"px mide (px):","A child at "+p+"% of a "+w+"px container measures (px):"),"",a,L(w+" × "+(p/100)+" = "+a+"px. El % siempre pregunta: ¿de qué?",w+" × "+(p/100)+" = "+a+"px. % always asks: of what?"),USE.css,[a+w/10,a-w/10,w-a].filter(x=>x>0));
}));
[200,240,300,320,400].forEach(w=>[10,16,20,24].forEach(p=>[1,2,4].forEach(b=>{
 const total=w+2*p+2*b, content=w-2*p-2*b;
 num("css-box-"+w+"-"+p+"-"+b,"css",2,"predict",L("content-box: width "+w+"px, padding "+p+"px, borde "+b+"px. ¿Ancho total visible (px)?","content-box: width "+w+"px, padding "+p+"px, border "+b+"px. Total visible width (px)?"),"",total,L(w+" + 2×"+p+" + 2×"+b+" = "+total+". Por eso border-box evita sorpresas.",w+" + 2×"+p+" + 2×"+b+" = "+total+". That is why border-box avoids surprises."),USE.css,[w+2*p,w+p+b,content]);
 num("css-boxb-"+w+"-"+p+"-"+b,"css",2,"predict",L("border-box: width "+w+"px, padding "+p+"px, borde "+b+"px. ¿Cuánto queda al contenido (px)?","border-box: width "+w+"px, padding "+p+"px, border "+b+"px. How much is left for content (px)?"),"",content,L("El total no cambia: "+w+" − 2×"+p+" − 2×"+b+" = "+content+" para el contenido.","Total stays: "+w+" − 2×"+p+" − 2×"+b+" = "+content+" for content."),USE.css,[w,w-2*p,total]);
})));
[600,720,800,960,1200].forEach(w=>[2,3,4,6].forEach(c=>[0,12,16,24].forEach(g=>{
 const t=(w-g*(c-1))/c; if(!Number.isInteger(t))return;
 num("css-grid-"+w+"-"+c+"-"+g,"css",2,"predict",L("Grid de "+w+"px, "+c+" columnas 1fr y gap "+g+"px. ¿Cada columna (px)?","A "+w+"px grid, "+c+" 1fr columns, "+g+"px gap. Each column (px)?"),"",t,L("Restas "+(c-1)+" huecos y repartes: ("+w+" − "+(g*(c-1))+") ÷ "+c+" = "+t+".","Subtract "+(c-1)+" gaps and share: ("+w+" − "+(g*(c-1))+") ÷ "+c+" = "+t+"."),USE.css,[w/c,t+g,t-g].filter(x=>x>0&&Number.isInteger(x)));
})));
[[8,16,24,32],[0,10,20,30],[4,8,12,16],[12,24,12,24],[16,16,32,16],[2,4,6,8],[20,10,5,0],[1,2,3,4]].forEach((v,i)=>{
 ["top|arriba|top","right|derecha|right","bottom|abajo|bottom","left|izquierda|left"].forEach((s,j)=>{
  const [k,es,en]=s.split("|");
  num("css-sh-"+i+"-"+k,"css",1,"predict",L("¿Cuánto margen "+es+" hay (px)?","How much "+en+" margin is there (px)?"),"margin: "+v.map(x=>x+"px").join(" ")+";",v[j],L("El reloj: arriba, derecha, abajo, izquierda. Toca "+v[j]+"px.","The clock: top, right, bottom, left. It is "+v[j]+"px."),USE.css,v.filter(x=>x!==v[j]).concat([v[j]+4]));
 });
});
/* especificidad: comparar selectores construidos */
function _sel(ids,cls,tags){return ("#id ".repeat(ids)+".clase ".repeat(cls)+"div ".repeat(tags)).trim()||"*"}
let _sp=0;
[0,1].forEach(i1=>[0,1,2,3].forEach(c1=>[0,1,2].forEach(t1=>[0,1].forEach(i2=>[0,2,4].forEach(c2=>{
 const a=[i1,c1,t1],b=[i2,c2,(t1+1)%3];
 if(a.join()===b.join()||_sel(...a)===_sel(...b))return;
 const aWins=(a[0]-b[0]||a[1]-b[1]||a[2]-b[2])>0;
 mc("css-spec-"+(_sp++),"css",3,"choice",L("¿Qué selector gana por especificidad?","Which selector wins on specificity?"),"A: "+_sel(...a)+"\nB: "+_sel(...b),aWins?"A":"B",[aWins?"B":"A",L("Empate total","Total tie")],L("Se compara (ids, clases, etiquetas): A=("+a+") contra B=("+b+"). Un id pesa más que cualquier montón de clases.","Compare (ids, classes, tags): A=("+a+") vs B=("+b+"). One id outweighs any pile of classes."),USE.css);
})))));
[480,640,700,768,900,1024].forEach(bp=>[320,500,699,800,1200].forEach(w=>{
 if(w===bp)return;
 bool("css-mq-"+bp+"-"+w,"css",2,L("¿Verdadero o falso? Esta regla se aplica con pantalla de "+w+"px.","True or false? This rule applies on a "+w+"px screen."),"@media (max-width:"+bp+"px){ .rejilla{grid-template-columns:1fr} }",w<=bp,L("max-width:"+bp+"px cubre hasta "+bp+"px; "+w+"px "+(w<=bp?"entra":"queda fuera")+".","max-width:"+bp+"px covers up to "+bp+"px; "+w+"px is "+(w<=bp?"inside":"outside")+"."),USE.css);
}));
[600,800,1000,1200,1440].forEach(v=>[10,25,50,75,90,100].forEach(p=>{
 num("css-vw-"+v+"-"+p,"css",2,"predict",L(p+"vw en una ventana de "+v+"px son (px):",p+"vw in a "+v+"px window is (px):"),"",v*p/100,L("1vw = 1% del ancho de ventana: "+v+" × "+(p/100)+" = "+(v*p/100)+".","1vw = 1% of window width: "+v+" × "+(p/100)+" = "+(v*p/100)+"."),USE.css,[v*p/100+v/10,v-v*p/100,p*10].filter(x=>x>0));
}));
[["flex","una fila flexible","a flexible row"],["grid","una rejilla","a grid"],["none","ocultar la caja","hiding the box"],["block","una caja de bloque","a block box"],["inline-flex","flex en línea","inline flex"]].forEach(([v,es,en],i)=>{
 inp("css-disp-"+v,"css",1,"write",L("Escribe la declaración display para "+es+" (propiedad:valor).","Write the display declaration for "+en+" (property:value)."),"",["display:"+v,"display:"+v+";"],L("display:"+v+" cambia cómo se comporta la caja y sus hijos.","display:"+v+" changes how the box and children behave."),USE.css);
});
[1,2,3,4,5,6].forEach(n=>[8,12,16,24].forEach(g=>{
 num("css-gap-"+n+"-"+g,"css",2,"predict",L(n+" tarjetas en fila con gap "+g+"px: ¿cuánto aire total entre ellas (px)?",n+" cards in a row with "+g+"px gap: total space between them (px)?"),"",(n-1)*g,L("Hay "+(n-1)+" huecos entre "+n+" piezas: "+(n-1)+" × "+g+" = "+((n-1)*g)+".","There are "+(n-1)+" gaps between "+n+" pieces: "+(n-1)+" × "+g+" = "+((n-1)*g)+"."),USE.css,[n*g,(n+1)*g,g]);
}));

/* JavaScript */
let _n=0;
[2,3,4,5,6,7,8,9,12].forEach(a=>[3,4,5,6,8].forEach(b=>[2,3,4,5].forEach(c=>{
 const ans=a+b*c;
 num("js-prec-"+a+"-"+b+"-"+c,"js",1,"predict",L("¿Qué imprime?","What does it print?"),"console.log("+a+" + "+b+" * "+c+");",ans,L("Primero multiplica: "+b+"×"+c+"="+(b*c)+", después suma "+a+" = "+ans+".","Multiply first: "+b+"×"+c+"="+(b*c)+", then add "+a+" = "+ans+"."),USE.js,[(a+b)*c,a+b+c,a*b+c]);
})));
[7,10,13,17,20,23,29,31,40,47,55,64].forEach(a=>[2,3,4,5,7,10].forEach(b=>{
 num("js-mod-"+a+"-"+b,"js",1,"predict",L("¿Qué devuelve el resto?","What does the remainder return?"),a+" % "+b,a%b,L(a+" entre "+b+" deja resto "+(a%b)+". % detecta pares, ciclos y turnos.",a+" divided by "+b+" leaves "+(a%b)+". % detects even numbers, cycles and turns."),USE.js,[Math.floor(a/b),b-(a%b),(a%b)+1].filter(x=>x>=0));
}));
const WORDS=["codigo","vivo","react","supabase","pagina","chat","tienda","curso","perfil","mensaje","editor","practica","examen","nivel","proyecto","usuario","boton","lista","datos","funcion"];
WORDS.forEach((w,i)=>{
 num("js-strlen-"+w,"js",1,"predict",L("¿Qué devuelve?","What does it return?"),"'"+w+"'.length",w.length,L("length cuenta caracteres: «"+w+"» tiene "+w.length+".","length counts characters: “"+w+"” has "+w.length+"."),USE.js,[w.length-1,w.length+1,w.length*2]);
 mc("js-str0-"+w,"js",1,"predict",L("¿Qué devuelve?","What does it return?"),"'"+w+"'[0]","'"+w[0]+"'",["'"+w[1]+"'","'"+w[w.length-1]+"'","undefined"],L("Los índices empiezan en 0: la primera letra es "+w[0]+".","Indexes start at 0: first letter is "+w[0]+"."),USE.js);
 mc("js-strup-"+w,"js",1,"predict",L("¿Qué devuelve?","What does it return?"),"'"+w+"'.toUpperCase()","'"+w.toUpperCase()+"'",["'"+w+"'","'"+w[0].toUpperCase()+w.slice(1)+"'","'"+w.toUpperCase()+" '"],L("toUpperCase devuelve un string nuevo; el original no cambia.","toUpperCase returns a new string; the original is unchanged."),USE.js);
 mc("js-strsl-"+w,"js",2,"predict",L("¿Qué devuelve?","What does it return?"),"'"+w+"'.slice(0,3)","'"+w.slice(0,3)+"'",["'"+w.slice(0,2)+"'","'"+w.slice(1,3)+"'","'"+w.slice(-3)+"'"],L("slice(0,3) toma índices 0,1,2: el final no entra.","slice(0,3) takes indexes 0,1,2: end excluded."),USE.js);
 bool("js-strin-"+w,"js",1,L("¿Verdadero o falso? '"+w+"'.includes('"+w.slice(1,3)+"') es true.","True or false? '"+w+"'.includes('"+w.slice(1,3)+"') is true."),"",true,L("«"+w.slice(1,3)+"» vive dentro de «"+w+"». Así funcionan los buscadores simples.","“"+w.slice(1,3)+"” lives inside “"+w+"”. That is simple search."),USE.js);
 inp("js-strf-"+w,"js",2,"fill",L("Completa el método que pasa a minúsculas.","Complete the method that lowercases."),"'"+w.toUpperCase()+"'.___()","toLowerCase",L("toLowerCase normaliza antes de comparar búsquedas.","toLowerCase normalizes before comparing searches."),USE.js);
});
let _arr=0;
[1,2,3,5,8,10].forEach(s=>[1,2,3,5].forEach(st=>[4,5,6].forEach(len=>{
 const a=Array.from({length:len},(_,i)=>s+i*st),id="js-arr"+(_arr++);
 const code="const xs=["+a.join(",")+"];";
 mc(id+"-map","js",2,"predict",L("¿Qué devuelve?","What does it return?"),code+"\nxs.map(x=>x*2)","["+a.map(x=>x*2).join(",")+"]",["["+a.join(",")+"]","["+a.map(x=>x+2).join(",")+"]",String(a.reduce((x,y)=>x+y,0)*2)],L("map transforma cada pieza y devuelve un array nuevo del mismo tamaño.","map transforms each piece and returns a new array, same size."),USE.js);
 const th=a[1];
 mc(id+"-filter","js",2,"predict",L("¿Qué devuelve?","What does it return?"),code+"\nxs.filter(x=>x>"+th+")","["+a.filter(x=>x>th).join(",")+"]",["["+a.filter(x=>x>=th).join(",")+"]","["+a.filter(x=>x<th).join(",")+"]","["+a.join(",")+"]"],L("filter se queda solo con los que pasan la prueba x>"+th+".","filter keeps only those passing x>"+th+"."),USE.js);
 num(id+"-reduce","js",3,"predict",L("¿Qué devuelve?","What does it return?"),code+"\nxs.reduce((s,x)=>s+x,0)",a.reduce((x,y)=>x+y,0),L("reduce acumula desde 0: "+a.join("+")+" = "+a.reduce((x,y)=>x+y,0)+".","reduce accumulates from 0: "+a.join("+")+" = "+a.reduce((x,y)=>x+y,0)+"."),USE.js);
 num(id+"-len","js",1,"predict",L("¿Qué devuelve?","What does it return?"),code+"\nxs.length",len,L("length es cuántas piezas hay, no el último índice.","length is how many pieces, not the last index."),USE.js,[len-1,len+1,a[len-1]]);
 num(id+"-last","js",1,"predict",L("¿Qué devuelve?","What does it return?"),code+"\nxs[xs.length-1]",a[len-1],L("Último índice = length−1 = "+(len-1)+".","Last index = length−1 = "+(len-1)+"."),USE.js,[a[0],len,a[len-2]]);
 mc(id+"-find","js",2,"predict",L("¿Qué devuelve?","What does it return?"),code+"\nxs.find(x=>x>"+th+")",String(a.find(x=>x>th)),[String(th),"["+a.filter(x=>x>th).join(",")+"]","undefined"],L("find devuelve la primera pieza que pasa, no una lista.","find returns the first passing piece, not a list."),USE.js);
})));
[3,4,5,6,7,8,9,10,12,15,20,25].forEach(n=>{
 const sum=n*(n+1)/2;
 num("js-loop-"+n,"js",2,"predict",L("¿Qué vale s al final?","What is s at the end?"),"let s=0;\nfor(let i=1;i<="+n+";i++) s+=i;",sum,L("Suma 1.."+n+" = "+n+"×"+(n+1)+"÷2 = "+sum+".","Sum 1.."+n+" = "+n+"×"+(n+1)+"÷2 = "+sum+"."),USE.js,[sum-n,sum+n,n*n]);
 num("js-loope-"+n,"js",2,"predict",L("¿Cuántos pares cuenta?","How many even numbers?"),"let c=0;\nfor(let i=1;i<="+n+";i++) if(i%2===0) c++;",Math.floor(n/2),L("i%2===0 marca los pares: hay "+Math.floor(n/2)+" hasta "+n+".","i%2===0 marks evens: "+Math.floor(n/2)+" up to "+n+"."),USE.js,[Math.ceil(n/2),n,Math.floor(n/2)+1]);
});
[2,3,4,5,6,8,10,12].forEach(a=>[1,3,5,10,20].forEach(b=>{
 num("js-fn-"+a+"-"+b,"js",1,"predict",L("¿Qué devuelve?","What does it return?"),"const f=x=>x*"+a+"+"+b+";\nf("+(a+b)+")",(a+b)*a+b,L("Sustituye x="+(a+b)+": "+(a+b)+"×"+a+"+"+b+" = "+((a+b)*a+b)+".","Substitute x="+(a+b)+": "+(a+b)+"×"+a+"+"+b+" = "+((a+b)*a+b)+"."),USE.js,[(a+b+b)*a,(a+b)*a,a*b+b]);
 inp("js-fnw-"+a+"-"+b,"js",2,"write",L("Escribe una flecha que devuelva x por "+a+" más "+b+" (x=>…).","Write an arrow returning x times "+a+" plus "+b+" (x=>…)."),"", ["x=>x*"+a+"+"+b,"(x)=>x*"+a+"+"+b],L("x=>x*"+a+"+"+b+": entrada, flecha, resultado sin return.","x=>x*"+a+"+"+b+": input, arrow, result without return."),USE.js);
}));
[40,50,60,70,80,90].forEach(th=>[0,25,45,55,65,75,85,95,100].forEach(s=>{
 mc("js-tern-"+th+"-"+s,"js",1,"predict",L("¿Qué vale estado?","What is estado?"),"const puntos="+s+";\nconst estado=puntos>="+th+"?'pasa':'sigue';","'"+(s>=th?"pasa":"sigue")+"'",["'"+(s>=th?"sigue":"pasa")+"'","true","undefined"],L(s+" >= "+th+" es "+(s>=th)+"; el ternario escoge esa rama.",s+" >= "+th+" is "+(s>=th)+"; the ternary picks that branch."),USE.js);
}));
[[true,true],[true,false],[false,true],[false,false]].forEach(([a,b],i)=>{
 ["&&","||"].forEach((op,j)=>{
  const r=op==="&&"?a&&b:a||b;
  mc("js-log-"+i+"-"+j,"js",1,"predict",L("¿Qué devuelve?","What does it return?"),a+" "+op+" "+b,String(r),[String(!r),"undefined","null"],L(op==="&&"?"&& solo es true si ambos lo son.":"|| es true si al menos uno lo es.",op==="&&"?"&& is true only if both are.":"|| is true if at least one is."),USE.js);
 });
});
const NAMES=["Ana","Luis","María","José","Sofía","Carlos","Lucía","Diego","Valeria","Miguel","Elena","Rafael"];
NAMES.forEach((nm,i)=>{
 [5,12,20,47].forEach(p=>{
  mc("js-tpl-"+i+"-"+p,"js",1,"predict",L("¿Qué texto sale?","What text comes out?"),"const nombre='"+nm+"', puntos="+p+";\n`Hola ${nombre}: ${puntos} puntos`","Hola "+nm+": "+p+" puntos",["Hola ${nombre}: "+p+" puntos","Hola "+nm+": puntos","Hola nombre: "+p+" puntos"],L("Dentro de ${ } se evalúa JavaScript y se pega el valor.","Inside ${ } JavaScript is evaluated and pasted in."),USE.js);
 });
 mc("js-obj-"+i,"js",2,"predict",L("¿Qué devuelve?","What does it return?"),"const u={nombre:'"+nm+"',nivel:"+(i%5+1)+"};\nu.nombre","'"+nm+"'",[String(i%5+1),"'nombre'","undefined"],L("El punto lee la clave nombre de la ficha.","The dot reads the record's nombre key."),USE.js);
 inp("js-objf-"+i,"js",2,"fill",L("Completa para leer el nivel.","Complete to read the level."),"const u={nombre:'"+nm+"',nivel:"+(i%5+1)+"};\nu.___","nivel",L("u.nivel: objeto, punto, clave.","u.nivel: object, dot, key."),USE.js);
 ord("js-fetch-"+i,"js",3,L("Ordena cargar el perfil de "+nm+" desde una API.","Order loading "+nm+"'s profile from an API."),["async function cargar(){","const r=await fetch(url);","const datos=await r.json();","pintar(datos);","}"],L("Pides, esperas, conviertes a datos y pintas.","Request, wait, convert to data, render."),USE.js);
});
[["'hola'","string"],["42","number"],["true","boolean"],["undefined","undefined"],["[1,2]","object"],["{a:1}","object"],["(()=>1)","function"],["null","object"]].forEach(([v,t],i)=>{
 mc("js-type-"+i,"js",2,"predict",L("¿Qué devuelve typeof?","What does typeof return?"),"typeof "+v,"'"+t+"'",["'string'","'number'","'boolean'","'object'"].filter(x=>x!=="'"+t+"'"),L("typeof "+v+" es '"+t+"'" +(v==="null"?": la famosa rareza histórica de JS.":"."),"typeof "+v+" is '"+t+"'" +(v==="null"?": JS's famous historical quirk.":".")),USE.js);
});
[1,2,3,4,5,6,7,8].forEach(a=>[10,20,30].forEach(b=>{
 mc("js-spread-"+a+"-"+b,"js",2,"predict",L("¿Qué devuelve?","What does it return?"),"const xs=["+a+","+(a+1)+"];\n[...xs,"+b+"]","["+a+","+(a+1)+","+b+"]",["[["+a+","+(a+1)+"],"+b+"]","["+b+","+a+","+(a+1)+"]","["+a+","+(a+1)+"]"],L("...xs desparrama las piezas en un array nuevo; xs no cambia.","...xs spreads pieces into a new array; xs is unchanged."),USE.js);
 num("js-dest-"+a+"-"+b,"js",2,"predict",L("¿Qué vale y?","What is y?"),"const [x,y]=["+a+","+b+"];",b,L("Destructuring por posición: x="+a+", y="+b+".","Positional destructuring: x="+a+", y="+b+"."),USE.js,[a,a+b,0]);
}));
[["click","un clic","a click"],["input","cada tecla en un campo","each key in a field"],["submit","enviar el formulario","submitting the form"],["keydown","bajar una tecla","a key going down"],["change","confirmar un cambio","committing a change"]].forEach(([e,es,en],i)=>{
 NAMES.slice(0,6).forEach((nm,j)=>{
  mc("js-ev-"+e+"-"+j,"js",2,"choice",L("En la pantalla de "+nm+", ¿qué evento escucha "+es+"?","On "+nm+"'s screen, which event listens for "+en+"?"),"",e,["click","input","submit","keydown","change"].filter(x=>x!==e),L("addEventListener('"+e+"', …) reacciona a "+es+".","addEventListener('"+e+"', …) reacts to "+en+"."),USE.js);
 });
});

/* JSX */
[2,3,4,5,6,7,8,9].forEach(a=>[3,5,10,20].forEach(b=>{
 num("jsx-expr-"+a+"-"+b,"jsx",1,"predict",L("¿Qué número se pinta?","What number renders?"),"<p>{"+a+" * "+b+"}</p>",a*b,L("Entre llaves manda JavaScript: "+a+"×"+b+"="+a*b+".","JavaScript rules inside braces: "+a+"×"+b+"="+a*b+"."),USE.jsx,[a+b,a*b+1,Number(""+a+b)]);
 inp("jsx-exprw-"+a+"-"+b,"jsx",2,"write",L("Escribe la expresión JSX que pinta puntos por "+a+" más "+b+" (con llaves).","Write the JSX expression rendering puntos times "+a+" plus "+b+" (with braces)."),"", ["{puntos*"+a+"+"+b+"}"],L("{puntos*"+a+"+"+b+"}: valor calculado dentro del marcado.","{puntos*"+a+"+"+b+"}: computed value inside markup."),USE.jsx);
}));
const JATTRS=[["class","className"],["for","htmlFor"],["tabindex","tabIndex"],["readonly","readOnly"],["maxlength","maxLength"],["onclick","onClick"],["onchange","onChange"],["onsubmit","onSubmit"],["colspan","colSpan"],["rowspan","rowSpan"],["autocomplete","autoComplete"],["autofocus","autoFocus"]];
JATTRS.forEach(([h,j],i)=>{
 mc("jsx-attr-"+h,"jsx",1,"choice",L("En JSX, ¿cómo se escribe el atributo HTML "+h+"?","In JSX, how do you write HTML's "+h+"?"),"",j,[h,j.toLowerCase(),h+"Name"].filter((x,k,a)=>a.indexOf(x)===k&&x!==j),L("JSX usa camelCase de JavaScript: "+j+".","JSX uses JavaScript camelCase: "+j+"."),USE.jsx);
 inp("jsx-attrf-"+h,"jsx",1,"fill",L("Completa el atributo JSX equivalente a "+h+".","Complete the JSX attribute for "+h+"."),"<div ___={valor} />",j,L(h+" en HTML es "+j+" en JSX.",h+" in HTML is "+j+" in JSX."),USE.jsx);
 mc("jsx-attre-"+h,"jsx",2,"error",L("Detecta el error JSX.","Spot the JSX error."),"<div "+h+"=\"x\">Hola</div>",L("Debe ser "+j,"It must be "+j),[L("Sobra el texto","The text is extra"),L("Falta cerrar con ;","A ; is missing"),L("div no existe en React","div does not exist in React")],L("React avisa en consola: usa "+j+".","React warns in console: use "+j+"."),USE.jsx);
});
[["background-color","backgroundColor"],["font-size","fontSize"],["border-radius","borderRadius"],["text-align","textAlign"],["margin-top","marginTop"],["padding-left","paddingLeft"],["line-height","lineHeight"],["justify-content","justifyContent"],["align-items","alignItems"],["max-width","maxWidth"],["box-shadow","boxShadow"],["letter-spacing","letterSpacing"]].forEach(([c,j])=>{
 mc("jsx-style-"+c,"jsx",2,"choice",L("En style={{…}}, ¿cómo va "+c+"?","In style={{…}}, how is "+c+" written?"),"",j,[c,"'"+c+"' sin comillas",j.toLowerCase()].filter(x=>x!==j),L("Las claves del objeto van en camelCase: "+j+".","Object keys are camelCase: "+j+"."),USE.jsx);
 inp("jsx-stylef-"+c,"jsx",2,"fill",L("Completa la clave de estilo para "+c+".","Complete the style key for "+c+"."),"style={{ ___: valor }}",j,L("Sin guiones: "+j+".","No dashes: "+j+"."),USE.jsx);
});
[0,1,3,7,12,20].forEach(n=>{
 [5,10].forEach(th=>{
  mc("jsx-cond-"+n+"-"+th,"jsx",2,"predict",L("¿Qué se pinta?","What renders?"),"const n="+n+";\n{n>="+th+" ? <b>Pro</b> : <span>Subiendo</span>}",n>=th?"Pro":"Subiendo",[n>=th?"Subiendo":"Pro","true",L("Nada","Nothing")],L(n+" >= "+th+" es "+(n>=th)+"; el ternario escoge esa pieza.",n+" >= "+th+" is "+(n>=th)+"; the ternary picks that piece."),USE.jsx);
 });
 bool("jsx-and-"+n,"jsx",2,L("¿Verdadero o falso? Con n="+n+", {n>0 && <p>Hay</p>} pinta el párrafo.","True or false? With n="+n+", {n>0 && <p>Hay</p>} renders the paragraph."),"",n>0,L("&& muestra solo si la izquierda es verdad; n>0 es "+(n>0)+".","&& shows only if the left is true; n>0 is "+(n>0)+"."),USE.jsx);
});
const COMPS=[["Tarjeta","titulo"],["Perfil","nombre"],["Precio","valor"],["Curso","nombre"],["Mensaje","texto"],["Boton","etiqueta"],["Avatar","nombre"],["Producto","nombre"],["Nota","valor"],["Nivel","valor"],["Chat","titulo"],["Panel","titulo"]];
COMPS.forEach(([c,p],i)=>{
 NAMES.slice(0,4).forEach((nm,j)=>{
  mc("jsx-prop-"+i+"-"+j,"jsx",2,"choice",L("¿Cómo pasas el texto «"+nm+"» a <"+c+">?","How do you pass the text “"+nm+"” to <"+c+">?"),"",'<'+c+' '+p+'="'+nm+'" />',['<'+c+' '+p+'='+nm+' />','<'+c.toLowerCase()+' '+p+'="'+nm+'" />','<'+c+' {'+p+'="'+nm+'"} />'],L("Texto entre comillas y componente con mayúscula.","Text in quotes, component capitalized."),USE.jsx);
 });
 [1,5,9,20].forEach(v=>{
  mc("jsx-propn-"+i+"-"+v,"jsx",2,"choice",L("¿Cómo pasas el número "+v+" como "+p+" a <"+c+">?","How do you pass number "+v+" as "+p+" to <"+c+">?"),"",'<'+c+' '+p+'={'+v+'} />',['<'+c+' '+p+'="'+v+'" />','<'+c+' '+p+'='+v+' />','<'+c+' '+p+'=('+v+') />'],L("Números entre llaves; comillas lo volverían texto.","Numbers in braces; quotes would make text."),USE.jsx);
 });
 mc("jsx-cap-"+i,"jsx",1,"error",L("Detecta el error.","Spot the error."),"function "+c+"(){…}\nreturn <"+c.toLowerCase()+" />;",L("El componente debe ir con mayúscula: <"+c+" />","Component must be capitalized: <"+c+" />"),[L("Falta un div","A div is missing"),L("Sobra return","return is extra"),L("Debe llevar class","It needs class")],L("Minúscula = etiqueta HTML desconocida; mayúscula = tu componente.","Lowercase = unknown HTML tag; capital = your component."),USE.jsx);
});
[["cursos","curso"],["mensajes","mensaje"],["productos","producto"],["tareas","tarea"],["usuarios","usuario"],["notas","nota"]].forEach(([xs,x],i)=>{
 [3,5,8,12].forEach(n=>{
  mc("jsx-map-"+i+"-"+n,"jsx",2,"choice",L("Con "+n+" "+xs+", ¿qué pinta la lista con identidad estable?","With "+n+" "+xs+", what renders the list with stable identity?"),"","{"+xs+".map("+x+"=><li key={"+x+".id}>{"+x+".nombre}</li>)}",["{"+xs+".map("+x+"=><li>{"+x+".nombre}</li>)}","{"+xs+".forEach("+x+"=><li key={"+x+".id}/>)}","<li>{"+xs+"}</li>"],L("map devuelve elementos y key={id} sigue cada fila.","map returns elements and key={id} tracks each row."),USE.jsx);
  num("jsx-mapn-"+i+"-"+n,"jsx",1,"predict",L("Si "+xs+" tiene "+n+" piezas, ¿cuántos <li> salen?","If "+xs+" has "+n+" pieces, how many <li> render?"),"{"+xs+".map("+x+"=><li key={"+x+".id}/>)}",n,L("Un elemento por dato: "+n+".","One element per datum: "+n+"."),USE.jsx,[n-1,n+1,1]);
 });
 ord("jsx-ord-"+i,"jsx",2,L("Ordena pintar la lista de "+xs+".","Order rendering the "+xs+" list."),["<ul>","{"+xs+".map("+x+" =>","<li key={"+x+".id}>{"+x+".nombre}</li>",")}","</ul>"],L("Contenedor, map, fila con key, cierre.","Container, map, keyed row, close."),USE.jsx);
});
[["guardar","guardar"],["borrar","borrar"],["enviar","enviar"],["abrir","abrir"],["cerrar","cerrar"],["sumar","sumar"]].forEach(([f],i)=>{
 [1,7,42].forEach(id=>{
  mc("jsx-ev-"+f+"-"+id,"jsx",2,"choice",L("¿Qué onClick llama "+f+"("+id+") solo al hacer clic?","Which onClick calls "+f+"("+id+") only on click?"),"","onClick={()=>"+f+"("+id+")} ",["onClick={"+f+"("+id+")}","onClick=\""+f+"("+id+")\"","onclick={()=>"+f+"("+id+")} "],L("La flecha guarda la llamada para después; sin ella se ejecuta al pintar.","The arrow saves the call for later; without it, it runs on render."),USE.jsx);
 });
});
/* React */
[0,1,5,10,20,50].forEach(init=>[1,2,3,5,10].forEach(clicks=>[1,2,5].forEach(step=>{
 num("react-st-"+init+"-"+clicks+"-"+step,"react",1,"predict",L("Empieza en "+init+" y hacen "+clicks+" clics que suman "+step+". ¿Qué se ve?","Starts at "+init+"; "+clicks+" clicks add "+step+" each. What shows?"),"const [n,setN]=useState("+init+");\nonClick={()=>setN(n=>n+"+step+")}",init+clicks*step,L(init+" + "+clicks+"×"+step+" = "+(init+clicks*step)+". Cada setN agenda una pintada nueva.",init+" + "+clicks+"×"+step+" = "+(init+clicks*step)+". Each setN schedules a new render."),USE.react,[init+step,init+clicks,init+clicks*step+step]);
})));
[0,5,10,100].forEach(init=>{
 num("react-fn3-"+init,"react",2,"predict",L("Tres actualizaciones funcionales seguidas. ¿Resultado?","Three functional updates in a row. Result?"),"const [n,setN]=useState("+init+");\nsetN(n=>n+1); setN(n=>n+1); setN(n=>n+1);",init+3,L("Cada función recibe el valor anterior real de la cola: +3.","Each function gets the real previous queued value: +3."),USE.react,[init+1,init,init+2]);
 num("react-stale-"+init,"react",3,"predict",L("Tres setN(n+1) en el mismo manejador. ¿Resultado?","Three setN(n+1) in one handler. Result?"),"const [n,setN]=useState("+init+");\nsetN(n+1); setN(n+1); setN(n+1);",init+1,L("n es la foto de esta pintada: las tres piden "+(init+1)+". Usa n=>n+1.","n is this render's photo: all three ask "+(init+1)+". Use n=>n+1."),USE.react,[init+3,init,init+2]);
});
[2,3,5,8,12,20].forEach(n=>{
 num("react-add-"+n,"react",2,"predict",L("Una lista de "+n+" y añades una sin mutar. ¿Tamaño nuevo?","A list of "+n+", you add one without mutating. New size?"),"setItems(xs=>[...xs,nuevo]);",n+1,L("Spread copia las "+n+" y suma la nueva: "+(n+1)+".","Spread copies "+n+" and adds the new one: "+(n+1)+"."),USE.react,[n,n+2,1]);
 num("react-del-"+n,"react",2,"predict",L("Borras por id una de "+n+" piezas con filter. ¿Quedan?","You delete one of "+n+" by id with filter. Left?"),"setItems(xs=>xs.filter(x=>x.id!==id));",n-1,L("filter conserva todas menos la del id: "+(n-1)+".","filter keeps all but that id: "+(n-1)+"."),USE.react,[n,n-2,0]);
 mc("react-mut-"+n,"react",2,"error",L("Detecta por qué no repinta (lista de "+n+").","Spot why it does not re-render (list of "+n+")."),"items.push(nuevo);\nsetItems(items);",L("Es la misma referencia mutada; React cree que nada cambió","Same mutated reference; React thinks nothing changed"),[L("push no existe en React","push does not exist in React"),L("Falta un div","A div is missing"),L("setItems solo acepta números","setItems only accepts numbers")],L("Crea copia: setItems(xs=>[...xs,nuevo]).","Make a copy: setItems(xs=>[...xs,nuevo])."),USE.react);
});
NAMES.forEach((nm,i)=>{
 mc("react-ctrl-"+i,"react",2,"choice",L("El campo debe mostrar «"+nm+"» desde el estado y dejar escribir. ¿Cuál?","The field must show “"+nm+"” from state and allow typing. Which?"),"","<input value={texto} onChange={e=>setTexto(e.target.value)} />",["<input value={texto} />","<input defaultValue={texto} onClick={setTexto} />","<input texto={texto} />"],L("value + onChange: el estado manda y cada tecla lo actualiza.","value + onChange: state rules, each key updates it."),USE.react);
 ord("react-data-"+i,"react",3,L("Ordena cargar y pintar el perfil de "+nm+".","Order loading and rendering "+nm+"'s profile."),["useState: cargando=true","useEffect: pedir datos","guardar datos o error","pintar según el estado"],L("Cargando, petición, resultado honesto, pantalla.","Loading, request, honest result, screen."),USE.react);
});
[["id","cambia el id","id changes"],["tema","cambia el tema","theme changes"],["usuario","cambia el usuario","user changes"],["pagina","cambia la página","page changes"]].forEach(([d,es,en],i)=>{
 mc("react-eff-"+d,"react",2,"choice",L("¿Cuándo se repite este efecto?","When does this effect repeat?"),"useEffect(()=>{ cargar(); },["+d+"]);",L("Al montar y cuando "+es,"On mount and when "+en),[L("En cada tecla siempre","On every key always"),L("Nunca","Never"),L("Solo al cerrar","Only on close")],L("Las dependencias son la lista de «vuelve si esto cambia».","Dependencies are the “rerun if this changes” list."),USE.react);
 bool("react-eff0-"+d,"react",2,L("¿Verdadero o falso? useEffect(fn,[]) corre una vez al montar (sin contar modo estricto de desarrollo).","True or false? useEffect(fn,[]) runs once on mount (aside from dev strict mode)."),"// "+d,true,L("Sin dependencias que cambien, no hay razón para repetir.","No changing dependencies, no reason to repeat."),USE.react);
});
[1,2,3,4,5].forEach(a=>[1,2,3].forEach(b=>{
 num("react-red-"+a+"-"+b,"react",3,"predict",L("Carrito: "+a+" acciones «sumar» y "+b+" «restar» desde 10. ¿Total?","Cart: "+a+" “add” and "+b+" “remove” actions from 10. Total?"),"dispatch({type:'sumar'}) ×"+a+"\ndispatch({type:'restar'}) ×"+b,10+a-b,L("El reducer aplica cada acción en orden: 10+"+a+"−"+b+"="+(10+a-b)+".","Reducer applies each action in order: 10+"+a+"−"+b+"="+(10+a-b)+"."),USE.react,[10+a,10-b,10+a+b]);
}));
COMPS.forEach(([c,p],i)=>{
 [3,9,15,30].forEach(v=>{
  mc("react-prop-"+i+"-"+v,"react",1,"predict",L("¿Qué recibe "+c+" en "+p+"?","What does "+c+" receive in "+p+"?"),"function "+c+"({"+p+"}){…}\n<"+c+" "+p+"={"+v+"} />",String(v),["'"+v+"'","undefined",String(v+1)],L("Las llaves pasan el número "+v+" tal cual, de solo lectura.","Braces pass number "+v+" as-is, read-only."),USE.react);
 });
});

/* Supabase */
const TABLES=[["perfiles","nombre","profiles"],["mensajes","texto","messages"],["productos","nombre","products"],["pedidos","estado","orders"],["publicaciones","titulo","posts"],["comentarios","texto","comments"],["tareas","titulo","tasks"],["cursos","nombre","courses"]];
TABLES.forEach(([t,col,ten],i)=>{
 [5,10,20,50].forEach(n=>{
  mc("sb-q-"+t+"-"+n,"supabase",2,"choice",L("Lee "+n+" "+t+" recientes desde JS. ¿Cuál?","Read "+n+" recent "+ten+" from JS. Which?"),"","supabase.from('"+t+"').select('*').order('created_at',{ascending:false}).limit("+n+")",["supabase.from('"+t+"').limit("+n+").select('*')","supabase.select('"+t+"').limit("+n+")","supabase.from('"+t+"').select('*').limit('"+n+"')"],L("from → select → orden → límite: una frase que la API traduce a SQL.","from → select → order → limit: a sentence the API turns into SQL."),USE.supabase);
  mc("sb-sql-"+t+"-"+n,"supabase",1,"choice",L("En SQL, "+n+" "+t+" recientes:","In SQL, "+n+" recent "+ten+":"),"","select * from public."+t+" order by created_at desc limit "+n+";",["select * from public."+t+" limit "+n+" order by created_at;","get * from "+t+" limit "+n+";","select "+n+" from public."+t+";"],L("Qué, de dónde, en qué orden, cuántas: ese orden de cláusulas.","What, from where, what order, how many: that clause order."),USE.supabase);
  inp("sb-lim-"+t+"-"+n,"supabase",2,"write",L("Escribe solo el método que limita "+t+" a "+n+" filas (.…).","Write only the method limiting "+ten+" to "+n+" rows (.…)."),"",".limit("+n+")",L(".limit("+n+") evita traer la tabla entera al móvil.",".limit("+n+") avoids pulling the whole table to a phone."),USE.supabase);
 });
 mc("sb-eq-"+t,"supabase",2,"choice",L("Filtra "+t+" por id exacto.","Filter "+ten+" by exact id."),"",".eq('id', id)",[".where('id', id)",".id(id)",".filter(id)"],L("eq = igual a; también hay gt, lt, ilike e in.","eq = equal; there are also gt, lt, ilike and in."),USE.supabase);
 mc("sb-ins-"+t,"supabase",2,"choice",L("Crea una fila en "+t+" desde JS.","Create a row in "+ten+" from JS."),"","supabase.from('"+t+"').insert({"+col+": valor})",["supabase.from('"+t+"').add({"+col+": valor})","supabase.insert('"+t+"', valor)","supabase.from('"+t+"').select({"+col+": valor})"],L("insert recibe un objeto cuyas claves son columnas.","insert takes an object whose keys are columns."),USE.supabase);
 mc("sb-upd-"+t,"supabase",3,"error",L("Detecta el peligro.","Spot the danger."),"await supabase.from('"+t+"').update({"+col+": 'x'});",L("Sin filtro puede tocar todas las filas que RLS permita","Without a filter it may touch every row RLS allows"),[L("update no existe","update does not exist"),L("Falta un div","A div is missing"),L("Debe ir en mayúsculas","It must be uppercase")],L("Añade .eq('id',id): antes de escribir, di a quién.","Add .eq('id',id): before writing, say who."),USE.supabase);
 ord("sb-ord-"+t,"supabase",2,L("Ordena la consulta de "+t+".","Order the "+ten+" query."),["supabase",".from('"+t+"')",".select('id,"+col+"')",".order('created_at',{ascending:false})",".limit(20)"],L("Cliente, tabla, columnas, orden, límite.","Client, table, columns, order, limit."),USE.supabase);
 mc("sb-rls-"+t,"supabase",3,"choice",L("Política: cada quien lee solo sus "+t+". ¿Condición?","Policy: everyone reads only their "+ten+". Condition?"),"","auth.uid() = user_id",["true","auth.uid() is null","user_id = user_id"],L("auth.uid() es quien pide; igualarlo al dueño cierra la puerta.","auth.uid() is the asker; matching the owner locks the door."),USE.supabase);
 inp("sb-from-"+t,"supabase",1,"fill",L("Completa la tabla.","Complete the table."),"supabase.from('___').select('id,"+col+"')  // "+ten,t,L("from('"+t+"') escoge la tabla antes de pedir columnas.","from('"+t+"') chooses the table before columns."),USE.supabase);
});
[1,2,3,4,5,6,7,8].forEach(u=>[1,2,3,4,5,6,7,8].forEach(owner=>{
 bool("sb-owner-"+u+"-"+owner,"supabase",3,L("RLS: auth.uid() = user_id. Pide el usuario "+u+"; la fila es del "+owner+". ¿La ve?","RLS: auth.uid() = user_id. User "+u+" asks; row belongs to "+owner+". Visible?"),"",u===owner,L(u===owner?"Coinciden: la política deja pasar la fila.":"No coinciden: Postgres esconde la fila como si no existiera.",u===owner?"They match: policy lets the row through.":"No match: Postgres hides the row as if it did not exist."),USE.supabase);
}));
[10,20,30,50,80,100].forEach(th=>{
 const rows=[5,15,25,40,60,90,120,200];
 num("sb-count-"+th,"supabase",2,"predict",L("Precios: "+rows.join(", ")+". ¿Cuántas filas devuelve gt('precio',"+th+")?","Prices: "+rows.join(", ")+". How many rows does gt('precio',"+th+") return?"),"",rows.filter(x=>x>th).length,L("gt es estrictamente mayor que "+th+": quedan "+rows.filter(x=>x>th).length+".","gt is strictly greater than "+th+": "+rows.filter(x=>x>th).length+" remain."),USE.supabase,[rows.filter(x=>x>=th).length+1,rows.length,rows.filter(x=>x<th).length]);
 num("sb-countl-"+th,"supabase",2,"predict",L("Precios: "+rows.join(", ")+". ¿Cuántas devuelve lt('precio',"+th+")?","Prices: "+rows.join(", ")+". How many does lt('precio',"+th+") return?"),"",rows.filter(x=>x<th).length,L("lt es estrictamente menor que "+th+".","lt is strictly less than "+th+"."),USE.supabase,[rows.length,rows.filter(x=>x>th).length,rows.filter(x=>x<th).length+1]);
});
[["select","leer filas","read rows"],["insert","crear filas","create rows"],["update","cambiar filas","change rows"],["delete","borrar filas","delete rows"],["eq","filtrar por igualdad","filter by equality"],["gt","filtrar mayor que","filter greater than"],["ilike","buscar texto sin mayúsculas","case-insensitive text search"],["order","ordenar resultados","sort results"],["limit","cortar la cantidad","cap the amount"],["single","exigir una sola fila","require exactly one row"]].forEach(([m,es,en],i)=>{
 mc("sb-m-"+m,"supabase",1,"match",L("Relaciona: "+es,"Match: "+en),"","."+m+"()",[".select()",".insert()",".eq()",".limit()",".order()"].filter(x=>x!=="."+m+"()"),L("."+m+"() sirve para "+es+".","."+m+"() is for "+en+"."),USE.supabase);
 TABLES.slice(0,4).forEach(([t],j)=>{
  inp("sb-mf-"+m+"-"+t,"supabase",2,"fill",L("Completa el método para "+es+" en "+t+".","Complete the method to "+en+" in "+t+"."),"supabase.from('"+t+"').___(…)",m,L("."+m+"() — "+es+".","."+m+"() — "+en+"."),USE.supabase);
 });
});
[["auth","usuarios y sesiones","users and sessions"],["storage","archivos y fotos","files and photos"],["realtime","cambios al instante","instant changes"],["postgres","la base de datos SQL","the SQL database"],["rls","seguridad por fila","row security"]].forEach(([k,es,en])=>{
 mc("sb-part-"+k,"supabase",1,"match",L("¿Qué parte de Supabase da "+es+"?","Which Supabase part gives "+en+"?"),"",k,["auth","storage","realtime","postgres","rls"].filter(x=>x!==k),L(k+": "+es+". Juntas forman el backend completo.",k+": "+en+". Together they form the full backend."),USE.supabase);
});
/* Más volumen honesto: cálculos y patrones que se repiten en trabajo real */
[3,4,5,6,7,8,9,11,12,15].forEach(a=>[2,4,5,10,25].forEach(b=>{
 num("js-price-"+a+"-"+b,"js",2,"predict",L(a+" artículos de "+b+" € con envío de 5 €. ¿Total?",""+a+" items at €"+b+" plus €5 shipping. Total?"),"const total="+a+"*"+b+"+5;",a*b+5,L(a+"×"+b+"+5 = "+(a*b+5)+". Multiplicar antes que sumar, como en la tienda.",a+"×"+b+"+5 = "+(a*b+5)+". Multiply before adding, like in a shop."),USE.js,[a*(b+5),a*b,a+b+5]);
 num("css-cols-"+a+"-"+b,"css",2,"predict",L("Rejilla: "+a+" columnas de "+(b*10)+"px y gap 10px. ¿Ancho total (px)?","Grid: "+a+" columns of "+(b*10)+"px, 10px gap. Total width (px)?"),"",a*b*10+(a-1)*10,L(a+" columnas y "+(a-1)+" huecos: "+(a*b*10)+" + "+((a-1)*10)+" = "+(a*b*10+(a-1)*10)+".",a+" columns and "+(a-1)+" gaps: "+(a*b*10)+" + "+((a-1)*10)+" = "+(a*b*10+(a-1)*10)+"."),USE.css,[a*b*10+a*10,a*b*10,(a-1)*b*10]);
}));
[16,18,20,24,32].forEach(base=>[1,1.25,1.5,2,2.5,3].forEach(m=>{
 const v=base*m; if(!Number.isInteger(v))return;
 num("css-em-"+base+"-"+m,"css",2,"predict",L(m+"rem con raíz de "+base+"px son (px):",m+"rem with a "+base+"px root is (px):"),"",v,L(m+" × "+base+" = "+v+"px.",m+" × "+base+" = "+v+"px."),USE.css,[v+base,v-base,base+m*10].filter(x=>x>0));
}));
[2,3,4,5,6,8,10].forEach(n=>[15,30,45,60,90].forEach(min=>{
 num("js-min-"+n+"-"+min,"js",1,"predict",L(n+" clases de "+min+" minutos. ¿Minutos totales?",""+n+" lessons of "+min+" minutes. Total minutes?"),"const total="+n+"*"+min+";",n*min,L(n+"×"+min+" = "+(n*min)+".",n+"×"+min+" = "+(n*min)+"."),USE.js,[n+min,n*min+min,(n-1)*min]);
}));
TABLES.forEach(([t,col,ten])=>{
 [10,25,50,100].forEach(n=>[0,1,2,3].forEach(pg=>{
  mc("sb-page-"+t+"-"+n+"-"+pg,"supabase",3,"choice",L("Página "+(pg+1)+" de "+t+" de "+n+" en "+n+". ¿Rango?","Page "+(pg+1)+" of "+ten+", "+n+" per page. Range?"),"",".range("+(pg*n)+", "+(pg*n+n-1)+")",[".range("+pg+", "+n+")",".range("+(pg*n)+", "+(pg*n+n)+")",".limit("+(pg*n)+")"],L("range incluye ambos extremos: "+(pg*n)+" a "+(pg*n+n-1)+" son "+n+" filas.","range includes both ends: "+(pg*n)+" to "+(pg*n+n-1)+" is "+n+" rows."),USE.supabase);
 }));
});
[5,10,15,20,25,30,40,50].forEach(p=>[20,40,60,80,100,200].forEach(base=>{
 num("js-disc-"+p+"-"+base,"js",2,"predict",L("Precio "+base+" € con "+p+"% de descuento. ¿Pagas?","€"+base+" with "+p+"% off. You pay?"),"const final="+base+"*(1-"+p+"/100);",base*(1-p/100),L("Te quedas con el "+(100-p)+"%: "+base+" × "+(1-p/100)+" = "+(base*(1-p/100))+".","You keep "+(100-p)+"%: "+base+" × "+(1-p/100)+" = "+(base*(1-p/100))+"."),USE.js,[base*p/100,base-p,base+base*p/100]);
}));
[4,6,8,10,12,16,20,24].forEach(n=>{
 num("react-page-"+n,"react",2,"predict",L("100 piezas, "+n+" por página. ¿Páginas completas o no, en total?","100 pieces, "+n+" per page. Total pages?"),"Math.ceil(100/"+n+")",Math.ceil(100/n),L("ceil redondea hacia arriba porque la última página parcial también cuenta.","ceil rounds up because the partial last page counts."),USE.react,[Math.floor(100/n),Math.round(100/n)+1,n]);
 num("jsx-stars-"+n,"jsx",2,"predict",L("¿Cuántas estrellas pinta Array.from({length:"+n+"}) con map?","How many stars does Array.from({length:"+n+"}) with map render?"),"{Array.from({length:"+n+"}).map((_,i)=><span key={i}>★</span>)}",n,L("length manda: "+n+" huecos, "+n+" estrellas.","length rules: "+n+" slots, "+n+" stars."),USE.jsx,[n-1,n+1,5].filter(x=>x!==n));
});

/* Volumen II: patrones reales por ruta */
[2,3,4,5,6,8,10,12].forEach(r=>[2,3,4,5,6].forEach(c=>{
 num("html-table-"+r+"-"+c,"html",1,"predict",L("Tabla de "+r+" filas de datos y "+c+" columnas. ¿Celdas <td>?","Table with "+r+" data rows and "+c+" columns. <td> cells?"),"",r*c,L(r+"×"+c+" = "+(r*c)+" celdas, más los <th> de cabecera.",r+"×"+c+" = "+(r*c)+" cells, plus header <th>."),USE.html,[r+c,(r+1)*c,r*c-c]);
}));
[320,480,640,800,1024,1280].forEach(w=>[[16,9],[4,3],[1,1],[3,2]].forEach(([a,b])=>{
 const h=w*b/a; if(!Number.isInteger(h))return;
 num("html-img-"+w+"-"+a+"x"+b,"html",2,"predict",L("Imagen "+a+":"+b+" de "+w+"px de ancho. ¿Alto para reservar espacio (px)?",""+a+":"+b+" image, "+w+"px wide. Height to reserve (px)?"),"",h,L(w+" × "+b+"÷"+a+" = "+h+". width y height evitan saltos al cargar.",w+" × "+b+"÷"+a+" = "+h+". width and height prevent load jumps."),USE.html,[w,h+40,Math.round(w*a/b)].filter(x=>x!==h));
}));
const FIELDS=[["correo","email","el correo","email"],["clave","password","la contraseña","password"],["edad","number","la edad","age"],["fecha","date","la fecha","date"],["telefono","tel","el teléfono","phone"],["sitio","url","el sitio web","website"],["hora","time","la hora","time"],["cantidad","number","la cantidad","quantity"],["foto","file","la foto","photo"],["buscar","search","la búsqueda","search"]];
FIELDS.forEach(([id,t,es,en],i)=>{
 mc("html-field-"+id,"html",2,"choice",L("Campo accesible para "+es+":","Accessible field for "+en+":"),"",'<label for="'+id+'">'+id+'</label><input id="'+id+'" type="'+t+'">',['<input placeholder="'+id+'" type="text">','<label>'+id+'</label><input type="'+t+'">','<div>'+id+'</div><input id="'+id+'">'],L("for e id se dan la mano; type=\""+t+"\" valida y da el teclado justo.","for and id shake hands; type=\""+t+"\" validates with the right keyboard."),USE.html);
 inp("html-fieldf-"+id,"html",2,"fill",L("Completa el for que apunta al campo "+id+".","Complete the for pointing to "+id+"."),'<label for="___">'+id+'</label><input id="'+id+'">',id,L("for debe copiar exactamente el id.","for must copy the id exactly."),USE.html);
 ord("html-fieldo-"+id,"html",1,L("Ordena el campo "+id+" dentro del formulario.","Order the "+id+" field in the form."),["<form>",'<label for="'+id+'">','<input id="'+id+'" type="'+t+'">',"<button>Enviar</button>","</form>"],L("Etiqueta, campo, acción.","Label, field, action."),USE.html);
});
["inicio","cursos","precios","equipo","contacto","preguntas","proyectos","ayuda"].forEach(s=>{
 mc("html-anchor-"+s,"html",1,"choice",L("Enlace a la sección #"+s+" de esta página:","Link to this page's #"+s+" section:"),"",'<a href="#'+s+'">'+s+"</a>",['<a href="/'+s+'">'+s+"</a>",'<a id="#'+s+'">'+s+"</a>",'<a href="'+s+'#">'+s+"</a>"],L("# busca un id dentro de la misma página.","# seeks an id within the same page."),USE.html);
 inp("html-anchorf-"+s,"html",1,"fill",L("Completa el id destino.","Complete the target id."),'<section id="___">  <!-- enlace: #'+s+" -->",s,L("El id sin #; el enlace lleva el #.","id without #; the link carries #."),USE.html);
});
[1,2,3,4,5,6].forEach(n=>{
 mc("html-h-"+n,"html",1,"choice",L("¿Qué etiqueta es el encabezado de nivel "+n+"?","Which tag is heading level "+n+"?"),"","<h"+n+">",["<h"+(n%6+1)+">","<p class=\"h"+n+"\">","<title>"],L("h1 manda; cada número mayor baja un piso en el índice.","h1 rules; each bigger number goes one floor down."),USE.html);
 bool("html-hv-"+n,"html",2,L("¿Verdadero o falso? Saltar de h"+n+" a h"+Math.min(6,n+2)+" sin nivel intermedio confunde el índice.","True or false? Jumping h"+n+" to h"+Math.min(6,n+2)+" with no middle level confuses the outline."),"",n<5,L(n<5?"Los niveles se bajan de uno en uno.":"h6 es el fondo: no hay salto mayor.",n<5?"Levels step down one at a time.":"h6 is the floor: no bigger jump."),USE.html);
});
[14,16,18,20,24].forEach(f=>[1.4,1.5,1.6,2].forEach(r=>{
 const v=Math.round(f*r*10)/10;
 mc("css-lh-"+f+"-"+r,"css",2,"predict",L("font-size "+f+"px y line-height "+r+". ¿Alto de línea (px)?","font-size "+f+"px, line-height "+r+". Line height (px)?"),"",String(v),[String(f),String(v+f),String(Math.round(f/r))],L(f+" × "+r+" = "+v+"px de aire por línea.",f+" × "+r+" = "+v+"px of air per line."),USE.css);
}));
[600,800,900,1200].forEach(w=>[[1,1],[1,2],[2,1],[1,3],[2,3],[3,1]].forEach(([a,b])=>{
 const u=w/(a+b); if(!Number.isInteger(u))return;
 num("css-fr-"+w+"-"+a+"-"+b,"css",3,"predict",L("Grid "+w+"px sin gap, columnas "+a+"fr "+b+"fr. ¿La primera (px)?",""+w+"px grid, no gap, "+a+"fr "+b+"fr columns. First one (px)?"),"",u*a,L("Cada fr vale "+u+"px; la primera toma "+a+": "+(u*a)+".","Each fr is "+u+"px; first takes "+a+": "+(u*a)+"."),USE.css,[u*b,w/2,u].filter(x=>x!==u*a));
}));
[100,200,300,400,600,800].forEach(w=>[10,20,40,80].forEach(x=>{
 num("css-calc-"+w+"-"+x,"css",2,"predict",L("¿Cuánto es calc(100% - "+x+"px) en un padre de "+w+"px?","What is calc(100% - "+x+"px) in a "+w+"px parent?"),"",w-x,L("100% = "+w+"px; menos "+x+" = "+(w-x)+". calc mezcla unidades con espacios alrededor del menos.","100% = "+w+"px; minus "+x+" = "+(w-x)+". calc mixes units, spaces around minus."),USE.css,[w+x,w,100-x].filter(v=>v>0));
}));
[0,.25,.5,.75,1].forEach(o=>{
 mc("css-op-"+o,"css",1,"predict",L("opacity:"+o+" significa…","opacity:"+o+" means…"),"",L((o*100)+"% visible",(o*100)+"% visible"),[L(((1-o)*100)+"% visible",((1-o)*100)+"% visible"),L("Invisible siempre","Always invisible"),L("Doble tamaño","Double size")].filter((x,i,a)=>x.es!==(o*100)+"% visible"),L("0 es fantasma, 1 es sólido; "+o+" queda en "+(o*100)+"%.","0 is ghost, 1 is solid; "+o+" is "+(o*100)+"%.") ,USE.css);
});
[0,10,25,40,55,70,85,100].forEach(s=>[50,70,90].forEach(th=>{
 mc("jsx-score-"+s+"-"+th,"jsx",2,"predict",L("¿Qué clase sale?","What class comes out?"),"const p="+s+";\n<span className={p>="+th+"?'ok':'sube'} />",s>=th?"ok":"sube",[s>=th?"sube":"ok","true","undefined"],L(s+" >= "+th+" es "+(s>=th)+"; así se colorean notas y estados.",s+" >= "+th+" is "+(s>=th)+"; that is how grades get colors."),USE.jsx);
}));
[3,5,8,10,15,20].forEach(n=>[1,2,3].forEach(k=>{
 num("jsx-filter-"+n+"-"+k,"jsx",3,"predict",L(n+" tareas, "+k+" hechas. ¿Filas si pintas solo pendientes?",""+n+" tasks, "+k+" done. Rows if you render pending only?"),"{tareas.filter(t=>!t.hecha).map(t=><li key={t.id}/>)}",n-k,L("filter primero ("+(n-k)+"), map después: el orden de las tuberías.","filter first ("+(n-k)+"), map later: pipeline order."),USE.jsx,[n,k,n+k]);
}));
[8,12,16,20,24,32,48].forEach(px=>{
 inp("jsx-pad-"+px,"jsx",2,"write",L("Escribe el style JSX con padding "+px+" (style={{…}}).","Write JSX style with padding "+px+" (style={{…}})."),"","style={{padding:"+px+"}}",L("Número en style = píxeles; doble llave, objeto.","Number in style = pixels; double braces, object."),USE.jsx);
});
COMPS.forEach(([c,p],i)=>{
 [2,4,6].forEach(n=>{
  num("jsx-kids-"+i+"-"+n,"jsx",2,"predict",L("<"+c+"> recibe "+n+" elementos dentro. ¿Cuántos children pinta si los muestra todos?","<"+c+"> receives "+n+" elements inside. Children rendered if it shows all?"),"function "+c+"({children}){return <section>{children}</section>}",n,L("children es exactamente lo que pusiste dentro: "+n+".","children is exactly what you put inside: "+n+"."),USE.jsx,[n-1,1,n+1]);
 });
});
[1,2,3,4,5,6,7,8,9,10].forEach(c=>{
 bool("react-toggle-"+c,"react",2,L("Un menú cerrado recibe "+c+" clics de alternar. ¿Termina abierto?","A closed menu gets "+c+" toggle clicks. Ends open?"),"setAbierto(a=>!a);",c%2===1,L("Impar abre, par vuelve: "+c+" es "+(c%2?"impar":"par")+".","Odd opens, even returns: "+c+" is "+(c%2?"odd":"even")+"."),USE.react);
});
[2,3,4,5,10].forEach(q=>[5,9,12,20,49].forEach(price=>{
 num("react-cart-"+q+"-"+price,"react",2,"predict",L("Carrito: "+q+" × "+price+" €. ¿Total que pinta el estado?","Cart: "+q+" × €"+price+". Total rendered from state?"),"items.reduce((s,i)=>s+i.precio*i.cantidad,0)",q*price,L("El total se calcula del estado, no se guarda aparte: "+(q*price)+".","Total is computed from state, not stored apart: "+(q*price)+"."),USE.react,[q+price,price,(q+1)*price]);
}));
[10,20,25,40,50].forEach(total=>[1,5,10,15,20].forEach(done=>{
 if(done>total)return;
 num("react-prog-"+total+"-"+done,"react",2,"predict",L(done+" de "+total+" lecciones. ¿Porcentaje de la barra?",""+done+" of "+total+" lessons. Bar percentage?"),"Math.round("+done+"/"+total+"*100)",Math.round(done/total*100),L(done+"÷"+total+"×100 = "+Math.round(done/total*100)+"%.",done+"÷"+total+"×100 = "+Math.round(done/total*100)+"%.") ,USE.react,[Math.round((total-done)/total*100),done,100].filter(x=>x!==Math.round(done/total*100)));
}));
NAMES.forEach((nm,i)=>{
 [1,2,3].forEach(n=>{
  ord("react-click-"+i+"-"+n,"react",2,L("Ordena el clic "+n+" de "+nm+" en «Guardar».","Order "+nm+"'s click "+n+" on “Save”."),["onClick se dispara","setEstado(nuevo)","React repinta","la pantalla muestra el cambio"],L("Evento, estado, pintada, ojos. Nunca al revés.","Event, state, render, eyes. Never backwards."),USE.react);
 });
});
TABLES.forEach(([t,col,ten])=>{
 [["eq","igual a","equal to"],["gt","mayor que","greater than"],["lt","menor que","less than"],["neq","distinto de","not equal to"]].forEach(([m,es,en])=>{
  mc("sb-f-"+t+"-"+m,"supabase",2,"choice",L("En "+t+", filtrar "+col+" "+es+" un valor:","In "+ten+", filter "+col+" "+en+" a value:"),"","."+m+"('"+col+"', valor)",[".eq('"+col+"', valor)",".gt('"+col+"', valor)",".lt('"+col+"', valor)",".neq('"+col+"', valor)"].filter(x=>!x.startsWith("."+m+"(")),L("."+m+"() es «"+es+"» en la API de Supabase.","."+m+"() is “"+en+"” in Supabase's API."),USE.supabase);
 });
 [["select","leer","read"],["insert","crear","create"],["update","cambiar","change"],["delete","borrar","delete"]].forEach(([op,es,en])=>{
  mc("sb-pol-"+t+"-"+op,"supabase",3,"choice",L("Política RLS para "+es+" "+t+" propios. ¿Operación?","RLS policy to "+en+" own "+ten+". Operation?"),"create policy \"propios\" on public."+t+" for ___ …",op,["select","insert","update","delete"].filter(x=>x!==op),L("Cada operación lleva su política: for "+op+".","Each operation gets its policy: for "+op+"."),USE.supabase);
 });
 [100,500,1000,5000].forEach(n=>{
  num("sb-limitn-"+t+"-"+n,"supabase",2,"predict",L(t+" tiene "+n+" filas y pides .limit(20). ¿Cuántas llegan como máximo?",""+ten+" has "+n+" rows; you ask .limit(20). At most how many arrive?"),"",20,L("El límite manda en el servidor: 20, no "+n+". Tu móvil lo agradece.","Limit rules on the server: 20, not "+n+". Phones thank you."),USE.supabase,[n,100,0]);
 });
});
[18,21,30,40,65].forEach(age=>{
 const rows=[12,17,18,25,35,50,70,90];
 num("sb-age-"+age,"supabase",2,"predict",L("Edades "+rows.join(", ")+". ¿Filas con gte('edad',"+age+")?","Ages "+rows.join(", ")+". Rows with gte('edad',"+age+")?"),"",rows.filter(x=>x>=age).length,L("gte incluye el "+age+": "+rows.filter(x=>x>=age).length+" filas.","gte includes "+age+": "+rows.filter(x=>x>=age).length+" rows."),USE.supabase,[rows.filter(x=>x>age).length,rows.length,rows.filter(x=>x<age).length].filter((x,i,a)=>x!==rows.filter(y=>y>=age).length));
});
[2,3,4,5,6,7,8,9].forEach(a=>[11,13,17,19,23].forEach(b=>{
 num("js-mix-"+a+"-"+b,"js",2,"predict",L("¿Qué devuelve?","What does it return?"),"("+a+" + "+b+") * 2 - "+a,(a+b)*2-a,L("Paréntesis primero: "+(a+b)+"×2−"+a+" = "+((a+b)*2-a)+".","Parentheses first: "+(a+b)+"×2−"+a+" = "+((a+b)*2-a)+"."),USE.js,[a+b*2-a,(a+b)*2,a*b]);
 inp("js-inc-"+a+"-"+b,"js",1,"fill",L("Completa para sumar "+a+" a puntos.","Complete to add "+a+" to puntos."),"puntos ___ "+a+";  // vale "+b+" al empezar","+=" ,L("+= suma y guarda en la misma variable.","+= adds and stores in the same variable."),USE.js);
}));
[320,375,414,768,1024,1440].forEach(w=>[2,3,4].forEach(c=>{
 const v=Math.floor(w/c);
 num("css-colw-"+w+"-"+c,"css",2,"predict",L("Pantalla "+w+"px, "+c+" columnas iguales sin gap. ¿Cada una, redondeando abajo?",""+w+"px screen, "+c+" equal columns, no gap. Each, rounded down?"),"grid-template-columns:repeat("+c+",1fr)",v,L(w+"÷"+c+" ≈ "+v+"px por columna.",w+"÷"+c+" ≈ "+v+"px per column."),USE.css,[v+c,w,Math.floor(w/(c+1))]);
}));

/* Volumen III: cuentas de interfaz y datos que aparecen a diario */
[2,3,4,5,6,7,8,10,12].forEach(n=>{
 num("html-nav-"+n,"html",1,"predict",L("Menú con "+n+" enlaces en lista. ¿Cuántos <li> y cuántos <a> en total?","Menu with "+n+" listed links. Total <li> plus <a>?"),"<nav><ul>…</ul></nav>",n*2,L(n+" <li> + "+n+" <a> = "+(n*2)+". La lista anuncia el menú al lector de pantalla.",n+" <li> + "+n+" <a> = "+(n*2)+". The list announces the menu to screen readers."),USE.html,[n,n+1,n*2+1]);
 num("css-space-"+n,"css",1,"predict",L("Escala de 4px: paso "+n+" son (px):","4px scale: step "+n+" is (px):"),"padding: calc(4px * "+n+");",n*4,L("Los sistemas pro usan múltiplos de 4: "+n+"×4="+(n*4)+".","Pro systems use multiples of 4: "+n+"×4="+(n*4)+"."),USE.css,[n*8,n+4,n*4+4]);
 num("react-xp-"+n,"react",2,"predict",L((n*137)+" XP, nivel cada 100. ¿Nivel (desde 0)?",""+(n*137)+" XP, level every 100. Level (from 0)?"),"Math.floor("+(n*137)+"/100)",Math.floor(n*137/100),L("floor corta el decimal: nivel "+Math.floor(n*137/100)+" y sobra XP para la barra.","floor cuts the decimal: level "+Math.floor(n*137/100)+", XP left for the bar."),USE.react,[Math.ceil(n*137/100),n,Math.floor(n*137/100)+2]);
});
[3,4,5,6].forEach(r=>[3,4,6,8].forEach(c=>{
 num("html-gal-"+r+"-"+c,"html",1,"predict",L("Galería de "+r+" filas × "+c+" fotos. ¿Cuántos alt debes escribir?","Gallery "+r+" rows × "+c+" photos. How many alts to write?"),"",r*c,L("Una por imagen: "+(r*c)+". Decorativas llevan alt=\"\" a propósito.","One per image: "+(r*c)+". Decorative ones get alt=\"\" on purpose."),USE.html,[r+c,r*c-c,c]);
}));
[1.2,2.5,3.7,4.4,5.5,7.9,9.1,12.6,19.5,24.4].forEach(x=>{
 num("js-floor-"+x,"js",1,"predict",L("¿Qué devuelve?","What does it return?"),"Math.floor("+x+")",Math.floor(x),L("floor baja al entero anterior: "+Math.floor(x)+".","floor goes to the previous integer: "+Math.floor(x)+"."),USE.js,[Math.ceil(x),Math.round(x)+1,Math.floor(x)-1].filter(v=>v!==Math.floor(x)));
 num("js-ceil-"+x,"js",1,"predict",L("¿Qué devuelve?","What does it return?"),"Math.ceil("+x+")",Math.ceil(x),L("ceil sube al entero siguiente: "+Math.ceil(x)+".","ceil goes to the next integer: "+Math.ceil(x)+"."),USE.js,[Math.floor(x),Math.ceil(x)+1,Math.floor(x)-1]);
 num("js-round-"+x,"js",1,"predict",L("¿Qué devuelve?","What does it return?"),"Math.round("+x+")",Math.round(x),L("round va al entero más cercano; .5 sube.","round goes nearest; .5 goes up."),USE.js,[Math.round(x)+1,Math.round(x)-1,Math.floor(x)+2].filter(v=>v!==Math.round(x)));
});
[3,7,12,18,25,40].forEach(a=>[5,9,15,22,31,50].forEach(b=>{
 if(a===b)return;
 num("js-max-"+a+"-"+b,"js",1,"predict",L("¿Qué devuelve?","What does it return?"),"Math.max("+a+","+b+","+Math.min(a,b)+")",Math.max(a,b),L("max se queda con el mayor: "+Math.max(a,b)+".","max keeps the largest: "+Math.max(a,b)+"."),USE.js,[Math.min(a,b),a+b,Math.max(a,b)+1]);
 num("js-minn-"+a+"-"+b,"js",1,"predict",L("¿Qué devuelve?","What does it return?"),"Math.min("+a+","+b+","+Math.max(a,b)+")",Math.min(a,b),L("min se queda con el menor: "+Math.min(a,b)+". Útil para topes de precio.","min keeps the smallest: "+Math.min(a,b)+". Handy for price caps."),USE.js,[Math.max(a,b),0,Math.min(a,b)+1]);
}));
WORDS.slice(0,12).forEach(w=>[2,3,4,5].forEach(n=>{
 num("js-rep-"+w+"-"+n,"js",2,"predict",L("¿Cuánto mide?","How long is it?"),"'"+w+"'.repeat("+n+").length",w.length*n,L(w.length+" letras × "+n+" = "+(w.length*n)+".",w.length+" letters × "+n+" = "+(w.length*n)+"."),USE.js,[w.length+n,w.length*(n-1),w.length*n+1]);
}));
[10,20,30,40,50,60,70,80,90].forEach(p=>{
 inp("jsx-bar-"+p,"jsx",2,"write",L("Escribe el style JSX de una barra al "+p+"% (style={{width:'…'}}).","Write JSX style for a "+p+"% bar (style={{width:'…'}})."),"",["style={{width:'"+p+"%'}}",'style={{width:"'+p+'%"}}'],L("El % va como texto dentro del objeto de estilo.","% goes as text inside the style object."),USE.jsx);
 num("react-bar-"+p,"react",1,"predict",L("Barra de 200px al "+p+"%. ¿Píxeles pintados?","200px bar at "+p+"%. Painted pixels?"),"style={{width: 200*"+p+"/100}}",200*p/100,L("200 × "+(p/100)+" = "+(200*p/100)+".","200 × "+(p/100)+" = "+(200*p/100)+"."),USE.react,[p,200-p,200]);
});
[5,10,20,25,50].forEach(per=>[60,120,250,500,1000].forEach(total=>{
 num("sb-pages-"+per+"-"+total,"supabase",3,"predict",L(total+" filas, "+per+" por página. ¿Páginas?",""+total+" rows, "+per+" per page. Pages?"),"Math.ceil("+total+"/"+per+")",Math.ceil(total/per),L("La última parcial cuenta: "+Math.ceil(total/per)+" páginas.","The partial last one counts: "+Math.ceil(total/per)+" pages."),USE.supabase,[Math.floor(total/per),per,Math.ceil(total/per)+1].filter(x=>x!==Math.ceil(total/per)));
 [0,1,2,4].forEach(pg=>{
  num("sb-off-"+per+"-"+total+"-"+pg,"supabase",3,"predict",L("Página "+(pg+1)+" de "+per+" (de "+total+"). ¿Offset SQL?","Page "+(pg+1)+" of "+per+" (of "+total+"). SQL offset?"),"limit "+per+" offset ___",pg*per,L("Saltas "+pg+" páginas enteras: "+pg+"×"+per+"="+(pg*per)+".","Skip "+pg+" full pages: "+pg+"×"+per+"="+(pg*per)+"."),USE.supabase,[pg*per+per,pg,per].filter(x=>x!==pg*per));
 });
}));
[1,2,5,10,25].forEach(mb=>{
 num("sb-file-"+mb,"supabase",2,"predict",L("Un archivo de "+mb+" MB en Storage son ¿cuántos KB (×1000)?","A "+mb+" MB Storage file is how many KB (×1000)?"),"",mb*1000,L(mb+"×1000 = "+(mb*1000)+" KB. Vigila la cuota gratuita.",mb+"×1000 = "+(mb*1000)+" KB. Watch the free quota."),USE.supabase,[mb*100,mb*1024+1000,mb]);
});
[30,45,60,90,120,180,300,600].forEach(s=>{
 num("react-timer-"+s,"react",2,"predict",L(s+" segundos de examen. ¿Minutos enteros?",""+s+" exam seconds. Whole minutes?"),"Math.floor("+s+"/60)",Math.floor(s/60),L(s+"÷60 y floor = "+Math.floor(s/60)+" min; el resto son los segundos.",s+"÷60 floored = "+Math.floor(s/60)+" min; remainder is seconds."),USE.react,[Math.ceil(s/60),s/10,Math.floor(s/60)+2].filter(x=>x!==Math.floor(s/60)));
 num("react-timers-"+s,"react",2,"predict",L(s+" segundos. ¿Segundos que sobran tras los minutos?",""+s+" seconds. Seconds left after minutes?"),s+" % 60",s%60,L("% 60 da el resto del reloj: "+(s%60)+".","% 60 gives the clock remainder: "+(s%60)+"."),USE.react,[60-(s%60),Math.floor(s/60),(s%60)+5].filter(x=>x!==s%60&&x>=0));
});
[6,8,10,12,15,20].forEach(n=>[2,3,4].forEach(k=>{
 num("jsx-badge-"+n+"-"+k,"jsx",2,"predict",L(n+" avisos, lees "+k+". ¿Qué pinta la insignia?",""+n+" notices, you read "+k+". Badge shows?"),"{avisos.filter(a=>!a.leido).length}",n-k,L("La insignia se deriva de los datos: "+n+"−"+k+"="+(n-k)+".","Badge derives from data: "+n+"−"+k+"="+(n-k)+"."),USE.jsx,[n,k,n+k]);
}));
[12,14,16,18,20,24,28,32,40,48].forEach(f=>{
 mc("css-fw-"+f,"css",1,"choice",L("Texto de "+f+"px en negrita fuerte. ¿font-weight típico?",""+f+"px strong bold text. Typical font-weight?"),"","700",["400","100","1000px"],L("400 normal, 700 negrita: el peso no lleva unidad.","400 normal, 700 bold: weight has no unit."),USE.css);
});
TABLES.forEach(([t,col,ten])=>{
 [3,7,15].forEach(n=>{
  ord("sb-rlsord-"+t+"-"+n,"supabase",3,L("Ordena proteger "+t+" (paso a paso, intento "+n+").","Order protecting "+ten+" (step by step, attempt "+n+")."),["crear la tabla con user_id","activar row level security","crear políticas por operación","probar como dueño y como otro"],L("Tabla, RLS, políticas y prueba con dos usuarios.","Table, RLS, policies, test with two users."),USE.supabase);
 });
});
[4,5,6,7,8,9,10,12].forEach(a=>[6,8,10,14,20].forEach(b=>{
 num("js-avg-"+a+"-"+b,"js",2,"predict",L("Media de "+a+" y "+b+" (puede llevar .5):","Average of "+a+" and "+b+" (may have .5):"),"("+a+"+"+b+")/2",(a+b)/2,L("Suma y divide entre dos: "+((a+b)/2)+".","Add and divide by two: "+((a+b)/2)+"."),USE.js,[a+b,Math.max(a,b),(a+b)/2+1]);
}));
[1,2,3,4,5,6].forEach(cols=>[240,280,320].forEach(min=>{
 num("css-fit-"+cols+"-"+min,"css",3,"predict",L("Tarjetas de mínimo "+min+"px: ¿ancho para que quepan "+cols+" sin gap?","Cards min "+min+"px: width to fit "+cols+" with no gap?"),"repeat(auto-fit,minmax("+min+"px,1fr))",cols*min,L(cols+"×"+min+" = "+(cols*min)+"px; auto-fit añade columnas al crecer.",cols+"×"+min+" = "+(cols*min)+"px; auto-fit adds columns as it grows."),USE.css,[(cols+1)*min,cols*min-min,min]);
}));

[0,3,7,15,30,80].forEach(init=>[2,4,6,8].forEach(c=>[3,4,10].forEach(s=>{
 num("react-st2-"+init+"-"+c+"-"+s,"react",1,"predict",L("Puntos desde "+init+": "+c+" aciertos de "+s+" XP. ¿Total en pantalla?","Points from "+init+": "+c+" correct answers at "+s+" XP. Screen total?"),"setXp(x=>x+"+s+"); // ×"+c,init+c*s,L(init+" + "+c+"×"+s+" = "+(init+c*s)+".",init+" + "+c+"×"+s+" = "+(init+c*s)+"."),USE.react,[init+s,init+c*s+s,init+c]);
})));
[2,3,4,5,6,8].forEach(n=>[10,15,20,30].forEach(p=>{
 num("jsx-total-"+n+"-"+p,"jsx",2,"predict",L("¿Qué total pinta la lista de "+n+" piezas de "+p+" €?","What total does a list of "+n+" pieces at €"+p+" render?"),"{items.reduce((s,i)=>s+i.precio,0)} €",n*p,L("reduce suma antes de pintar: "+n+"×"+p+"="+(n*p)+".","reduce sums before rendering: "+n+"×"+p+"="+(n*p)+"."),USE.jsx,[n+p,p,(n+1)*p]);
}));
[5,8,10,12,15,20].forEach(n=>{
 num("html-opts-"+n,"html",1,"predict",L("Un select con "+n+" países más «Elige…». ¿Cuántos <option>?","A select with "+n+" countries plus “Choose…”. How many <option>?"),"",n+1,L(n+" reales + la guía = "+(n+1)+". La guía suele ir disabled selected.",n+" real + the guide = "+(n+1)+". The guide is usually disabled selected."),USE.html,[n,n+2,1]);
 [2,3,4].forEach(k=>{
  num("sb-join-"+n+"-"+k,"supabase",3,"predict",L(n+" publicaciones, cada una con "+k+" comentarios. ¿Comentarios en total?",""+n+" posts, each with "+k+" comments. Total comments?"),"select count(*) from comentarios;",n*k,L(n+"×"+k+" = "+(n*k)+"; la relación vive en publicacion_id.",n+"×"+k+" = "+(n*k)+"; the relationship lives in publicacion_id."),USE.supabase,[n+k,n,(n+1)*k]);
 });
});
[16,20,24,32,40,64].forEach(s=>[2,3,4].forEach(n=>{
 num("css-icon-"+s+"-"+n,"css",1,"predict",L(n+" iconos de "+s+"px con gap 8px. ¿Ancho de la fila?",""+n+" icons of "+s+"px, 8px gap. Row width?"),"",n*s+(n-1)*8,L(n+" iconos y "+(n-1)+" huecos: "+(n*s+(n-1)*8)+"px.",n+" icons and "+(n-1)+" gaps: "+(n*s+(n-1)*8)+"px."),USE.css,[n*s+n*8,n*s,n*s+8]);
}));
[3,6,9,12,15].forEach(n=>{
 inp("js-lenw-"+n,"js",2,"write",L("Escribe la condición de que lista tenga más de "+n+" piezas.","Write the condition that lista has more than "+n+" pieces."),"",["lista.length>"+n],L("lista.length>"+n+": length primero, comparación después.","lista.length>"+n+": length first, comparison next."),USE.js);
});

[2,3,4,5,6,7,8,9,10,11].forEach(a=>[12,15,18,21].forEach(b=>{
 num("js-sum2-"+a+"-"+b,"js",1,"predict",L("¿Qué imprime el carrito?","What does the cart print?"),"const a="+a+", b="+b+";\nconsole.log(a+b+a);",a+b+a,L(a+"+"+b+"+"+a+" = "+(a+b+a)+".",a+"+"+b+"+"+a+" = "+(a+b+a)+"."),USE.js,[a+b,b+a*3,a*b]);
}));
[7,14,21,28,35].forEach(d=>{
 num("react-weeks-"+d,"react",1,"predict",L("Racha de "+d+" días. ¿Semanas completas?",""+d+"-day streak. Full weeks?"),"Math.floor("+d+"/7)",d/7,L(d+"÷7 = "+(d/7)+" semanas de racha.",d+"÷7 = "+(d/7)+" streak weeks."),USE.react,[d/7+1,d,7]);
});
[200,300,400,500].forEach(w=>[20,40,60].forEach(p=>{
 num("css-hero-"+w+"-"+p,"css",2,"predict",L("Hero de "+w+"px de alto, título al "+p+"% desde arriba. ¿Píxeles?",""+w+"px hero, title at "+p+"% from top. Pixels?"),"top:"+p+"%",w*p/100,L(w+" × "+(p/100)+" = "+(w*p/100)+"px.",w+" × "+(p/100)+" = "+(w*p/100)+"px."),USE.css,[p,w-p,w]);
}));
TABLES.forEach(([t,col,ten])=>{
 [10,30,100].forEach(n=>{
  mc("sb-countq-"+t+"-"+n,"supabase",3,"choice",L("Contar "+t+" sin traer las "+n+" filas:","Count "+ten+" without fetching "+n+" rows:"),"","supabase.from('"+t+"').select('*',{count:'exact',head:true})",["supabase.from('"+t+"').select('*').limit("+n+")","supabase.count('"+t+"')","supabase.from('"+t+"').length"],L("head:true pide solo el número, no los datos.","head:true asks only for the number, not data."),USE.supabase);
 });
});
Object.assign(USE,{xml:L("En sitios reales esto alimenta sitemaps, feeds, SVG e intercambio de datos.","In real sites this powers sitemaps, feeds, SVG and data exchange."),
mjs:L("En proyectos Node reales los módulos separan lógica, datos y herramientas.","In real Node projects modules separate logic, data and tools."),
git:L("En trabajo real Git guarda la historia y GitHub coordina revisión y despliegue.","In real work Git keeps history and GitHub coordinates review and deployment."),
brevo:L("En apps reales Brevo envía correo transaccional desde el servidor, con secretos en el entorno.","In real apps Brevo sends transactional email from the server, with secrets in the environment.")});
/* ---- Expansión de prácticas: más de 5.000 nuevas ---- */
/* CódigoVivo v2a — casos de producción: depurar, elegir, proteger, refactorizar y decidir.
   Fragmento para insertar tras los helpers mc/num/inp/ord/bool y USE. IIFE: sin nombres nuevos en el host. */
(()=>{let _c=0;const id=p=>"v2a-"+p+"-"+(++_c),pk=(a,i,os)=>os.map(o=>a[(i+o)%a.length]),cap=s=>s[0].toUpperCase()+s.slice(1);
/* [appES,appEN,variable,registroES,registroEN] */
const A=[["la clínica dental","the dental clinic","citas","una cita","an appointment"],["la panadería del barrio","the neighborhood bakery","pedidos","un pedido","an order"],["la biblioteca municipal","the public library","prestamos","un préstamo","a loan"],["el gimnasio","the gym","reservas","una reserva","a booking"],["el refugio de animales","the animal shelter","adopciones","una adopción","an adoption"],["el taller de bicicletas","the bike workshop","reparaciones","una reparación","a repair"],["la escuela de música","the music school","clases","una clase","a class"],["el mercado local","the local market","productos","un producto","a product"],["el hotel familiar","the family hotel","estancias","una estancia","a stay"],["la farmacia","the pharmacy","recetas","una receta","a prescription"],["el museo","the museum","entradas","una entrada","a ticket"],["la cooperativa agrícola","the farm cooperative","cosechas","una cosecha","a harvest"]];

/* ================= HTML: formularios y páginas en producción ================= */
const F=[["correo","email","recibir un correo con validación nativa","receive an email with native validation"],["clave","password","recibir una contraseña oculta al teclear","receive a password hidden while typing"],["telefono","tel","recibir un teléfono con teclado telefónico","receive a phone number with a phone keypad"],["fecha","date","elegir un día concreto en un calendario","pick a specific day in a calendar"],["hora","time","elegir una hora del día","pick a time of day"],["cantidad","number","teclear una cantidad exacta desde 1","type an exact quantity starting at 1"],["sitio","url","recibir una dirección web completa","receive a full web address"],["adjunto","file","subir un archivo del dispositivo","upload a file from the device"],["busqueda","search","teclear un término de búsqueda","type a search term"],["colorMarca","color","elegir un color con el selector del sistema","pick a color with the system picker"],["volumen","range","deslizar un volumen entre 0 y 100","slide a volume between 0 and 100"],["avisos","checkbox","activar o desactivar los avisos","turn notifications on or off"],["plan","radio","elegir un solo plan entre opciones del mismo grupo","choose one plan among options in the same group"],["vencimiento","month","elegir mes y año, sin día","pick a month and year, with no day"]];
F.forEach((f,i)=>A.slice(0,6).forEach(a=>mc(id("html-mejor"),"html",2,"best",
 L(`Revisión de formulario en ${a[0]}: para gestionar ${a[3]} hace falta ${f[2]}. ¿Qué control conviene?`,`Form review at ${a[1]}: managing ${a[4]} requires a way to ${f[3]}. Which control fits?`),"",
 `<input type="${f[1]}" name="${f[0]}">`,pk(F,i,[3,6,9]).map(o=>`<input type="${o[1]}" name="${f[0]}">`),
 L(`type="${f[1]}" le dice al navegador el dato exacto y activa su teclado y validación nativos.`,`type="${f[1]}" tells the browser the exact data and enables its native keyboard and validation.`),USE.html)));
F.forEach((f,i)=>A.slice(6).forEach(a=>{const x=f[0]+"-"+a[2];mc(id("html-depurar"),"html",2,"debug",
 L(`Fallo de accesibilidad en ${a[0]}: tocar la etiqueta de ${a[3]} no enfoca el campo. ¿Cuál es la causa?`,`Accessibility bug at ${a[1]}: tapping the label for ${a[4]} does not focus the field. What causes it?`),
 `<label for="${x}-campo">${cap(f[0])}</label>\n<input id="${x}" type="${f[1]}">`,
 L(`for="${x}-campo" no coincide con id="${x}"`,`for="${x}-campo" does not match id="${x}"`),
 [L("El input necesita una clase CSS","The input needs a CSS class"),L("La etiqueta debe ir después del campo","The label must come after the field"),L(`type="${f[1]}" impide el foco`,`type="${f[1]}" prevents focus`)],
 L("label e input se unen por valores idénticos de for e id; una letra distinta rompe el enlace y el nombre accesible.","Label and input connect through identical for and id values; one different character breaks the link and the accessible name."),USE.html)}));
const AC=[["nombre","name","text","el nombre completo","the full name"],["correo","email","email","el correo","the email"],["usuario","username","text","el nombre de usuario","the username"],["claveNueva","new-password","password","una contraseña nueva que el gestor puede generar","a new password a manager may generate"],["claveActual","current-password","password","la contraseña actual al iniciar sesión","the current password when signing in"],["telefono","tel","tel","el teléfono","the phone"],["direccion","street-address","text","la dirección postal","the street address"],["ciudad","address-level2","text","la ciudad","the city"],["codigoPostal","postal-code","text","el código postal","the postal code"],["pais","country-name","text","el país","the country"],["nacimiento","bday","date","la fecha de nacimiento","the birth date"],["empresa","organization","text","la empresa u organización","the company or organization"]];
AC.forEach(f=>A.slice(2,8).forEach(a=>inp(id("html-escribir"),"html",2,"write",
 L(`Alta rápida en ${a[0]}: escribe solo el atributo autocomplete completo para que el navegador rellene ${f[3]}.`,`Fast sign-up at ${a[1]}: write only the full autocomplete attribute so the browser fills ${f[4]}.`),
 `<input id="${f[0]}-${a[2]}" type="${f[2]}" ___>`,`autocomplete="${f[1]}"`,
 L(`El token estándar es ${f[1]}; adivinar por el id falla, declararlo no.`,`The standard token is ${f[1]}; guessing from the id fails, declaring it does not.`),USE.html)));
const RG=[["nav","menu-principal","los enlaces principales del sitio","the site's main links"],["main","contenido","el contenido único de esta página","this page's unique content"],["header","cabecera","la cabecera con marca y título del sitio","the header with the site brand and title"],["footer","pie","el pie con legal y contacto","the footer with legal and contact info"],["aside","complementario","una barra complementaria al contenido","a sidebar complementary to the content"],["article","ficha","una ficha independiente que se entiende sola","a self-contained card that makes sense alone"],["figure","foto","una foto junto a su pie de foto","a photo together with its caption"],["details","preguntas","preguntas que se despliegan al tocarlas","questions that expand when tapped"],["table","datos","datos en filas y columnas con encabezados","data in rows and columns with headers"],["address","contacto","los datos de contacto del negocio","the business contact details"]];
RG.forEach((r,i)=>A.slice(0,8).forEach(a=>mc(id("html-caso"),"html",1,"scenario",
 L(`Caso real: la página nueva de ${a[0]} necesita ${r[2]}. ¿Qué elemento lo nombra?`,`Real case: the new page for ${a[1]} needs ${r[3]}. Which element names it?`),"",
 "<"+r[0]+">",pk(RG,i,[3,6,8]).map(o=>"<"+o[0]+">"),
 L(`<${r[0]}> da ese significado a buscadores y lectores de pantalla sin depender del CSS.`,`<${r[0]}> gives that meaning to search engines and screen readers without relying on CSS.`),USE.html)));
RG.forEach((r,i)=>A.slice(6).forEach(a=>mc(id("html-refactor"),"html",2,"refactor",
 L(`Limpieza en ${a[0]}: este div en realidad contiene ${r[2]}. ¿Cuál es la refactorización semántica?`,`Cleanup at ${a[1]}: this div actually contains ${r[3]}. What is the semantic refactor?`),
 `<div class="${r[1]}-${a[2]}">…</div>`,`<${r[0]} class="${r[1]}-${a[2]}">…</${r[0]}>`,
 pk(RG,i,[4,7,9]).map(o=>`<${o[0]} class="${r[1]}-${a[2]}">…</${o[0]}>`),
 L("La clase puede quedarse para el estilo; lo que cambia es el significado que anuncia la etiqueta.","The class can stay for styling; what changes is the meaning the tag announces."),USE.html)));
const EXT=[["mapas","el mapa externo","the external map"],["pagos","la pasarela de pago","the payment gateway"],["banco","el banco","the bank"],["video","la plataforma de video","the video platform"],["documentacion","la documentación","the documentation"],["red-social","la red social","the social network"],["reservas","el portal de reservas","the booking portal"],["soporte","el soporte externo","external support"],["encuestas","la encuesta externa","the external survey"],["entregas","el seguimiento de entregas","delivery tracking"],["correo","el correo web","webmail"],["formularios","el formulario externo","the external form"]];
EXT.forEach(e=>A.slice(3,9).forEach(a=>{const u="https://ejemplo.com/"+e[0]+"?desde="+a[2];mc(id("html-seguro"),"html",3,"security",
 L(`En ${a[0]}, el enlace a ${e[1]} debe abrir en otra pestaña sin enviar el referente ni dar acceso a window.opener. ¿Qué marcado?`,`At ${a[1]}, the link to ${e[2]} must open in a new tab without sending the referrer or granting window.opener access. Which markup?`),"",
 `<a href="${u}" target="_blank" rel="noopener noreferrer">Abrir</a>`,
 [`<a href="${u}" target="_blank">Abrir</a>`,`<a href="${u}" target="_blank" rel="opener">Abrir</a>`,`<a href="${u}" target="_self" rel="stylesheet">Abrir</a>`],
 L("noopener corta window.opener y noreferrer además oculta de qué página venías.","noopener cuts window.opener and noreferrer also hides which page you came from."),USE.html)}));
[3,5,8,10,12,15,20,25].forEach((r,ri)=>[2,3,4,5,6,7,8,9].forEach((c,ci)=>{const a=A[(ri*3+ci)%12];
 num(id("html-tabla"),"html",1,"predict",L(`Panel de ${a[0]}: una tabla de ${a[2]} tiene ${c} encabezados th y ${r} filas de datos con ${c} celdas td cada una. ¿Celdas en total?`,`Dashboard at ${a[1]}: a table of ${a[2]} has ${c} th headers and ${r} data rows with ${c} td cells each. Total cells?`),"",(r+1)*c,
 L(`La fila de encabezados también cuenta: (${r}+1) × ${c} = ${(r+1)*c}.`,`The header row counts too: (${r}+1) × ${c} = ${(r+1)*c}.`),USE.html,[r*c,r+c,(r+1)*(c+1)])}));

/* ================= CSS: diseño que no se rompe ================= */
const CC=[["tarjeta","la tarjeta","the card"],["panel","el panel","the panel"],["menu","el menú","the menu"],["galeria","la galería","the gallery"],["formulario","el formulario","the form"],["tabla","la tabla","the table"],["cabecera","la cabecera","the header"],["perfil","el perfil","the profile"],["resumen","el resumen","the summary"],["carrito","el carrito","the cart"],["calendario","el calendario","the calendar"],["mensajes","la lista de mensajes","the message list"]];
CC.forEach(c=>[320,360,390,414,480,560].forEach(w=>mc(id("css-depurar"),"css",3,"debug",
 L(`En una pantalla de ${w}px, ${c[1]} desborda porque un enlace larguísimo no deja encoger al hijo flex. ¿Qué arreglo lo resuelve?`,`On a ${w}px screen, ${c[2]} overflows because a very long link will not let the flex child shrink. Which fix works?`),
 `.${c[0]}{display:flex;width:${w}px}\n.${c[0]} p{flex:1}`,
 `.${c[0]} p{min-width:0;overflow-wrap:anywhere}`,
 [`.${c[0]} p{z-index:99}`,`.${c[0]}{width:200%}`,`.${c[0]} p{position:fixed}`],
 L("Un hijo flex no baja de su contenido hasta darle min-width:0; overflow-wrap parte la palabra larga.","A flex child will not shrink below its content until min-width:0; overflow-wrap breaks the long word."),USE.css)));
CC.forEach((c,i)=>A.slice(0,6).forEach((a,j)=>{const w=840+i*60+j*35;mc(id("css-mejor"),"css",2,"best",
 L(`Foto de ${w}px dentro de ${c[1]} de ${a[0]}: debe llenar el ancho disponible sin deformarse. ¿Qué CSS conviene?`,`A ${w}px photo inside ${c[2]} at ${a[1]} must fill the available width without distortion. Which CSS fits?`),"",
 `.${c[0]} img{width:100%;height:auto;display:block}`,
 [`.${c[0]} img{width:${w}px;height:auto}`,`.${c[0]} img{width:100%;height:${Math.round(w/3)}px}`,`.${c[0]} img{max-width:none}`],
 L("width:100% sigue al contenedor y height:auto conserva la proporción original.","width:100% follows the container and height:auto keeps the original ratio."),USE.css)}));
[6,8,10,12,14,16,18,20,24,28,32,40].forEach(v=>CC.slice(0,6).forEach(c=>mc(id("css-refactor"),"css",2,"refactor",
 L(`El mismo aire de diseño, ${v}px, se repite en ${c[1]}. ¿Cómo se refactoriza para cambiarlo en un solo sitio?`,`The same design spacing, ${v}px, repeats in ${c[2]}. How do you refactor it to change in one place?`),
 `.${c[0]}{padding:${v}px;gap:${v}px;margin-bottom:${v}px}`,
 `:root{--aire:${v}px} .${c[0]}{padding:var(--aire);gap:var(--aire);margin-bottom:var(--aire)}`,
 [`.${c[0]}{padding:${v}px!important;gap:${v}px!important;margin-bottom:${v}px!important}`,`.${c[0]}-copia{padding:${v}px;gap:${v}px;margin-bottom:${v}px}`,L(`Poner ${v}px en línea en cada elemento`,`Put ${v}px inline on every element`)],
 L("Una variable CSS guarda la decisión una vez; los usos solo la leen.","A CSS variable stores the decision once; usages only read it."),USE.css)));
const LO=[["una fila centrada en vertical con aire entre hijos","a row centered vertically with space between children","display:flex;align-items:center;gap:1rem"],["tres columnas exactamente iguales","three exactly equal columns","display:grid;grid-template-columns:repeat(3,1fr)"],["una cabecera que se queda pegada arriba al bajar","a header that sticks to the top while scrolling","position:sticky;top:0"],["centrar un modal en ambos ejes","center a modal on both axes","display:grid;place-items:center"],["etiquetas que bajan de línea cuando no caben","tags that wrap when they do not fit","display:flex;flex-wrap:wrap;gap:.5rem"],["una barra fija de 16rem y el resto flexible","a fixed 16rem sidebar and a flexible rest","display:grid;grid-template-columns:16rem 1fr"],["un título en una línea con puntos suspensivos","a one-line title with an ellipsis","overflow:hidden;text-overflow:ellipsis;white-space:nowrap"],["desplazamiento horizontal solo dentro de la caja","horizontal scrolling only inside the box","overflow-x:auto"],["una imagen que cubre su marco recortando","an image that covers its frame by cropping","object-fit:cover"],["un video que conserva proporción 16/9","a video that keeps a 16/9 ratio","aspect-ratio:16/9"]];
LO.forEach((x,i)=>A.slice(0,8).forEach(a=>mc(id("css-caso"),"css",2,"scenario",
 L(`Caso de diseño en ${a[0]}: hace falta ${x[0]}. ¿Qué declaración lo logra?`,`Design case at ${a[1]}: you need ${x[1]}. Which declaration does it?`),"",
 x[2],pk(LO,i,[3,6,8]).map(o=>o[2]),
 L("Cada herramienta de layout resuelve una forma distinta; nombrar la forma elige la herramienta.","Each layout tool solves a different shape; naming the shape picks the tool."),USE.css)));
const DC=[["gap","el espacio entre hijos","the space between children","8px 12px 16px 20px 24px 32px"],["padding","el aire interior","the inner space","10px 14px 18px 22px 28px 36px"],["margin-top","el margen superior","the top margin","6px 12px 18px 24px 40px 56px"],["border-radius","el radio de las esquinas","the corner radius","6px 10px 14px 18px 24px 999px"],["font-size","el tamaño del texto","the text size","14px 16px 18px 20px 24px 32px"],["max-width","el ancho máximo","the maximum width","560px 680px 760px 880px 1040px 1200px"],["min-height","el alto mínimo","the minimum height","40px 48px 56px 72px 96px 120px"],["line-height","la altura de línea","the line height","1.3 1.4 1.5 1.6 1.7 1.8"],["opacity","la opacidad","the opacity","0.4 0.55 0.7 0.8 0.9 0.95"],["z-index","la capa al solapar","the overlap layer","2 5 10 20 50 100"],["width","el ancho en porcentaje","the width as a percentage","50% 65% 75% 85% 92% 100%"],["transition-duration","la duración de la transición","the transition duration","120ms 180ms 220ms 300ms 450ms 600ms"]];
DC.forEach((d,i)=>d[3].split(" ").forEach((v,j)=>{const a=A[(i+j)%12];inp(id("css-comando"),"css",1,"command",
 L(`Consola de estilos de ${a[0]}: escribe la declaración CSS completa que fija ${d[1]} en ${v}.`,`Style console at ${a[1]}: write the full CSS declaration that sets ${d[2]} to ${v}.`),"",
 `${d[0]}: ${v}`,L(`La gramática es propiedad: valor — ${d[0]}: ${v}.`,`The grammar is property: value — ${d[0]}: ${v}.`),USE.css)}));
[360,480,640,800,960,1120,1280,1440].forEach(w=>[420,560,680,760,880,1040,1180,1320].forEach(m=>{const x=Math.min(w*.9,m);
 num(id("css-min"),"css",2,"predict",L(`Contenedor principal con width:min(90vw, ${m}px) en una ventana de ${w}px. ¿Ancho final en px?`,`Main container with width:min(90vw, ${m}px) in a ${w}px window. Final width in px?`),"",x,
 L(`90vw son ${w*.9}px; min() elige el menor entre eso y ${m}px: ${x}px.`,`90vw is ${w*.9}px; min() picks the smaller of that and ${m}px: ${x}px.`),USE.css,[Math.max(w*.9,m),w,m])}));
[600,720,800,960,1200].forEach(w=>[160,200,240,280].forEach(s=>[16,24,32].forEach(g=>
 num(id("css-flex"),"css",2,"predict",L(`Fila de ${w}px: barra de ${s}px, un hueco de ${g}px y el contenido con flex:1. ¿Cuánto mide el contenido (px)?`,`A ${w}px row: a ${s}px sidebar, one ${g}px gap, and flex:1 content. How wide is the content (px)?`),"",w-s-g,
 L(`flex:1 recibe lo que sobra: ${w} − ${s} − ${g} = ${w-s-g}px.`,`flex:1 gets what is left: ${w} − ${s} − ${g} = ${w-s-g}px.`),USE.css,[w-s,w-g,s+g]))));
const PS=[["button","disabled","un botón desactivado","a disabled button"],["a","focus-visible","un enlace enfocado con teclado","a link focused by keyboard"],["input[type=checkbox]","checked","una casilla marcada","a checked box"],["input","invalid","un campo con dato no válido","a field with invalid data"],["li","first-child","el primer elemento de la lista","the first list item"],["li","last-child","el último elemento de la lista","the last list item"],["tr","nth-child(even)","las filas pares de la tabla","the even table rows"],[".tarjeta","hover","la tarjeta bajo el puntero","the card under the pointer"],["input","required","un campo obligatorio","a required field"],["a","visited","un enlace ya visitado","an already visited link"]];
PS.forEach(p=>A.slice(0,6).forEach(a=>inp(id("css-estado"),"css",2,"fill",
 L(`En ${a[0]}, completa la pseudo-clase (sin los dos puntos) para pintar ${p[2]}.`,`At ${a[1]}, complete the pseudo-class (without the colon) to style ${p[3]}.`),
 `${p[0]}:___{outline:2px solid gold}`,p[1],
 L(`:${p[1]} es el estado que el navegador ya conoce; no hace falta JavaScript para detectarlo.`,`:${p[1]} is the state the browser already knows; no JavaScript is needed to detect it.`),USE.css)));

/* ================= JavaScript: datos de una app real ================= */
[2,3,4,5,6,7,8,9].forEach((s,si)=>[2,3,4,5,6,7].forEach((t,ti)=>[0,1].forEach(k=>{const xs=[0,1,2,3,4].map(i=>s+i*t),a=A[(si+ti+k)%12],
 ans=k?xs.reduce((n,x)=>n+x*2+1,0):xs.filter(x=>x%2===0).reduce((n,x)=>n+x,0);
 num(id("js-predecir"),"js",2,"predict",L(`Cierre de caja en ${a[0]}: ¿qué número sale?`,`End of day at ${a[1]}: what number comes out?`),
 `const ${a[2]}=[${xs.join(",")}];\n${k?`${a[2]}.map(x=>x*2+1).reduce((n,x)=>n+x,0)`:`${a[2]}.filter(x=>x%2===0).reduce((n,x)=>n+x,0)`}`,ans,
 L(k?`map transforma cada valor (×2+1) y reduce los suma: ${ans}.`:`filter se queda con los pares y reduce los suma: ${ans}.`,k?`map transforms each value (×2+1) and reduce sums them: ${ans}.`:`filter keeps the even values and reduce sums them: ${ans}.`),USE.js,[xs.reduce((n,x)=>n+x,0),ans+t])})));
const CAMP=[["estado","el estado","the status"],["nota","la nota","the note"],["prioridad","la prioridad","the priority"],["ciudad","la ciudad","the city"],["responsable","la persona responsable","the assignee"],["etiqueta","la etiqueta","the label"]];
A.forEach((a,i)=>CAMP.forEach((f,j)=>mc(id("js-depurar"),"js",3,"debug",
 L(`Bug en ${a[0]}: al editar la «copia» también cambia el original. ¿Por qué?`,`Bug at ${a[1]}: editing the “copy” also changes the original. Why?`),
 `const original={id:${17+i*6+j},${f[0]}:'antes'};\nconst copia=original;\ncopia.${f[0]}='despues';`,
 L("copia y original apuntan al mismo objeto; no hubo copia","copia and original point to the same object; nothing was copied"),
 [L("const impide leer el objeto","const prevents reading the object"),L("El id duplica el objeto","The id duplicates the object"),L("JavaScript copia al imprimir","JavaScript copies when printing")],
 L(`Asignar un objeto copia la referencia. Para ${f[1]} sin tocar el original: const copia={...original}.`,`Assigning an object copies the reference. To change ${f[2]} without touching the original: const copia={...original}.`),USE.js)));
const MT=[["find","el primer elemento que cumple una condición","the first element matching a condition"],["filter","todos los elementos que cumplen una condición","every element matching a condition"],["some","si al menos uno cumple una condición","whether at least one matches a condition"],["every","si todos cumplen una condición","whether all match a condition"],["map","una lista nueva transformando cada elemento","a new list transforming each element"],["reduce","un solo total acumulado de la lista","one accumulated total from the list"],["includes","si un valor exacto ya está en la lista","whether an exact value is already in the list"],["indexOf","la posición de un valor exacto","the position of an exact value"],["slice","una copia de un tramo por índices, sin mutar","a copy of a range by indexes, without mutating"],["join","un solo texto uniendo los elementos","one string joining the elements"]];
MT.forEach((m,i)=>A.slice(0,8).forEach(a=>mc(id("js-mejor"),"js",2,"best",
 L(`Con la lista ${a[2]} de ${a[0]}, ¿qué método expresa directamente obtener ${m[1]}?`,`With the ${a[2]} list at ${a[1]}, which method directly expresses getting ${m[2]}?`),"",
 m[0],pk(MT,i,[2,4,6]).map(o=>o[0]),
 L(`${m[0]} dice la intención en el nombre; un bucle manual la esconde.`,`${m[0]} states the intent in its name; a manual loop hides it.`),USE.js)));
const INP=[["comentario","un comentario","a comment"],["nombre","un nombre","a name"],["mensaje","un mensaje"," a message"],["resena","una reseña","a review"],["direccion","una dirección","an address"],["nota","una nota","a note"],["titulo","un título","a title"],["bio","una biografía","a bio"],["pregunta","una pregunta","a question"],["apodo","un apodo","a nickname"],["descripcion","una descripción","a description"],["referencia","una referencia","a reference"]];
INP.forEach(x=>A.slice(0,6).forEach(a=>mc(id("js-seguro"),"js",3,"security",
 L(`${cap(x[1])} escrito por una persona usuaria de ${a[0]} se muestra a otras. ¿Qué escritura en el DOM no ejecuta su HTML?`,`${cap(x[2].trim())} written by a user of ${a[1]} is shown to others. Which DOM write does not run their HTML?`),"",
 `caja.textContent=${x[0]};`,[`caja.innerHTML=${x[0]};`,`caja.insertAdjacentHTML('beforeend',${x[0]});`,`document.write(${x[0]});`],
 L("textContent trata todo como texto; innerHTML interpreta etiquetas y abre la puerta a XSS.","textContent treats everything as text; innerHTML parses tags and opens the door to XSS."),USE.js)));
const JC=[[(v,x)=>`comprobar con includes si ${x} está en ${v}`,(v,x)=>`check with includes whether ${x} is in ${v}`,(v,x)=>`${v}.includes(${x})`],
[(v)=>`contar los elementos de ${v}`,(v)=>`count the elements of ${v}`,(v)=>`${v}.length`],
[(v)=>`leer con at el último elemento de ${v}`,(v)=>`read the last element of ${v} with at`,(v)=>`${v}.at(-1)`],
[(v,x)=>`copiar con slice los primeros ${x} de ${v}`,(v,x)=>`copy the first ${x} of ${v} with slice`,(v,x)=>`${v}.slice(0, ${x})`],
[(v)=>`unir ${v} con join usando coma y espacio`,(v)=>`join ${v} with join using comma and space`,(v)=>`${v}.join(', ')`],
[(v,x)=>`buscar con indexOf la posición de ${x} en ${v}`,(v,x)=>`find the position of ${x} in ${v} with indexOf`,(v,x)=>`${v}.indexOf(${x})`]];
A.forEach((a,i)=>JC.forEach(o=>{const x=3+i*2;inp(id("js-comando"),"js",1,"command",
 L(`Consola de datos de ${a[0]}: escribe solo la expresión para ${o[0](a[2],x)}.`,`Data console at ${a[1]}: write only the expression to ${o[1](a[2],x)}.`),"",
 o[2](a[2],x),L("El método va tras el punto y sus datos entre paréntesis; length es propiedad, sin paréntesis.","The method follows the dot with its data in parentheses; length is a property, with no parentheses."),USE.js)}));
[5,10,15,20,25,30,40,50].forEach((t,ti)=>[-4,-1,0,1,4,9,15,25].forEach((d,di)=>{const n=t+d,a=A[(ti+di)%12],ok=n>=t;
 mc(id("js-caso"),"js",1,"scenario",L(`Inventario de ${a[0]}: quedan ${n} y el mínimo es ${t}. ¿Qué estado se guarda?`,`Inventory at ${a[1]}: ${n} remain and the minimum is ${t}. Which status is stored?`),
 `const estado=${n}>=${t}?'suficiente':'reponer';`,ok?"'suficiente'":"'reponer'",[ok?"'reponer'":"'suficiente'","undefined","true"],
 L(`${n}>=${t} es ${ok?"verdadero, y el ternario toma la primera rama":"falso, y el ternario toma la segunda rama"}.`,`${n}>=${t} is ${ok?"true, so the ternary takes the first branch":"false, so the ternary takes the second branch"}.`),USE.js)}));
A.forEach(a=>[10,25,40,60,80].forEach(t=>{const m=a[2]+"Total";mc(id("js-refactor"),"js",2,"refactor",
 L(`Limpieza en ${a[0]}: ¿qué línea reemplaza este if/else que solo asigna un estado?`,`Cleanup at ${a[1]}: which line replaces this if/else that only assigns a status?`),
 `let estado;\nif(${m}>=${t}) estado='activo'; else estado='pausado';`,
 `const estado=${m}>=${t}?'activo':'pausado';`,
 [`const estado=${m}>=${t}?'pausado':'activo';`,`const estado=${m}=${t}?'activo':'pausado';`,`const estado=${m}>=${t}&&'activo';`],
 L("Cuando ambas ramas asignan lo mismo, el ternario lo dice en una expresión y permite const.","When both branches assign the same thing, a ternary says it in one expression and allows const."),USE.js)}));

/* ================= JSX: pintar datos vivos ================= */
[0,1,2,4,7,10,15,24].forEach((n,ni)=>[2,3,5,8,12,20,30,40].forEach((t,ti)=>{const a=A[(ni+ti)%12],ok=n>=t;
 mc(id("jsx-predecir"),"jsx",1,"predict",L(`Cabecera de ${a[0]} con ${n} ${a[2]} y meta de ${t}. ¿Qué texto se pinta?`,`Header at ${a[1]} with ${n} ${a[2]} and a goal of ${t}. What text renders?`),
 `{${a[2]}.length>=${t} ? <strong>Meta cumplida</strong> : <span>En camino</span>}`,
 L(ok?"Meta cumplida":"En camino",ok?"Meta cumplida":"En camino"),[L(ok?"En camino":"Meta cumplida",ok?"En camino":"Meta cumplida"),L("Nada","Nothing"),String(n)],
 L(`La condición es ${ok?"verdadera":"falsa"}; JSX pinta solo esa rama.`,`The condition is ${ok?"true":"false"}; JSX renders only that branch.`),USE.jsx)}));
A.forEach(a=>[4,6,8,10,12,20].forEach(n=>mc(id("jsx-depurar"),"jsx",3,"debug",
 L(`Al borrar una de ${n} filas de ${a[2]} en ${a[0]}, los campos escritos saltan a otra fila. ¿Cuál es la causa y el arreglo?`,`Deleting one of ${n} ${a[2]} rows at ${a[1]} makes typed fields jump to another row. What is the cause and fix?`),
 `{${a[2]}.map((x,i)=><li key={i}><input defaultValue={x.etiqueta}/></li>)}`,
 L(`key={i} identifica la posición, no la fila; usa key={x.id}`,`key={i} identifies the position, not the row; use key={x.id}`),
 [L("Falta key en el ul","The ul is missing a key"),L("map no puede pintar inputs","map cannot render inputs"),L("Hay que recargar la página al borrar","The page must reload on delete")],
 L("React reutiliza nodos por key: una key estable sigue a su dato aunque la lista cambie de orden.","React reuses nodes by key: a stable key follows its data even when the list reorders."),USE.jsx)));
const FN=[["guardar","guardar","save"],["borrar","borrar","delete"],["abrir","abrir","open"],["cerrar","cerrar","close"],["aprobar","aprobar","approve"],["archivar","archivar","archive"],["duplicar","duplicar","duplicate"],["enviar","enviar","send"],["marcar","marcar","mark"],["reservar","reservar","book"],["cancelar","cancelar","cancel"],["descargar","descargar","download"]];
FN.forEach(f=>[3,7,12,19,28,42].forEach(x=>mc(id("jsx-mejor"),"jsx",2,"best",
 L(`El botón debe ${f[1]} el registro ${x} solo al tocarlo, no al pintar. ¿Qué onClick conviene?`,`The button must ${f[2]} record ${x} only when tapped, not while rendering. Which onClick fits?`),"",
 `onClick={()=>${f[0]}(${x})}`,[`onClick={${f[0]}(${x})}`,`onClick="${f[0]}(${x})"`,`onClick={${f[0]}}`],
 L("La flecha entrega una función para después; llamarla en el JSX la ejecutaría en cada render.","The arrow hands over a function for later; calling it in JSX would run it on every render."),USE.jsx)));
const JC2=[["TarjetaCita","titulo"],["FichaPedido","titulo"],["ResumenLibro","titulo"],["PanelReserva","etiqueta"],["TarjetaMascota","nombre"],["OrdenTaller","titulo"],["FichaClase","titulo"],["TarjetaProducto","nombre"],["ResumenEstancia","etiqueta"],["FichaReceta","titulo"],["EntradaMuseo","titulo"],["LoteCosecha","etiqueta"]];
JC2.forEach(c=>[3,7,12,20,35].forEach(v=>mc(id("jsx-refactor"),"jsx",2,"refactor",
 L(`El mismo marcado se repite por cada registro y ya existe ${c[0]}, que recibe ${c[1]}. ¿Cómo queda el uso para «Registro ${v}»?`,`The same markup repeats per record and ${c[0]} now exists, receiving ${c[1]}. What is the usage for “Registro ${v}”?`),
 `<section className="ficha"><h3>Registro ${v}</h3><button>Abrir</button></section>`,
 `<${c[0]} ${c[1]}="Registro ${v}" />`,
 [`<${c[0].toLowerCase()} ${c[1]}="Registro ${v}" />`,`<${c[0]} ${c[1]}={Registro ${v}} />`,`<${c[0]} ${c[1]}=Registro ${v} />`],
 L("Un componente con mayúscula y sus props reemplaza el marcado repetido; el diseño se arregla en un sitio.","A capitalized component with its props replaces repeated markup; the design is fixed in one place."),USE.jsx)));
const JA=[["class","className"],["for","htmlFor"],["tabindex","tabIndex"],["readonly","readOnly"],["maxlength","maxLength"],["onclick","onClick"],["onchange","onChange"],["onsubmit","onSubmit"],["colspan","colSpan"],["rowspan","rowSpan"],["autocomplete","autoComplete"],["autofocus","autoFocus"]];
JA.forEach(x=>A.slice(0,6).forEach(a=>inp(id("jsx-comando"),"jsx",1,"command",
 L(`Migración de ${a[0]} a React: escribe solo el nombre JSX del atributo HTML ${x[0]}.`,`Migrating ${a[1]} to React: write only the JSX name of the HTML ${x[0]} attribute.`),"",
 x[1],L(`JSX usa nombres de JavaScript en camelCase: ${x[0]} pasa a ${x[1]}.`,`JSX uses JavaScript camelCase names: ${x[0]} becomes ${x[1]}.`),USE.jsx)));
A.forEach(a=>[3,5,9,14,22,40].forEach(n=>mc(id("jsx-caso"),"jsx",2,"scenario",
 L(`Caso real en ${a[0]}: hay ${n} ${a[2]} y cada uno tiene id y etiqueta. ¿Qué pinta la lista siguiendo cada fila?`,`Real case at ${a[1]}: there are ${n} ${a[2]}, each with id and etiqueta. What renders the list while tracking each row?`),"",
 `{${a[2]}.map(x=><li key={x.id}>{x.etiqueta}</li>)}`,
 [`{${a[2]}.forEach(x=><li key={x.id}>{x.etiqueta}</li>)}`,`<li>{${a[2]}}</li>`,`{${a[2]}.map(x=><li>{x.id}</li>)}`],
 L("map devuelve un elemento por dato y key={x.id} conserva la identidad de cada fila.","map returns one element per item and key={x.id} keeps each row's identity."),USE.jsx)));
const ST=[["font-size","fontSize",14,2],["margin-top","marginTop",8,4],["padding-left","paddingLeft",10,6],["border-radius","borderRadius",6,4],["max-width","maxWidth",420,90],["line-height","lineHeight",1.3,.1],["letter-spacing","letterSpacing",0,1],["z-index","zIndex",2,8],["flex-grow","flexGrow",1,1],["column-gap","columnGap",8,8],["row-gap","rowGap",6,6],["min-height","minHeight",40,16]];
ST.forEach(s=>[0,1,2,3,4].forEach(j=>{const v=+(s[2]+s[3]*j).toFixed(1);inp(id("jsx-estilo"),"jsx",1,"fill",
 L(`Estilo en línea: completa la propiedad JSX equivalente a ${s[0]} con valor ${v}.`,`Inline style: complete the JSX property equivalent to ${s[0]} with value ${v}.`),
 `<section style={{ ___: ${v} }} />`,s[1],
 L(`En un objeto JS los guiones desaparecen: ${s[0]} es ${s[1]}.`,`In a JS object hyphens disappear: ${s[0]} is ${s[1]}.`),USE.jsx)}));
INP.forEach(x=>A.slice(5,10).forEach(a=>mc(id("jsx-seguro"),"jsx",3,"security",
 L(`${cap(x[1])} de una persona usuaria de ${a[0]} debe verse como texto, aunque contenga etiquetas. ¿Qué JSX es seguro por defecto?`,`${cap(x[2].trim())} from a user of ${a[1]} must show as text, even if it contains tags. Which JSX is safe by default?`),"",
 `<p>{${x[0]}}</p>`,[`<p dangerouslySetInnerHTML={{__html:${x[0]}}} />`,`<p>{eval(${x[0]})}</p>`,`<p innerHTML={${x[0]}} />`],
 L("React escapa lo que va entre llaves; dangerouslySetInnerHTML quita esa protección a propósito.","React escapes what goes in braces; dangerouslySetInnerHTML deliberately removes that protection."),USE.jsx)));

/* ================= React: estado y efectos sin sorpresas ================= */
[0,2,5,10,20,35,50,80].forEach(s=>[[2,1],[3,2],[4,3],[5,2],[6,5],[8,4],[10,3],[12,5]].forEach(([n,t])=>
 num(id("react-predecir"),"react",1,"predict",L(`Un contador empieza en ${s} y su botón se toca ${n} veces, sumando ${t} con actualización funcional cada vez. ¿Valor final?`,`A counter starts at ${s} and its button is tapped ${n} times, adding ${t} with a functional update each time. Final value?`),
 `const [n,setN]=useState(${s});\n// onClick: setN(n=>n+${t})`,s+n*t,
 L(`Cada actualización parte del valor anterior real: ${s} + ${n}×${t} = ${s+n*t}.`,`Each update starts from the real previous value: ${s} + ${n}×${t} = ${s+n*t}.`),USE.react,[s+t,s+n,s*n*t])));
A.forEach(a=>[1,2,3,5,10,25].forEach(t=>mc(id("react-depurar"),"react",3,"debug",
 L(`Bug en ${a[0]}: este manejador debía sumar ${3*t} y solo suma ${t}. ¿Por qué y cómo se arregla?`,`Bug at ${a[1]}: this handler should add ${3*t} but only adds ${t}. Why, and what fixes it?`),
 `setTotal(total+${t}); setTotal(total+${t}); setTotal(total+${t});`,
 L(`Las tres leen el mismo total viejo; usa setTotal(t=>t+${t}) tres veces`,`All three read the same old total; use setTotal(t=>t+${t}) three times`),
 [L("React ignora dos llamadas por botón","React ignores two calls per button"),L("Falta un useEffect para sumar","A useEffect is missing for adding"),L("Hay que mutar total directamente","total must be mutated directly")],
 L("El estado del render es una foto; la forma funcional recibe el valor más reciente de la cola.","Render state is a snapshot; the functional form receives the newest queued value."),USE.react)));
const CL=[["un intervalo","an interval","const t=setInterval(cargar,5000)","clearInterval(t)"],["un temporizador","a timeout","const t=setTimeout(cerrar,3000)","clearTimeout(t)"],["un escucha de resize","a resize listener","window.addEventListener('resize',alCambiar)","window.removeEventListener('resize',alCambiar)"],["un escucha de teclado","a keyboard listener","window.addEventListener('keydown',alTeclear)","window.removeEventListener('keydown',alTeclear)"],["un canal en vivo","a live channel","const canal=conectar()","canal.unsubscribe()"],["un IntersectionObserver","an IntersectionObserver","const obs=new IntersectionObserver(ver); obs.observe(caja)","obs.disconnect()"],["una petición cancelable","a cancelable request","const ctrl=new AbortController(); fetch(url,{signal:ctrl.signal})","ctrl.abort()"],["un cuadro de animación","an animation frame","const raf=requestAnimationFrame(mover)","cancelAnimationFrame(raf)"],["un escucha de media query","a media query listener","mq.addEventListener('change',alCambiar)","mq.removeEventListener('change',alCambiar)"],["un escucha de conexión","an online listener","window.addEventListener('online',sincronizar)","window.removeEventListener('online',sincronizar)"],["un ResizeObserver","a ResizeObserver","const ro=new ResizeObserver(medir); ro.observe(caja)","ro.disconnect()"],["una suscripción de datos","a data subscription","const sub=suscribir()","sub.unsubscribe()"]];
CL.forEach((c,i)=>A.slice(0,6).forEach(a=>mc(id("react-mejor"),"react",3,"best",
 L(`Un efecto de ${a[0]} crea ${c[0]}. ¿Qué debe devolver para no dejarlo vivo al salir?`,`An effect at ${a[1]} creates ${c[1]}. What must it return so nothing stays alive on exit?`),
 `useEffect(()=>{ ${c[2]}; return ()=>{ /* ? */ }; },[])`,
 c[3],pk(CL,i,[3,6,9]).map(o=>o[3]),
 L("Todo lo que un efecto abre, su limpieza lo cierra con la misma referencia.","Whatever an effect opens, its cleanup closes with the same reference."),USE.react)));
const RF=["nombre","correo","telefono","ciudad","nota","busqueda","direccion","empresa","codigo","titulo","mensaje","apodo"];
RF.forEach(f=>A.slice(2,8).forEach(a=>{const s="set"+cap(f);mc(id("react-caso"),"react",2,"scenario",
 L(`Caso real en ${a[0]}: el campo ${f} debe validar mientras se teclea y vivir en estado. ¿Qué input controlado es?`,`Real case at ${a[1]}: the ${f} field must validate while typing and live in state. Which controlled input is it?`),"",
 `<input value={${f}} onChange={e=>${s}(e.target.value)} />`,
 [`<input defaultValue={${f}} />`,`<input value={${f}} />`,`<input onChange={e=>${f}=e.target.value} />`],
 L("value muestra el estado y onChange lo actualiza: una sola fuente de verdad.","value shows the state and onChange updates it: one source of truth."),USE.react)}));
const HK=[["useState","guardar un valor que al cambiar repinta","store a value that re-renders when it changes"],["useEffect","sincronizar con algo externo tras pintar","sync with something external after painting"],["useRef","guardar un valor o nodo sin repintar","keep a value or node without re-rendering"],["useMemo","reutilizar un cálculo caro entre renders","reuse an expensive calculation between renders"],["useCallback","reutilizar la misma función entre renders","reuse the same function between renders"],["useContext","leer un valor compartido por un proveedor","read a value shared by a provider"],["useReducer","manejar estado con acciones y transiciones","manage state with actions and transitions"],["useId","generar un id accesible único y estable","generate a unique, stable accessible id"],["useTransition","marcar una actualización como no urgente","mark an update as non-urgent"],["useDeferredValue","dejar que un valor vaya por detrás mientras se teclea","let a value lag behind while typing"],["useLayoutEffect","medir el DOM antes de que el navegador pinte","measure the DOM before the browser paints"],["useImperativeHandle","exponer métodos concretos por una ref","expose specific methods through a ref"]];
HK.forEach(h=>A.slice(0,6).forEach(a=>inp(id("react-comando"),"react",2,"command",
 L(`En un componente de ${a[0]} hace falta ${h[1]}. Escribe solo el nombre del hook.`,`A component at ${a[1]} needs to ${h[2]}. Write only the hook name.`),"",
 h[0],L(`${h[0]} es el hook pensado exactamente para eso.`,`${h[0]} is the hook designed exactly for that.`),USE.react)));
A.forEach(a=>[2,3,5,10,20].forEach(f=>mc(id("react-refactor"),"react",3,"refactor",
 L(`En ${a[0]}, un efecto solo copia un cálculo a estado y la lista cambia con el tiempo. ¿Cuál es la refactorización correcta?`,`At ${a[1]}, an effect only copies a calculation into state and the list changes over time. What is the right refactor?`),
 `const [total,setTotal]=useState(0);\nuseEffect(()=>setTotal(${a[2]}.length*${f}),[${a[2]}]);`,
 `const total=${a[2]}.length*${f};`,
 [`let total; useEffect(()=>{total=${a[2]}.length*${f}});`,`const [total]=useState(${a[2]}.length*${f});`,L("Guardar total en localStorage en cada render","Save total to localStorage on every render")],
 L("Lo que se calcula de props o estado se deriva al pintar; guardarlo crea dos verdades que se desincronizan.","What is calculated from props or state is derived while rendering; storing it creates two truths that drift."),USE.react)));
const SEC=[["service_role","la clave service_role","the service_role key"],["pagos","la clave privada de pagos","the private payments key"],["smtp","la contraseña SMTP","the SMTP password"],["jwt","el secreto JWT","the JWT secret"],["admin","el token de administrador","the admin token"],["bd","la contraseña de la base de datos","the database password"],["api","la clave privada de una API","a private API key"],["webhook","el secreto de webhooks","the webhook secret"],["cifrado","la clave de cifrado","the encryption key"],["oauth","el secreto OAuth del cliente","the OAuth client secret"],["storage","la clave administradora de storage","the storage admin key"],["firma","la clave de firma","the signing key"]];
SEC.forEach(s=>A.slice(0,5).forEach(a=>mc(id("react-seguro"),"react",3,"security",
 L(`La app React de ${a[0]} necesita una operación que usa ${s[1]}. ¿Dónde puede vivir ese secreto?`,`The React app at ${a[1]} needs an operation using ${s[2]}. Where may that secret live?`),"",
 L("Solo en un servidor de confianza que la app llama","Only on a trusted server the app calls"),
 [L("En una variable VITE_ del navegador","In a browser VITE_ variable"),L("En localStorage tras iniciar sesión","In localStorage after signing in"),L("Oculto con CSS en el paquete JS","Hidden with CSS in the JS bundle")],
 L("Todo lo que llega al navegador se puede leer; VITE_ y el paquete son públicos por diseño.","Everything shipped to the browser can be read; VITE_ and the bundle are public by design."),USE.react)));
[5,8,10,12,15,20,30,40].forEach((n,ni)=>[[2,1],[3,2],[4,1],[5,3],[6,2],[8,4],[10,5],[12,6]].forEach(([x,r],j)=>{const a=A[(ni+j)%12];
 num(id("react-lista"),"react",2,"predict",L(`La lista ${a[2]} de ${a[0]} tiene ${n}; se añaden ${x} nuevos con una lista nueva y luego se quitan ${r} existentes con filter. ¿Cuántos quedan?`,`The ${a[2]} list at ${a[1]} has ${n}; ${x} new ones are added with a new list, then ${r} existing ones are removed with filter. How many remain?`),
 `setLista(p=>[...p,...nuevos]); // y luego filter`,n+x-r,
 L(`${n} + ${x} − ${r} = ${n+x-r}. Spread y filter crean listas nuevas, que es lo que React detecta.`,`${n} + ${x} − ${r} = ${n+x-r}. Spread and filter create new lists, which is what React detects.`),USE.react,[n+x,n-r,n+x+r])}));

/* ================= Supabase: consultas, RLS y claves ================= */
const TB=[["citas","user_id","las citas","appointments","duracion_min"],["pedidos","cliente_id","los pedidos","orders","total"],["prestamos","lector_id","los préstamos","loans","dias"],["reservas","user_id","las reservas","bookings","plazas"],["adopciones","adoptante_id","las adopciones","adoptions","edad_meses"],["reparaciones","cliente_id","las reparaciones","repairs","costo"],["clases","alumno_id","las clases","classes","duracion_min"],["productos","vendedor_id","los productos","products","precio"],["recetas","paciente_id","las recetas","prescriptions","cantidad"],["entradas","comprador_id","las entradas","tickets","precio"],["cosechas","agricultor_id","las cosechas","harvests","kilos"],["mensajes","autor_id","los mensajes","messages","largo"]];
const QO=[[(t)=>`solo ${t[2]} con estado activo`,(t)=>`only ${t[3]} with active status`,()=>`.eq('estado','activo')`],
[(t,x)=>`${t[2]} con ${t[4]} mayor que ${x}`,(t,x)=>`${t[3]} with ${t[4]} greater than ${x}`,(t,x)=>`.gt('${t[4]}',${x})`],
[(t)=>`${t[2]} cuya etiqueta contenga «luna», sin importar mayúsculas`,(t)=>`${t[3]} whose label contains “luna”, ignoring case`,()=>`.ilike('etiqueta','%luna%')`],
[(t)=>`${t[2]} más recientes primero`,(t)=>`${t[3]} newest first`,()=>`.order('creado_en',{ascending:false})`],
[(t,x)=>`como máximo ${x} filas de ${t[2]}`,(t,x)=>`at most ${x} rows of ${t[3]}`,(t,x)=>`.limit(${x})`],
[(t)=>`${t[2]} sin archivar (archivado_en nulo)`,(t)=>`${t[3]} not archived (archivado_en null)`,()=>`.is('archivado_en',null)`]];
TB.forEach((t,i)=>QO.forEach((o,j)=>{const x=10+i*5+j*3,q=s=>`supabase.from('${t[0]}').select('id, estado')`+s;
 mc(id("supa-mejor"),"supabase",2,"best",L(`Consulta de panel: necesitas ${o[0](t,x)}. ¿Qué consulta conviene?`,`Dashboard query: you need ${o[1](t,x)}. Which query fits?`),"",
 q(o[2](t,x)),pk(QO,j,[2,3,5]).map(d=>q(d[2](t,x))),
 L("Filtrar y cortar en Postgres evita descargar filas que la pantalla ni muestra.","Filtering and capping in Postgres avoids downloading rows the screen never shows."),USE.supabase)}));
TB.forEach(t=>[5,10,20,30,50,100].forEach(n=>mc(id("supa-depurar"),"supabase",2,"debug",
 L(`Bug: data sale undefined al leer ${n} filas de ${t[0]}, aunque la tabla tiene datos. ¿Cuál es la causa?`,`Bug: data is undefined when reading ${n} rows of ${t[0]}, although the table has data. What causes it?`),
 `const {data}=supabase.from('${t[0]}').select('id, estado').limit(${n});`,
 L("Falta await: se desestructuró la promesa, no el resultado","await is missing: the promise was destructured, not the result"),
 [L("limit borra las filas leídas","limit deletes the rows it reads"),L("select necesita una clave service_role","select needs a service_role key"),L("La tabla debe llamarse en mayúsculas","The table name must be uppercase")],
 L("La consulta es asíncrona; await espera la respuesta y entonces {data,error} existe de verdad.","The query is async; await waits for the response, and then {data,error} really exists."),USE.supabase)));
const PO=[["select","leer","read",o=>`using (auth.uid() = ${o})`],["insert","crear","create",o=>`with check (auth.uid() = ${o})`],
["update","cambiar","change",o=>`using (auth.uid() = ${o}) with check (auth.uid() = ${o})`],["delete","borrar","delete",o=>`using (auth.uid() = ${o})`]];
TB.forEach(t=>PO.forEach(p=>mc(id("supa-rls"),"supabase",3,"security",
 L(`RLS en ${t[0]}: ${t[1]} guarda el uid de Auth de la persona dueña, y solo ella debe ${p[1]} sus filas. ¿Qué política?`,`RLS on ${t[0]}: ${t[1]} stores the owner's Auth uid, and only they may ${p[2]} their rows. Which policy?`),"",
 `create policy "propias_${p[0]}" on public.${t[0]} for ${p[0]} ${p[3](t[1])};`,
 [`create policy "abierta" on public.${t[0]} for ${p[0]} ${p[0]==="insert"?"with check":"using"} (true);`,
  `create policy "sesion" on public.${t[0]} for ${p[0]} ${p[0]==="insert"?"with check":"using"} (auth.uid() is not null);`,
  L("Desactivar RLS y filtrar solo en React","Disable RLS and filter only in React")],
 L(`auth.uid() = ${t[1]} ata cada fila a su persona dueña en la base; «con sesión» dejaría pasar a cualquier cuenta.`,`auth.uid() = ${t[1]} ties each row to its owner in the database; “signed in” would let any account through.`),USE.supabase)));
TB.forEach(t=>[0,1].forEach(k=>mc(id("supa-clave"),"supabase",3,"security",
 k?L(`Un trabajo de servidor debe administrar ${t[0]} saltando RLS con service_role. ¿Dónde puede estar esa clave?`,`A server job must administer ${t[0]} bypassing RLS with service_role. Where may that key live?`)
  :L(`La web pública lee ${t[0]} desde el navegador. ¿Qué credencial es la correcta allí?`,`The public web app reads ${t[0]} from the browser. Which credential belongs there?`),"",
 k?L("Solo en el servidor de confianza, nunca en el navegador","Only on the trusted server, never in the browser")
  :L("La clave publicable (publishable/anon), con RLS activado","The publishable (anon) key, with RLS enabled"),
 k?[L("En una variable VITE_ pública","In a public VITE_ variable"),L("En localStorage de cada cuenta","In each account's localStorage"),L("En el HTML, oculta en un comentario","In the HTML, hidden in a comment")]
  :[L("La clave service_role","The service_role key"),L("La contraseña de la base de datos","The database password"),L("El secreto JWT del proyecto","The project JWT secret")],
 L("La publicable identifica el proyecto y RLS decide fila a fila; service_role salta RLS y por eso es solo de servidor.","The publishable key identifies the project and RLS decides row by row; service_role bypasses RLS, so it is server-only."),USE.supabase)));
const SC=[(t)=>[`activar RLS en public.${t[0]}`,`enable RLS on public.${t[0]}`,`alter table public.${t[0]} enable row level security`],
(t)=>[`crear el índice ${t[0]}_${t[1]}_idx sobre public.${t[0]} (${t[1]})`,`create index ${t[0]}_${t[1]}_idx on public.${t[0]} (${t[1]})`,`create index ${t[0]}_${t[1]}_idx on public.${t[0]} (${t[1]})`],
(t,x)=>[`leer solo id de public.${t[0]} con límite ${x}`,`read only id from public.${t[0]} with limit ${x}`,`select id from public.${t[0]} limit ${x}`],
(t)=>[`añadir a public.${t[0]} la columna notas de tipo text`,`add a text column notas to public.${t[0]}`,`alter table public.${t[0]} add column notas text`],
(t)=>[`hacer obligatoria (not null) la columna ${t[1]} de public.${t[0]}`,`make column ${t[1]} of public.${t[0]} not null`,`alter table public.${t[0]} alter column ${t[1]} set not null`],
(t)=>[`revocar todos los privilegios de anon sobre public.${t[0]}`,`revoke all privileges of anon on public.${t[0]}`,`revoke all on public.${t[0]} from anon`]];
TB.forEach((t,i)=>SC.forEach(o=>{const c=o(t,10+i*5);inp(id("supa-comando"),"supabase",3,"command",
 L(`Editor SQL de Supabase: escribe la sentencia para ${c[0]}.`,`Supabase SQL editor: write the statement to ${c[1]}.`),"",
 c[2],L("SQL nombra esquema, tabla y acción; en Supabase public es el esquema de tus tablas.","SQL names schema, table and action; in Supabase public is your tables' schema."),USE.supabase)}));
[5,10,12,15,20,25,30,50].forEach((n,ni)=>[0,1,2,3,4,5,6,7].forEach(p=>{const t=TB[(ni+p)%12],x=p*n,y=x+n-1;
 mc(id("supa-caso"),"supabase",2,"scenario",L(`Paginación de ${t[0]}: páginas de ${n}, contando desde 0, y toca la página ${p}. ¿Qué range la trae?`,`Paginating ${t[0]}: pages of ${n}, counting from 0, and page ${p} is needed. Which range fetches it?`),"",
 `.range(${x}, ${y})`,[`.range(${x}, ${x+n})`,`.range(${p}, ${n})`,`.range(${x+n}, ${y+n})`],
 L(`range incluye ambos extremos: desde ${p}×${n}=${x} hasta ${x}+${n}−1=${y}.`,`range includes both ends: from ${p}×${n}=${x} to ${x}+${n}−1=${y}.`),USE.supabase)}));
TB.forEach(t=>["id, estado","id, OWNER","id, estado, creado_en","id, etiqueta, estado","id, OWNER, creado_en"].forEach(s0=>{const s=s0.replace("OWNER",t[1]);
 mc(id("supa-refactor"),"supabase",2,"refactor",L(`La pantalla de ${t[0]} solo usa ${s}, pero pide todo. ¿Cuál es la refactorización?`,`The ${t[0]} screen only uses ${s}, yet requests everything. What is the refactor?`),
 `supabase.from('${t[0]}').select('*')`,`supabase.from('${t[0]}').select('${s}')`,
 [`supabase.from('${t[0]}').select('*').limit(1000)`,L("Descargar todo y borrar columnas en React","Download everything and delete columns in React"),`supabase.from('${t[0]}').select('id')`],
 L("Pedir solo las columnas usadas ahorra red y no expone datos que la pantalla no necesita.","Requesting only used columns saves network and does not expose data the screen does not need."),USE.supabase)}));
[0,5,10,15,20,30,40,60].forEach((b,bi)=>[3,7,12,17,22,27,35,45].forEach((d,di)=>{const xs=[5,10,15,20,25,30,40,50].map(x=>b+x),t=TB[(bi+di)%12],th=b+d,ans=xs.filter(x=>x>th).length;
 num(id("supa-predecir"),"supabase",1,"predict",L(`En ${t[0]}, los valores de ${t[4]} son ${xs.join(", ")}. ¿Cuántas filas devuelve gt('${t[4]}', ${th})?`,`In ${t[0]}, the ${t[4]} values are ${xs.join(", ")}. How many rows does gt('${t[4]}', ${th}) return?`),"",ans,
 L(`gt es estrictamente mayor que ${th}: quedan ${ans} valores.`,`gt is strictly greater than ${th}: ${ans} values remain.`),USE.supabase,[xs.filter(x=>x>=th).length,xs.length-ans])}));
const QM=[["eq","'estado','activo'","estado sea exactamente activo","status is exactly active"],["gt","'NUM',50","el valor numérico sea mayor que 50","the numeric value is greater than 50"],["lt","'NUM',50","el valor numérico sea menor que 50","the numeric value is less than 50"],["ilike","'etiqueta','%luna%'","la etiqueta contenga luna sin importar mayúsculas","the label contains luna ignoring case"],["order","'creado_en',{ascending:false}","vengan los más recientes primero","the newest come first"]];
TB.forEach(t=>QM.forEach(m=>inp(id("supa-filtro"),"supabase",1,"fill",
 L(`Consulta a ${t[0]}: completa el método para que ${m[2]}.`,`Query on ${t[0]}: complete the method so ${m[3]}.`),
 `supabase.from('${t[0]}').select('id').___(${m[1]})`,m[0],
 L(`${m[0]} se traduce a SQL y el filtrado ocurre en Postgres, no en el teléfono.`,`${m[0]} becomes SQL and filtering happens in Postgres, not on the phone.`),USE.supabase)));
})();

/* CódigoVivo v2b — XML, módulos .mjs, Git/GitHub y Brevo. Fragmento: usa los helpers del anfitrión. */
(()=>{
"use strict";
const rows=s=>s.trim().split("\n").map(x=>x.split("|").map(y=>y.trim()));
const M=(id,t,lv,ty,p,c,ok,ds,ex)=>mc("v2b-"+id,t,lv,ty,p,c,ok,ds,ex,USE[t]);
const I=(id,t,lv,ty,p,c,exp,ex)=>inp("v2b-"+id,t,lv,ty,p,c,exp,ex,USE[t]);
const N=(id,t,lv,ty,p,c,ans,ex)=>num("v2b-"+id,t,lv,ty,p,c,ans,ex,USE[t]);
const B=(id,t,lv,p,c,v,ex)=>bool("v2b-"+id,t,lv,p,c,v,ex,USE[t]);
const D=(id,t,lv,p,steps,ex)=>ord("v2b-"+id,t,lv,p,steps,ex,USE[t]);
const cap=s=>s[0].toUpperCase()+s.slice(1);

/* ================= XML ================= */
const XA=rows(`
producto|precio|sku|KB-204|29.99|una tienda|a shop
usuario|nombre|id|u-17|Ana|una app de chat|a chat app
pedido|total|estado|pagado|84.50|una tienda en línea|an online store
libro|titulo|isbn|978-84|Redes|una librería|a bookshop
curso|leccion|nivel|2|Modulos|una academia|an academy
mensaje|texto|id|m-91|Hola|un chat|a chat
factura|importe|moneda|USD|120.00|contabilidad|accounting
evento|fecha|ciudad|Ponce|2026-12-20|una agenda|a calendar
cancion|artista|genero|urbano|Nova|una biblioteca musical|a music library
receta|ingrediente|minutos|35|arroz|una app de cocina|a cooking app
hotel|habitacion|estrellas|4|doble|un sistema de reservas|a booking system
vuelo|origen|codigo|CV204|San Juan|una aerolínea|an airline
estudiante|nota|grupo|B2|9|una escuela|a school
articulo|titulo|slug|xml-basico|XML basico|un blog|a blog
comentario|texto|autor|ana|Buen punto|un foro|a forum
pago|importe|metodo|tarjeta|49.00|una caja registradora|a checkout
envio|ciudad|seguimiento|E-778|Mayaguez|logística|logistics
clima|temperatura|unidad|C|28|una app del tiempo|a weather app
tarea|estado|prioridad|alta|pendiente|un tablero de trabajo|a work board
perfil|idioma|plan|pro|es|una comunidad|a community`);
XA.forEach(([t,ch,a,v,cv,es,en],i)=>{
 const good=`<${t} ${a}="${v}"><${ch}>${cv}</${ch}></${t}>`,ex=L(`En ${es}, XML exige comillas, cierres exactos y anidamiento limpio: el parser no adivina como el de HTML.`,`In ${en}, XML requires quotes, exact closing tags and clean nesting: the parser does not guess like HTML's.`);
 M(`xml-el-${i}`,"xml",1,"choice",L(`¿Qué XML está bien formado para ${es}?`,`Which XML is well-formed for ${en}?`),"",good,[`<${t} ${a}=${v}><${ch}>${cv}</${ch}></${t}>`,`<${t} ${a}="${v}"><${ch}>${cv}</${t}></${ch}>`,`<${t} ${a}="${v}"><${ch}>${cv}</${ch}>`],ex);
 I(`xml-elf-${i}`,"xml",1,"fill",L(`Completa el nombre del cierre en el XML de ${es}.`,`Complete the closing tag name in the XML for ${en}.`),`<${t} ${a}="${v}"><${ch}>${cv}</${ch}></___>`,t,ex);
 M(`xml-eld-${i}`,"xml",2,"debug",L(`El parser rechaza este XML de ${es}. ¿Cuál es la corrección?`,`The parser rejects this XML for ${en}. What is the fix?`),`<${t} ${a}=${v}><${ch}>${cv}</${ch}></${t}>`,L(`Poner comillas: ${a}="${v}"`,`Add quotes: ${a}="${v}"`),[L(`Quitar el atributo ${a}`,`Remove the ${a} attribute`),L(`Escribir <${t}> en mayúsculas`,`Uppercase <${t}>`),L("Añadir un DOCTYPE","Add a DOCTYPE")],ex);
 M(`xml-ele-${i}`,"xml",2,"error",L(`Detecta el error de anidamiento en ${es}.`,`Spot the nesting error for ${en}.`),`<${t}><${ch}>${cv}</${t}></${ch}>`,L(`<${ch}> debe cerrar antes que su padre <${t}>`,`<${ch}> must close before its parent <${t}>`),[L(`Falta el atributo ${a}`,`The ${a} attribute is missing`),L("El texto necesita comillas","Text needs quotes"),L("XML no permite hijos","XML does not allow children")],ex);
 B(`xml-elv-${i}`,"xml",1,L(`¿Verdadero o falso? <${cap(t)}>…</${t}> está bien formado en ${es}.`,`True or false? <${cap(t)}>…</${t}> is well-formed in ${en}.`),"",false,L(`XML distingue mayúsculas: <${cap(t)}> y <${t}> son nombres distintos.`,`XML is case-sensitive: <${cap(t)}> and <${t}> are different names.`));
 const n=2+i%4;
 N(`xml-elp-${i}`,"xml",2,"predict",L(`Tras parsear el XML de ${es}, ¿cuánto vale getElementsByTagName("${t}").length?`,`After parsing the XML for ${en}, what is getElementsByTagName("${t}").length?`),`<lista>${Array.from({length:n},(_,j)=>`<${t} ${a}="${v}-${j+1}"><${ch}>${cv}</${ch}></${t}>`).join("")}</lista>`,n,L(`Hay ${n} elementos <${t}>; <lista> y <${ch}> no cuentan en esa búsqueda.`,`There are ${n} <${t}> elements; <lista> and <${ch}> do not count in that search.`));
 M(`xml-elr-${i}`,"xml",2,"refactor",L(`Refactoriza este XML genérico de ${es} para que se entienda solo.`,`Refactor this generic XML for ${en} so it explains itself.`),`<datos><dato1>${v}</dato1><dato2>${cv}</dato2></datos>`,good,[`<d><d1>${v}</d1><d2>${cv}</d2></d>`,`<!-- ${t} --><datos><dato1>${v}</dato1><dato2>${cv}</dato2></datos>`,`<datos texto="${v} ${cv}"/>`],L(`Nombres como <${t}> y ${a} documentan el dato; dato1 obliga a buscar un manual.`,`Names like <${t}> and ${a} document the data; dato1 forces you to find a manual.`));
});
const esc=s=>s.replaceAll("&","&amp;").replaceAll("<","&lt;").replaceAll(">","&gt;");
rows(`
titulo|Pan & Café|una panadería|a bakery
regla|5 < 10|una lección de lógica|a logic lesson
genero|R&B urbano|un catálogo musical|a music catalog
empresa|A & B Studio|un directorio|a directory
oferta|precio < 20|una tienda|a shop
nombre|Sal & Pimienta|un restaurante|a restaurant
comparacion|a < b|un editor de código|a code editor
menu|Arroz & Pollo|un menú digital|a digital menu
limite|edad < 18|un registro|a signup form
duo|Luis & Ana|un programa de radio|a radio show
codigo|x < 3|un tutorial|a tutorial
marca|Casa & Campo|un inventario|an inventory
filtro|total < 100|un reporte|a report
equipo|Sol & Luna|una liga|a league
condicion|nota < 6|una escuela|a school
socios|Rios & Vega|una oficina|an office`).forEach(([t,raw,es,en],i)=>{
 const e=esc(raw),ent=raw.includes("&")?"&amp;":"&lt;",wrong=ent==="&amp;"?"&and;":"&less;",ex=L(`En texto XML, & y < abren entidades y etiquetas; por eso se escriben &amp; y &lt;.`,`In XML text, & and < open entities and tags; that is why they are written &amp; and &lt;.`);
 M(`xml-ent-${i}`,"xml",1,"choice",L(`¿Cómo se escribe «${raw}» dentro de XML en ${es}?`,`How is “${raw}” written inside XML in ${en}?`),"",`<${t}>${e}</${t}>`,[`<${t}>${raw}</${t}>`,`<${t}>${e.replace(ent,wrong)}</${t}>`,`<${t}>${e.replace(ent,"")}</${t}>`],ex);
 M(`xml-ente-${i}`,"xml",2,"error",L(`¿Por qué falla este XML de ${es}?`,`Why does this XML for ${en} fail?`),`<${t}>${raw}</${t}>`,L(`El carácter especial debe ser ${ent}`,`The special character must be ${ent}`),[L("Falta encoding en el elemento","The element lacks encoding"),L("El texto es demasiado largo","The text is too long"),L(`<${t}> no puede llevar texto`,`<${t}> cannot hold text`)],ex);
 I(`xml-entf-${i}`,"xml",1,"fill",L(`Completa la entidad XML para ${es}.`,`Complete the XML entity for ${en}.`),`<${t}>${e.replace(ent,"___")}</${t}>`,ent,ex);
 M(`xml-entb-${i}`,"xml",3,"best",L(`En ${es}, el texto «${raw}» viene del usuario y saldrá en XML. ¿Mejor práctica?`,`In ${en}, the text “${raw}” comes from a user and will go into XML. Best practice?`),"",L("Asignarlo con textContent y serializar con XMLSerializer","Set it with textContent and serialize with XMLSerializer"),[L("Concatenarlo tal cual en un string","Concatenate it raw into a string"),L("Borrar todos los acentos","Delete all accents"),L("Reemplazar solo los espacios","Replace only spaces")],L("El serializador escapa &, < y comillas donde toca; escapar a mano siempre olvida un caso.","The serializer escapes &, < and quotes where needed; hand-escaping always misses a case."));
});
const XN=rows(`
dc|http://purl.org/dc/elements/1.1/|title|metadatos Dublin Core|Dublin Core metadata
atom|http://www.w3.org/2005/Atom|feed|un feed Atom|an Atom feed
xhtml|http://www.w3.org/1999/xhtml|p|XHTML dentro de otro XML|XHTML inside other XML
svg|http://www.w3.org/2000/svg|circle|gráficos SVG|SVG graphics
xlink|http://www.w3.org/1999/xlink|href|enlaces XLink|XLink links
soap|http://schemas.xmlsoap.org/soap/envelope/|Envelope|un sobre SOAP|a SOAP envelope
xs|http://www.w3.org/2001/XMLSchema|element|un esquema XSD|an XSD schema
xsi|http://www.w3.org/2001/XMLSchema-instance|type|instancias de esquema|schema instances
content|http://purl.org/rss/1.0/modules/content/|encoded|contenido completo RSS|full RSS content
media|http://search.yahoo.com/mrss/|thumbnail|medios en RSS|media in RSS
itunes|http://www.itunes.com/dtds/podcast-1.0.dtd|author|un podcast|a podcast
sm|http://www.sitemaps.org/schemas/sitemap/0.9|urlset|un sitemap|a sitemap
image|http://www.google.com/schemas/sitemap-image/1.1|image|imágenes en un sitemap|images in a sitemap
video|http://www.google.com/schemas/sitemap-video/1.1|video|videos en un sitemap|videos in a sitemap`);
XN.forEach(([p,uri,local,es,en],i)=>{
 const ex=L(`El prefijo ${p} es un apodo; la URI es la identidad real del namespace de ${es}.`,`The ${p} prefix is a nickname; the URI is the namespace's real identity for ${en}.`);
 M(`xml-ns-${i}`,"xml",2,"choice",L(`¿Cómo declaras el namespace de ${es}?`,`How do you declare the namespace for ${en}?`),"",`xmlns:${p}="${uri}"`,[`namespace:${p}="${uri}"`,`xmlns-${p}="${uri}"`,`${p}:xmlns="${uri}"`],ex);
 I(`xml-nsf-${i}`,"xml",2,"fill",L(`Completa el prefijo para usar <${p}:${local}> en ${es}.`,`Complete the prefix to use <${p}:${local}> in ${en}.`),`<raiz xmlns:___="${uri}"><${p}:${local}/></raiz>`,p,ex);
 M(`xml-nsd-${i}`,"xml",3,"debug",L(`El parser dice «prefijo no ligado» en ${es}. ¿La corrección?`,`The parser says “unbound prefix” in ${en}. The fix?`),`<raiz><${p}:${local}/></raiz>`,L(`Declarar xmlns:${p}="${uri}" en la raíz o un ancestro`,`Declare xmlns:${p}="${uri}" on the root or an ancestor`),[L(`Renombrar ${local} a mayúsculas`,`Uppercase ${local}`),L("Añadir encoding UTF-8","Add UTF-8 encoding"),L("Quitar la barra de cierre","Remove the closing slash")],ex);
 M(`xml-nsm-${i}`,"xml",2,"match",L(`Relaciona el prefijo ${p} (${es}) con su URI.`,`Match the ${p} prefix (${en}) with its URI.`),"",uri,[1,5,9].map(j=>XN[(i+j)%XN.length][1]),ex);
});
rows(`
cursos|weekly|0.9|cada semana|every week
blog|daily|0.8|cada día|every day
precios|monthly|0.7|cada mes|every month
cursos/xml|weekly|0.8|cada semana|every week
cursos/git|weekly|0.8|cada semana|every week
noticias|hourly|0.9|cada hora|every hour
contacto|yearly|0.4|casi nunca, una vez al año|almost never, once a year
ayuda|monthly|0.6|cada mes|every month
en/courses|weekly|0.8|cada semana|every week
tienda|daily|0.9|cada día|every day
archivo-2024|never|0.2|nunca, es archivo histórico|never, it is a historical archive
en/blog|daily|0.7|cada día|every day
lecciones/brevo|weekly|0.7|cada semana|every week
lecciones/mjs|weekly|0.7|cada semana|every week
terminos|yearly|0.3|una vez al año|once a year
eventos|daily|0.8|cada día|every day`).forEach(([p,f,pr,es,en],i)=>{
 const url=`https://cursos.example.com/${p}/`,ex=L(`En un sitemap, <loc> lleva la URL absoluta, priority va de 0.0 a 1.0 y changefreq es una pista honesta, no una orden.`,`In a sitemap, <loc> holds the absolute URL, priority runs 0.0 to 1.0 and changefreq is an honest hint, not an order.`);
 M(`xml-sm-${i}`,"xml",2,"choice",L(`¿Qué entrada de sitemap es válida para /${p}/?`,`Which sitemap entry is valid for /${p}/?`),"",`<url><loc>${url}</loc><changefreq>${f}</changefreq><priority>${pr}</priority></url>`,[`<url><loc>/${p}/</loc><priority>${pr}</priority></url>`,`<url><loc>${url}</loc><priority>2.5</priority></url>`,`<url><changefreq>${f}</changefreq><priority>${pr}</priority></url>`],ex);
 M(`xml-sme-${i}`,"xml",2,"error",L(`Google ignora esta entrada de /${p}/. ¿Por qué?`,`Google ignores this /${p}/ entry. Why?`),`<url><loc>/${p}/</loc><priority>${pr}</priority></url>`,L("<loc> debe ser una URL absoluta con protocolo y dominio","<loc> must be an absolute URL with protocol and domain"),[L(`priority ${pr} es ilegal`,`priority ${pr} is illegal`),L("Falta un DOCTYPE","A DOCTYPE is missing"),L("<url> necesita un id","<url> needs an id")],ex);
 M(`xml-sms-${i}`,"xml",2,"scenario",L(`La página /${p}/ cambia ${es}. ¿Qué changefreq declaras?`,`The /${p}/ page changes ${en}. Which changefreq do you declare?`),"",f,["always","sometimes","often"].filter(x=>x!==f).concat(f==="daily"?"yearly":"daily").slice(0,3),ex);
 I(`xml-smc-${i}`,"xml",3,"command",L(`Escribe el comando para comprobar que el sitemap de ${p} está bien formado, sin imprimirlo.`,`Write the command to check the ${p} sitemap is well-formed, without printing it.`),`sitemap-${p.replaceAll("/","-")}.xml`,`xmllint --noout sitemap-${p.replaceAll("/","-")}.xml`,L("xmllint --noout parsea y solo reporta errores: ideal antes de publicar o enviar el sitemap.","xmllint --noout parses and only reports errors: ideal before publishing or submitting the sitemap."));
});
rows(`
cursos|Modulos en Node|cursos-204
blog|XML sin miedo|blog-118
chat|Novedades del chat|chat-77
tienda|Ofertas de diciembre|tienda-31
podcast|Episodio 12|pod-12
escuela|Clase de Git|esc-45
noticias|Boletin semanal|not-209
cocina|Receta del viernes|coc-66
musica|Estrenos urbanos|mus-140
deportes|Resumen del juego|dep-88
codigo|Brevo en servidor|cod-52
comunidad|Avisos de la comunidad|com-19`).forEach(([s,title,g],i)=>{
 const ex=L(`En RSS 2.0, <channel> agrupa los <item>, pubDate usa formato RFC 822 y el guid estable evita duplicados en los lectores.`,`In RSS 2.0, <channel> groups the <item> elements, pubDate uses RFC 822 format and a stable guid prevents duplicates in readers.`);
 M(`xml-rss-${i}`,"xml",1,"choice",L(`En el feed «${s}», ¿dónde va el item «${title}»?`,`In the “${s}” feed, where does the “${title}” item go?`),"",L("Dentro de <channel>, junto a title, link y description del canal","Inside <channel>, next to the channel's title, link and description"),[L("Fuera de <rss>, como segunda raíz","Outside <rss>, as a second root"),L("Dentro de <title> del canal","Inside the channel's <title>"),L("En un comentario XML","In an XML comment")],ex);
 M(`xml-rssd-${i}`,"xml",3,"debug",L(`Algunos lectores fechan mal «${title}». ¿La corrección?`,`Some readers misdate “${title}”. The fix?`),`<item><title>${title}</title><pubDate>2026-12-14</pubDate></item>`,`<pubDate>Mon, 14 Dec 2026 09:00:00 GMT</pubDate>`,[`<pubDate>14/12/2026</pubDate>`,`<pubDate>ayer</pubDate>`,`<fecha>2026-12-14</fecha>`],ex);
 I(`xml-rssf-${i}`,"xml",2,"fill",L(`El guid de «${title}» es un id, no una URL. Completa el atributo.`,`The “${title}” guid is an id, not a URL. Complete the attribute.`),`<guid isPermaLink="___">${g}</guid>`,"false",ex);
 M(`xml-rsss-${i}`,"xml",2,"scenario",L(`Corriges el título «${title}» ya publicado. ¿Qué haces con el guid ${g}?`,`You fix the already-published “${title}” title. What do you do with guid ${g}?`),"",L("Dejarlo igual: es la identidad del item","Keep it the same: it is the item's identity"),[L("Generar uno nuevo cada vez","Generate a new one every time"),L("Borrar el guid","Delete the guid"),L("Poner la fecha de hoy como guid","Use today's date as the guid")],ex);
});
rows(`
chat|24|24|12|7|#53d8fb
moneda|32|32|16|10|#ffd23f
sol|48|48|24|12|#ff7a59
luna|24|24|10|8|#b78cff
punto|16|16|8|4|#3ecf8e
avatar|64|64|32|20|#4da3ff
sello|40|40|20|15|#ff5c8a
boton|56|56|28|18|#53d8fb
marcador|24|32|12|9|#ff7a59
disco|80|80|40|30|#222244
medalla|36|36|18|13|#ffd23f
senal|28|28|14|11|#3ecf8e`).forEach(([s,w,h,cx,r,c],i)=>{
 const code=`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${w} ${h}"><circle cx="${cx}" cy="${h/2}" r="${r}" fill="${c}"/></svg>`,ex=L(`Un SVG suelto es XML: namespace, comillas y cierres importan; viewBox define las coordenadas que luego escalan a cualquier tamaño.`,`A standalone SVG is XML: namespace, quotes and closing tags matter; viewBox defines coordinates that then scale to any size.`);
 N(`xml-svg-${i}`,"xml",2,"predict",L(`En el icono «${s}», ¿en qué x termina el círculo por la derecha?`,`In the “${s}” icon, at what x does the circle end on the right?`),code,+cx+ +r,L(`Centro ${cx} + radio ${r} = ${+cx+ +r}.`,`Center ${cx} + radius ${r} = ${+cx+ +r}.`));
 M(`xml-svgd-${i}`,"xml",2,"debug",L(`El archivo ${s}.svg no abre como XML. ¿La corrección?`,`The ${s}.svg file will not open as XML. The fix?`),`<svg xmlns="http://www.w3.org/2000/svg"><circle cx="${cx}" cy="${h/2}" r="${r}"></svg>`,L("Cerrar el círculo: <circle … /> o </circle>","Close the circle: <circle … /> or </circle>"),[L("Quitar el namespace","Remove the namespace"),L(`Cambiar r="${r}" por r=${r}`,`Change r="${r}" to r=${r}`),L("Añadir un <br>","Add a <br>")],ex);
 I(`xml-svgf-${i}`,"xml",1,"fill",L(`Completa el viewBox de «${s}»: empieza en 0 0 y mide ${w} por ${h}.`,`Complete the “${s}” viewBox: it starts at 0 0 and measures ${w} by ${h}.`),`<svg viewBox="___">`,`0 0 ${w} ${h}`,ex);
});
const XT=["string","integer","decimal","boolean","date","dateTime"];
rows(`
precio|decimal|29.99|gratis|un precio|a price
cantidad|integer|3|3.5|una cantidad de productos|a product quantity
activo|boolean|true|quizas|un interruptor|an on/off switch
fecha|date|2026-12-14|14/12/2026|un día|a day
creado|dateTime|2026-12-14T09:00:00|ayer|una marca de tiempo|a timestamp
nivel|integer|2|medio|un nivel de curso|a course level
descuento|decimal|0.15|quince|un descuento|a discount
edad|integer|29|veintinueve|una edad|an age
publicado|boolean|false|no se|si algo se publicó|whether something is published
inicio|date|2027-01-05|5 de enero|una fecha de inicio|a start date
total|decimal|84.50|ochenta|un total|a total
orden|integer|7|septimo|una posición|a position
visible|boolean|true|si|si algo se ve|whether something shows
actualizado|dateTime|2026-12-14T21:00:00|ahora|la última edición|the last edit`).forEach(([f,t,ok,bad,es,en],i)=>{
 const ex=L(`Un XSD convierte «se ve bien» en reglas: tipo, obligatoriedad y límites que un validador comprueba antes de que el dato entre.`,`An XSD turns “looks fine” into rules: type, requiredness and limits a validator checks before data gets in.`);
 M(`xml-xsd-${i}`,"xml",2,"match",L(`Relaciona ${es} («${ok}») con su tipo XSD.`,`Match ${en} (“${ok}”) with its XSD type.`),`<xs:element name="${f}" type="___"/>`,`xs:${t}`,XT.filter(x=>x!==t).slice(i%3,i%3+3).map(x=>`xs:${x}`),ex);
 M(`xml-xsds-${i}`,"xml",3,"scenario",L(`Llega <${f}>${bad}</${f}> y el esquema pide xs:${t}. ¿Qué debe pasar?`,`<${f}>${bad}</${f}> arrives and the schema requires xs:${t}. What should happen?`),"",L("La validación lo rechaza antes de guardarlo","Validation rejects it before storing it"),[L("Se guarda y se arregla algún día","Store it and fix it someday"),L("El parser lo convierte solo","The parser converts it by itself"),L("Se cambia el esquema a string","Change the schema to string")],ex);
 M(`xml-xsdb-${i}`,"xml",3,"best",L(`El atributo ${f} es obligatorio en cada registro. ¿Cómo lo declaras en XSD?`,`The ${f} attribute is mandatory on every record. How do you declare it in XSD?`),"",`<xs:attribute name="${f}" type="xs:${t}" use="required"/>`,[`<xs:attribute name="${f}" type="xs:${t}" use="optional"/>`,`<xs:attribute name="${f}" type="xs:${t}" minOccurs="0"/>`,`<!-- ${f} es obligatorio -->`],ex);
});
rows(`
factura|una factura XML de un proveedor|a supplier XML invoice
feed|un feed RSS importado|an imported RSS feed
catalogo|un catálogo que sube un vendedor|a catalog a seller uploads
config|un XML de configuración adjunto|an attached config XML
sitemap|un sitemap de otro sitio|another site's sitemap
svg|un SVG que sube un usuario|an SVG a user uploads
pedido|un pedido XML de un socio|a partner's XML order
perfil|una importación de perfiles|a profile import
clima|datos XML de una API externa|XML data from an external API
curso|un paquete de curso importado|an imported course package
menu|un menú XML de un restaurante|a restaurant's XML menu
envio|un aviso XML de logística|a logistics XML notice
libro|metadatos de una editorial|a publisher's metadata
evento|un calendario XML compartido|a shared XML calendar
pago|un reporte XML de pagos|a payments XML report
inventario|un inventario de un almacén|a warehouse inventory`).forEach(([root,es,en],i)=>{
 const ex=L(`XXE ocurre cuando el parser resuelve entidades externas de un DOCTYPE: la defensa es rechazar DTD o desactivar entidades externas, con límites de tamaño.`,`XXE happens when the parser resolves external entities from a DOCTYPE: the defense is rejecting DTDs or disabling external entities, with size limits.`);
 M(`xml-xxe-${i}`,"xml",3,"security",L(`Parseas ${es} en el servidor y trae una entidad SYSTEM. ¿Qué haces?`,`You parse ${en} on the server and it carries a SYSTEM entity. What do you do?`),`<!DOCTYPE ${root} [<!ENTITY x SYSTEM "file:///privado/datos.txt">]><${root}>&x;</${root}>`,L("Rechazar el DTD o parsear con entidades externas desactivadas","Reject the DTD or parse with external entities disabled"),[L("Resolverla: seguro es un dato útil","Resolve it: it is probably useful data"),L("Guardarla y mostrarla al usuario","Store it and show it to the user"),L("Cambiar el encoding a UTF-8","Change the encoding to UTF-8")],ex);
 M(`xml-xxed-${i}`,"xml",3,"debug",L(`Auditas el importador de ${es}. ¿Qué línea es el agujero?`,`You audit the importer for ${en}. Which line is the hole?`),`parser({ dtd:true, resolveExternalEntities:true, root:"${root}" })`,L("resolveExternalEntities:true con entrada no confiable","resolveExternalEntities:true on untrusted input"),[L(`El nombre de la raíz, ${root}`,`The root name, ${root}`),L("Usar un objeto de opciones","Using an options object"),L("Parsear en el servidor","Parsing on the server")],ex);
 M(`xml-xxes-${i}`,"xml",3,"scenario",L(`Un XML de ${es} pesa 2 KB pero sus entidades se expanden a gigabytes. ¿Defensa correcta?`,`An XML for ${en} weighs 2 KB but its entities expand to gigabytes. Correct defense?`),"",L("Rechazar DTD y limitar tamaño y tiempo de parseo","Reject DTDs and limit parse size and time"),[L("Comprar más memoria","Buy more memory"),L("Parsearlo dos veces","Parse it twice"),L("Convertirlo a HTML primero","Convert it to HTML first")],L("Es la «billion laughs»: sin DTD no hay entidades que explotar, y los límites cortan el resto.","That is “billion laughs”: without a DTD there are no entities to explode, and limits cut off the rest."));
});
XA.slice(0,16).forEach(([t,ch,a,v,cv,es,en],i)=>{
 const ex=L(`DOMParser con "application/xml" no lanza por XML roto: devuelve un documento con <parsererror>, y hay que comprobarlo.`,`DOMParser with "application/xml" does not throw on broken XML: it returns a document with <parsererror>, and you must check it.`);
 M(`xml-dom-${i}`,"xml",2,"choice",L(`¿Cómo parseas el XML de ${es} en el navegador?`,`How do you parse the XML for ${en} in the browser?`),"",`new DOMParser().parseFromString(texto, "application/xml")`,[`JSON.parse(texto)`,`new DOMParser().parseFromString(texto, "text/html")`,`document.innerHTML = texto`],ex);
 M(`xml-dome-${i}`,"xml",3,"error",L(`Este código lee <${t}> de ${es} y a veces explota. ¿Qué falta?`,`This code reads <${t}> from ${en} and sometimes blows up. What is missing?`),`const doc = new DOMParser().parseFromString(texto, "application/xml");\ndoc.querySelector("${t}").getAttribute("${a}");`,L("Comprobar doc.querySelector(\"parsererror\") antes de leer","Check doc.querySelector(\"parsererror\") before reading"),[L("Un DOCTYPE en el texto","A DOCTYPE in the text"),L(`Renombrar ${a}`,`Rename ${a}`),L("Usar innerHTML","Use innerHTML")],ex);
});
const ENT=[["&","&amp;"],["<","&lt;"],[">","&gt;"],['"',"&quot;"],["'","&apos;"]];
rows(`
catalogo|producto|un catálogo|a catalog
feed|item|un feed|a feed
curso|leccion|un curso|a course
tienda|pedido|una tienda|a shop
agenda|evento|una agenda|a calendar
chat|mensaje|un chat|a chat
blog|articulo|un blog|a blog
mapa|ruta|un mapa|a map
escuela|estudiante|una escuela|a school
musica|cancion|una biblioteca musical|a music library`).forEach(([root,ch,es,en],i)=>{
 const ex=L(`La declaración va primera, hay una sola raíz, y CDATA protege texto con < y & sin escapar cada carácter.`,`The declaration goes first, there is one root, and CDATA protects text with < and & without escaping every character.`);
 D(`xml-doc-${i}`,"xml",1,L(`Ordena el documento XML de ${es}.`,`Order the XML document for ${en}.`),[`<?xml version="1.0" encoding="UTF-8"?>`,`<!-- ${root} -->`,`<${root}>`,`<${ch}>…</${ch}>`,`</${root}>`],ex);
 M(`xml-cdata-${i}`,"xml",2,"choice",L(`Guardas código con < y & dentro de <${ch}> en ${es}. ¿Qué usas?`,`You store code with < and & inside <${ch}> in ${en}. What do you use?`),"",`<${ch}><![CDATA[if (a < b && ok) {}]]></${ch}>`,[`<${ch}>if (a < b && ok) {}</${ch}>`,`<${ch}><!-- if (a < b) --></${ch}>`,`<${ch} codigo="a < b"/>`],ex);
 const [sym,ent]=ENT[i%5];
 M(`xml-entm-${i}`,"xml",1,"match",L(`En ${es}, ¿qué entidad representa ${sym} cuando hace falta escaparlo?`,`In ${en}, which entity represents ${sym} when it must be escaped?`),"",ent,ENT.filter(x=>x[1]!==ent).slice(0,3).map(x=>x[1]),ex);
});

/* ================= .mjs / ESM en Node ================= */
const MOD=rows(`
precios|calcularTotal|sumar precios e impuestos|add prices and tax
auth|iniciarSesion|iniciar sesión de un usuario|sign a user in
chat|enviarMensaje|enviar un mensaje del chat|send a chat message
perfiles|cargarPerfil|cargar el perfil de alguien|load someone's profile
cursos|listarCursos|listar los cursos publicados|list published courses
progreso|guardarProgreso|guardar el progreso del estudiante|save student progress
busqueda|buscarCursos|buscar cursos por texto|search courses by text
fechas|formatearFecha|formatear una fecha para la pantalla|format a date for the screen
moneda|formatearPrecio|formatear un precio con su moneda|format a price with its currency
validacion|validarCorreo|validar la forma de un correo|validate an email's shape
carrito|anadirProducto|añadir un producto al carrito|add a product to the cart
pedidos|crearPedido|crear un pedido nuevo|create a new order
avisos|crearAviso|crear una notificación|create a notification
idioma|traducirTexto|traducir un texto de la interfaz|translate interface text
tema|aplicarTema|aplicar el tema oscuro o claro|apply the dark or light theme
config|leerConfig|leer la configuración del proyecto|read project settings
api|pedirDatos|pedir datos a una API|request data from an API
errores|registrarError|registrar un error con contexto|log an error with context
rutas|crearRuta|crear una ruta de la app|create an app route
permisos|puedeEditar|decidir si alguien puede editar|decide whether someone can edit
imagenes|crearMiniatura|crear una miniatura de imagen|create an image thumbnail
exportar|exportarCsv|exportar datos a CSV|export data to CSV`);
MOD.forEach(([f,fn,es,en],i)=>{
 const ex=L(`En ESM de Node, los imports relativos llevan extensión completa y las llaves { } piden un export con nombre exacto.`,`In Node ESM, relative imports carry the full extension and braces { } ask for an exactly named export.`);
 M(`mjs-mod-${i}`,"mjs",1,"choice",L(`src/app.mjs necesita ${fn} para ${es}. ¿Qué import?`,`src/app.mjs needs ${fn} to ${en}. Which import?`),"",`import { ${fn} } from "./${f}.mjs";`,[`import { ${fn} } from "./${f}";`,`const { ${fn} } = require("./${f}.mjs");`,`import ${fn} from "${f}";`],ex);
 I(`mjs-modf-${i}`,"mjs",1,"fill",L(`La función se llama ${fn} y sirve para ${es}. Completa su export con nombre.`,`The function is called ${fn} and is used to ${en}. Complete its named export.`),`export function ___() { /* … */ }`,fn,ex);
 M(`mjs-modd-${i}`,"mjs",2,"debug",L(`Node lanza ERR_MODULE_NOT_FOUND al ${es}. ¿La corrección?`,`Node throws ERR_MODULE_NOT_FOUND when trying to ${en}. The fix?`),`import { ${fn} } from "./${f}";`,L(`Añadir la extensión: "./${f}.mjs"`,`Add the extension: "./${f}.mjs"`),[L("Instalar el archivo con npm","Install the file with npm"),L("Cambiar a require()","Switch to require()"),L("Quitar las llaves { }","Remove the braces { }")],ex);
 I(`mjs-modc-${i}`,"mjs",2,"command",L(`Escribe el comando para revisar solo la sintaxis de src/${f}.mjs sin ejecutarlo.`,`Write the command to check only the syntax of src/${f}.mjs without running it.`),"",`node --check src/${f}.mjs`,L("node --check parsea el archivo y reporta errores de sintaxis sin correr su código.","node --check parses the file and reports syntax errors without running its code."));
 M(`mjs-modr-${i}`,"mjs",2,"refactor",L(`${fn} está copiada en app.mjs y panel.mjs. ¿Refactor correcto?`,`${fn} is copied in app.mjs and panel.mjs. Correct refactor?`),"",L(`Dejarla una vez en ${f}.mjs, exportarla e importarla en ambos`,`Keep it once in ${f}.mjs, export it and import it in both`),[L("Copiarla también a un tercer archivo","Copy it to a third file too"),L("Hacerla global con globalThis","Make it global with globalThis"),L("Ponerla en un comentario compartido","Put it in a shared comment")],L("Un módulo, una responsabilidad: un solo sitio que corregir cuando cambie la regla.","One module, one job: a single place to fix when the rule changes."));
 M(`mjs-modm-${i}`,"mjs",1,"match",L(`Relaciona ${fn} (${f}.mjs) con su trabajo.`,`Match ${fn} (${f}.mjs) with its job.`),"",L(cap(es),cap(en)),[1,6,13].map(j=>{const o=MOD[(i+j)%MOD.length];return L(cap(o[2]),cap(o[3]))}),ex);
 I(`mjs-modw-${i}`,"mjs",2,"write",L(`Escribe el import de ${fn} desde ./${f}.mjs con el alias ${fn}Local.`,`Write the import of ${fn} from ./${f}.mjs with the alias ${fn}Local.`),"",`import { ${fn} as ${fn}Local } from './${f}.mjs'`,L("as renombra al importar: útil cuando dos módulos exportan el mismo nombre.","as renames on import: useful when two modules export the same name."));
});
const BI=rows(`
fs/promises|readFile|leer archivos con promesas|read files with promises
path|join|unir partes de una ruta|join path parts
url|fileURLToPath|convertir import.meta.url en ruta|turn import.meta.url into a path
crypto|randomUUID|crear un id único seguro|create a secure unique id
os|homedir|saber la carpeta del usuario|find the user's home folder
util|promisify|convertir callbacks en promesas|turn callbacks into promises
events|EventEmitter|emitir y escuchar eventos|emit and listen to events
http|createServer|crear un servidor HTTP|create an HTTP server
assert|strictEqual|comprobar igualdad en pruebas|check equality in tests
test|test|escribir pruebas con el runner de Node|write tests with Node's runner
child_process|execFile|ejecutar un programa sin shell|run a program without a shell
stream/promises|pipeline|conectar streams con manejo de errores|connect streams with error handling
buffer|Buffer|trabajar con bytes|work with bytes
timers|setTimeout|programar una tarea con retraso|schedule a delayed task
readline|createInterface|leer líneas de la terminal|read lines from the terminal
process|env|leer variables de entorno|read environment variables`);
BI.forEach(([m,fn,es,en],i)=>{
 const ex=L(`El prefijo node: dice sin duda «esto viene con Node», sin instalar nada ni chocar con paquetes.`,`The node: prefix says unambiguously “this ships with Node”, with nothing to install and no package clashes.`);
 M(`mjs-bi-${i}`,"mjs",1,"choice",L(`Necesitas ${es}. ¿Qué import?`,`You need to ${en}. Which import?`),"",`import { ${fn} } from "node:${m}";`,[`import { ${fn} } from "./${m}.mjs";`,`const { ${fn} } = require("node:${m}");`,`import { ${fn} } from "node-${m}";`],ex);
 M(`mjs-bim-${i}`,"mjs",1,"match",L(`Relaciona node:${m} con su trabajo.`,`Match node:${m} with its job.`),"",L(cap(es),cap(en)),[2,7,11].map(j=>{const o=BI[(i+j)%BI.length];return L(cap(o[2]),cap(o[3]))}),ex);
 I(`mjs-bif-${i}`,"mjs",2,"fill",L(`Completa el módulo de Node para ${es}.`,`Complete the Node module to ${en}.`),`import { ${fn} } from "node:___";`,m,ex);
 B(`mjs-biv-${i}`,"mjs",1,L(`¿Verdadero o falso? Hay que instalar node:${m} con npm antes de usar ${fn}.`,`True or false? You must install node:${m} with npm before using ${fn}.`),"",false,ex);
});
["src/datos/cursos.json","public/img/logo.svg","src/lib/precios.mjs","docs/guia/xml.md","data/export/ventas.csv","src/chat/mensajes.mjs","assets/css/tema.css","tests/auth/auth.test.mjs","config/app/ajustes.json","uploads/fotos/perfil.webp","src/api/cliente.mjs","scripts/build/sitemap.mjs","public/audio/intro.mp3","data/rss/blog.xml","src/cursos/progreso.mjs","docs/api/brevo.md","backups/db/enero.sql","src/tienda/carrito.mjs","public/iconos/chat.svg","logs/servidor/error.log"].forEach((p,i)=>{
 const parts=p.split("/"),base=parts.at(-1),dir=parts.slice(0,-1).join("/"),ext="."+base.split(".").at(-1),ex=L(`node:path entiende rutas por piezas (carpeta, nombre, extensión); partir strings a mano se rompe con el primer caso raro.`,`node:path understands paths in pieces (folder, name, extension); splitting strings by hand breaks on the first odd case.`);
 M(`mjs-path-${i}`,"mjs",2,"predict",L(`¿Qué devuelve path.posix.basename("${p}")?`,`What does path.posix.basename("${p}") return?`),"",base,[dir,ext,p],ex);
 I(`mjs-pathf-${i}`,"mjs",2,"fill",L(`Escribe lo que devuelve path.posix.extname de esta ruta.`,`Write what path.posix.extname returns for this path.`),`path.posix.extname("${p}")`,ext,ex);
 M(`mjs-pathd-${i}`,"mjs",2,"choice",L(`¿Qué devuelve path.posix.dirname("${p}")?`,`What does path.posix.dirname("${p}") return?`),"",dir,[base,parts[0],p],ex);
});
rows(`
data|config.json|la configuración|the settings
data|cursos.json|el catálogo de cursos|the course catalog
logs|error.log|el registro de errores|the error log
export|ventas.csv|las ventas exportadas|the exported sales
public|sitemap.xml|el sitemap generado|the generated sitemap
public|feed.xml|el feed RSS|the RSS feed
data|progreso.json|el progreso guardado|the saved progress
plantillas|recibo.txt|una plantilla interna|an internal template
data|precios.json|la lista de precios|the price list
backups|usuarios.json|una copia de usuarios|a users backup
data|idiomas.json|las traducciones|the translations
docs|guia.md|la guía del proyecto|the project guide
data|pedidos.json|los pedidos del día|today's orders
export|notas.csv|las notas de la clase|the class grades
data|tema.json|el tema elegido|the chosen theme
logs|accesos.log|el registro de accesos|the access log
data|menu.json|el menú del restaurante|the restaurant menu
public|robots.txt|las reglas para buscadores|the crawler rules`).forEach(([d,f,es,en],i)=>{
 const ex=L(`fs/promises devuelve promesas: await entrega el texto; sin await solo tienes la promesa.`,`fs/promises returns promises: await hands you the text; without await you only hold the promise.`);
 M(`mjs-fs-${i}`,"mjs",2,"choice",L(`¿Cómo lees ${es} en un .mjs?`,`How do you read ${en} in an .mjs?`),"",`const texto = await readFile("${d}/${f}", "utf8");`,[`const texto = readFile("${d}/${f}");`,`const texto = require("${d}/${f}");`,`const texto = await readFile("${d}/${f}", "utf8").texto;`],ex);
 M(`mjs-fsd-${i}`,"mjs",2,"debug",L(`texto.trim is not a function al leer ${es}. ¿Por qué?`,`texto.trim is not a function when reading ${en}. Why?`),`const texto = readFile("${d}/${f}", "utf8");\ntexto.trim();`,L("Falta await: texto es una promesa, no un string","await is missing: texto is a promise, not a string"),[L("El archivo es demasiado grande","The file is too large"),L("trim no existe en Node","trim does not exist in Node"),L("utf8 está mal escrito","utf8 is misspelled")],ex);
 M(`mjs-fss-${i}`,"mjs",3,"security",L(`Un usuario pide ${f} u otro archivo dentro de ${d}/ escribiendo su nombre. ¿Cómo evitas que salga con ../?`,`A user requests ${f} or another file inside ${d}/ by typing its name. How do you stop ../ escapes?`),"",L(`Resolver la ruta y rechazarla si no queda dentro de ${d}/`,`Resolve the path and reject it if it does not stay inside ${d}/`),[L("Confiar en que nadie escribirá ../","Trust nobody will type ../"),L("Quitar solo el primer ../","Remove only the first ../"),L("Esconder el campo en la interfaz","Hide the field in the interface")],L("Path traversal se corta comprobando la ruta final resuelta contra la carpeta permitida, no con reemplazos sueltos.","Path traversal is stopped by checking the final resolved path against the allowed folder, not with loose replacements."));
 M(`mjs-fsb-${i}`,"mjs",3,"best",L(`Vas a escribir ${d}/${f} y la carpeta puede no existir. ¿Mejor práctica?`,`You will write ${d}/${f} and the folder may not exist. Best practice?`),"",`await mkdir("${d}", { recursive: true });\nawait writeFile("${d}/${f}", datos);`,[`await writeFile("${d}/${f}", datos);`,`exec("mkdir ${d}")`,`await rm("${d}", { recursive: true });`],L("mkdir recursive crea lo que falta y no falla si ya existe: el script funciona en una máquina limpia.","Recursive mkdir creates what is missing and does not fail if it exists: the script works on a clean machine."));
});
rows(`
tienda|app.js|la tienda|the shop
chat|servidor.js|el chat|the chat
cursos|index.js|la academia|the academy
blog|generar.js|el blog|the blog
panel|panel.js|el panel interno|the internal panel
api|rutas.js|la API|the API
juego|juego.js|el juego|the game
escuela|clases.js|la escuela|the school
musica|listas.js|la app de música|the music app
cocina|recetas.js|la app de cocina|the cooking app
viajes|reservas.js|las reservas|the bookings
foro|hilos.js|el foro|the forum
radio|programa.js|la radio|the radio
salud|citas.js|las citas|the appointments
libros|catalogo.js|la librería|the bookshop
deportes|resultados.js|los resultados|the scores
fotos|galeria.js|la galería|the gallery
tareas|tablero.js|el tablero|the board`).forEach(([s,f,es,en],i)=>{
 const ex=L(`.mjs siempre es ESM; .js depende de "type" en package.json; .cjs siempre es CommonJS.`,`An .mjs is always ESM; .js depends on "type" in package.json; .cjs is always CommonJS.`);
 M(`mjs-pkg-${i}`,"mjs",2,"scenario",L(`${cap(es)} usa import en ${f}, pero package.json no declara "type" y Node se queja. ¿Soluciones válidas?`,`${cap(en)} uses import in ${f}, but package.json declares no "type" and Node complains. Valid fixes?`),"",L(`Añadir "type":"module" o renombrar a ${f.replace(".js",".mjs")}`,`Add "type":"module" or rename to ${f.replace(".js",".mjs")}`),[L("Añadir \"type\":\"commonjs\"","Add \"type\":\"commonjs\""),L("Borrar package.json y los imports","Delete package.json and the imports"),L("Escribir los imports en comentarios","Write the imports in comments")],ex);
 B(`mjs-pkgv-${i}`,"mjs",1,L(`¿Verdadero o falso? ${f.replace(".js",".mjs")} de ${es} es ESM aunque package.json diga "type":"commonjs".`,`True or false? ${en}'s ${f.replace(".js",".mjs")} is ESM even if package.json says "type":"commonjs".`),"",true,ex);
 M(`mjs-pkge-${i}`,"mjs",2,"error",L(`¿Por qué falla este .mjs de ${es}?`,`Why does this .mjs for ${en} fail?`),`const fs = require("node:fs");\n// ${f.replace(".js",".mjs")}`,L("require no está definido en ESM: se usa import","require is not defined in ESM: use import"),[L("node:fs no existe","node:fs does not exist"),L("Falta un punto y coma","A semicolon is missing"),L("fs es palabra reservada","fs is a reserved word")],ex);
});
rows(`
pdf|exportarPdf|exportar a PDF|export to PDF
admin|cargarAdmin|abrir el panel de administración|open the admin panel
graficos|dibujarGrafico|dibujar gráficos|draw charts
mapas|cargarMapa|cargar el mapa|load the map
pagos|abrirPago|abrir el pago|open checkout
video|reproducirVideo|reproducir video|play video
editor|cargarEditor|cargar el editor rico|load the rich editor
informes|generarInforme|generar informes|generate reports
idiomas|cargarIdioma|cargar un idioma extra|load an extra language
copias|hacerCopia|hacer una copia de seguridad|make a backup
buscador|buscarAvanzado|buscar con filtros|search with filters
calendario|cargarCalendario|cargar el calendario|load the calendar
firmas|firmarDocumento|firmar un documento|sign a document
envios|calcularEnvio|calcular un envío|calculate shipping
estadisticas|resumirDatos|resumir estadísticas|sum up statistics
importador|importarXml|importar XML|import XML
impresora|imprimirRecibo|imprimir un recibo|print a receipt
sincronia|sincronizarDatos|sincronizar datos|sync data`).forEach(([f,fn,es,en],i)=>{
 const ex=L(`import() dinámico carga bajo demanda y devuelve una promesa; los ciclos entre módulos pueden entregar valores aún sin inicializar.`,`Dynamic import() loads on demand and returns a promise; module cycles can hand over not-yet-initialized values.`);
 M(`mjs-dyn-${i}`,"mjs",3,"choice",L(`Solo quieres cargar ${f}.mjs cuando el usuario pide ${es}. ¿Qué código?`,`You only want to load ${f}.mjs when the user asks to ${en}. Which code?`),"",`const { ${fn} } = await import("./${f}.mjs");`,[`import { ${fn} } from "./${f}.mjs";`,`const ${fn} = require("./${f}.mjs");`,`await fetch("./${f}.mjs");`],ex);
 M(`mjs-dyns-${i}`,"mjs",3,"scenario",L(`app.mjs importa ${f}.mjs y ${f}.mjs importa estado de app.mjs; a veces llega undefined. ¿Arreglo de fondo?`,`app.mjs imports ${f}.mjs and ${f}.mjs imports state from app.mjs; sometimes it is undefined. Root fix?`),"",L("Mover el estado compartido a un tercer módulo sin ciclos","Move the shared state to a third, cycle-free module"),[L("Añadir un setTimeout y esperar","Add a setTimeout and hope"),L("Importar dos veces el mismo archivo","Import the same file twice"),L("Renombrar app.mjs a app.js","Rename app.mjs to app.js")],ex);
 M(`mjs-dynd-${i}`,"mjs",3,"debug",L(`__dirname is not defined en ${f}.mjs. ¿La corrección ESM?`,`__dirname is not defined in ${f}.mjs. The ESM fix?`),"",`import { fileURLToPath } from "node:url";\nimport { dirname } from "node:path";\nconst carpeta = dirname(fileURLToPath(import.meta.url));`,[`const carpeta = __dirname;`,`const carpeta = process.cwd();`,`import __dirname from "node:path";`],L("import.meta.url es la URL del módulo; fileURLToPath + dirname dan su carpeta real, no la de la terminal.","import.meta.url is the module's URL; fileURLToPath + dirname give its real folder, not the terminal's."));
 M(`mjs-dynb-${i}`,"mjs",3,"best",L(`Al arrancar ${f}.mjs necesitas dos lecturas independientes con top-level await. ¿Mejor forma?`,`On startup ${f}.mjs needs two independent reads with top-level await. Best way?`),"",L("await Promise.all([leerA(), leerB()]) para esperarlas en paralelo","await Promise.all([leerA(), leerB()]) to await them in parallel"),[L("Esperar una, dormir un segundo y luego la otra","Await one, sleep a second, then the other"),L("No esperar ninguna y usar las promesas como datos","Await neither and use the promises as data"),L("Bloquear con un bucle while","Block with a while loop")],L("Top-level await es legal en .mjs, pero lo independiente se pide junto con Promise.all.","Top-level await is legal in .mjs, but independent work is requested together with Promise.all."));
});
MOD.slice(0,16).forEach(([f,fn,es,en],i)=>{
 const ex=L(`Namespace (* as), default y re-export son tres puertas distintas del mismo sistema de módulos; elige la que diga tu intención.`,`Namespace (* as), default and re-export are three different doors in one module system; pick the one that states your intent.`);
 M(`mjs-exp-${i}`,"mjs",2,"choice",L(`¿Cómo importas todo ${f}.mjs bajo el nombre ${f}?`,`How do you import all of ${f}.mjs under the name ${f}?`),"",`import * as ${f} from "./${f}.mjs";`,[`import ${f}.* from "./${f}.mjs";`,`import all ${f} from "./${f}.mjs";`,`const ${f} = import("./${f}.mjs").todo;`],ex);
 I(`mjs-expf-${i}`,"mjs",2,"fill",L(`Si ${fn} es la exportación principal de ${f}.mjs, completa la palabra.`,`If ${fn} is ${f}.mjs's main export, complete the word.`),`export ___ function ${fn}() {}`,"default",ex);
 M(`mjs-expr-${i}`,"mjs",3,"refactor",L(`Media app importa rutas profundas para ${es}. ¿Cómo das una puerta pública en index.mjs?`,`Half the app imports deep paths to ${en}. How do you give index.mjs a public door?`),"",`export { ${fn} } from "./${f}.mjs";`,[`import { ${fn} } from "./${f}.mjs";`,`globalThis.${fn} = ${fn};`,`export * from "../";`],ex);
});
rows(`
sincronizar|PAGOS_TOKEN|cursos|sincronizar cursos|sync courses
importar|IMPORT_TOKEN|xml|importar XML|import XML
respaldar|BACKUP_KEY|diario|hacer la copia diaria|make the daily backup
publicar|DEPLOY_TOKEN|produccion|publicar a producción|deploy to production
limpiar|ADMIN_TOKEN|logs|limpiar registros|clean logs
exportar|EXPORT_KEY|ventas|exportar ventas|export sales
indexar|SEARCH_TOKEN|blog|indexar el blog|index the blog
migrar|DB_TOKEN|usuarios|migrar usuarios|migrate users
revisar|AUDIT_KEY|permisos|revisar permisos|audit permissions
generar|BUILD_TOKEN|sitemap|generar el sitemap|generate the sitemap
sincronizar-precios|PRECIOS_TOKEN|tienda|sincronizar precios|sync prices
avisar|AVISOS_KEY|clases|avisar de clases|send class notices
archivar|ARCHIVO_TOKEN|pedidos|archivar pedidos|archive orders
verificar|VERIFY_KEY|dominios|verificar dominios|verify domains`).forEach(([s,v,arg,es,en],i)=>{
 const ex=L(`process.argv[2] es el primer argumento tuyo, y los secretos viven en variables de entorno del servidor, nunca en el código.`,`process.argv[2] is your first argument, and secrets live in server environment variables, never in code.`);
 I(`mjs-cli-${i}`,"mjs",2,"command",L(`Escribe el comando para ${es} pasando el argumento ${arg}.`,`Write the command to ${en} passing the ${arg} argument.`),`scripts/${s}.mjs`,`node scripts/${s}.mjs ${arg}`,ex);
 M(`mjs-clip-${i}`,"mjs",2,"predict",L(`Al correr el script para ${es}, ¿qué vale process.argv[2]?`,`When running the script to ${en}, what is process.argv[2]?`),`node scripts/${s}.mjs ${arg}`,arg,["node",`scripts/${s}.mjs`,"undefined"],ex);
 M(`mjs-clis-${i}`,"mjs",3,"security",L(`El script para ${es} necesita una clave. ¿De dónde sale?`,`The script to ${en} needs a key. Where does it come from?`),"",`const clave = process.env.${v};`,[`const clave = "clave-real-pegada-en-el-codigo";`,`const clave = process.argv[2];`,`import { clave } from "./secreto-publico.mjs";`],ex);
});
MOD.slice(0,12).forEach(([f,fn,es,en],i)=>{
 D(`mjs-ord-${i}`,"mjs",1,L(`Ordena crear y usar ${f}.mjs para ${es}.`,`Order creating and using ${f}.mjs to ${en}.`),[L(`Escribir ${fn} en ${f}.mjs`,`Write ${fn} in ${f}.mjs`),`export { ${fn} };`,`import { ${fn} } from "./${f}.mjs";`,`node src/app.mjs`],L("Primero existe y se exporta; después se importa con extensión y se ejecuta la entrada.","First it exists and is exported; then it is imported with extension and the entry runs."));
 I(`mjs-test-${i}`,"mjs",2,"command",L(`Escribe el comando para correr solo la prueba de ${f} con el runner de Node.`,`Write the command to run only the ${f} test with Node's runner.`),`tests/${f}.test.mjs`,`node --test tests/${f}.test.mjs`,L("node --test ejecuta pruebas de node:test sin instalar un framework.","node --test runs node:test tests without installing a framework."));
});

/* ================= Git / GitHub ================= */
const REPO=rows(`
chat-app|fix/chat-scroll|src/chat.js|fix: chat scroll|el chat|the chat
tienda|feat/carrito|src/carrito.js|feat: add cart|la tienda|the shop
academia|feat/lecciones-xml|src/cursos.js|feat: xml lessons|la academia|the academy
blog|fix/sitemap|scripts/sitemap.mjs|fix: sitemap urls|el blog|the blog
panel|feat/tema-oscuro|src/tema.css|feat: dark theme|el panel|the panel
api|fix/permisos|src/permisos.mjs|fix: edit permissions|la API|the API
juego|feat/niveles|src/niveles.js|feat: new levels|el juego|the game
escuela|fix/notas|src/notas.js|fix: grade average|la escuela|the school
musica|feat/listas|src/listas.js|feat: playlists|la app de música|the music app
cocina|fix/busqueda|src/recetas.js|fix: recipe search|la app de cocina|the cooking app
viajes|feat/reservas|src/reservas.js|feat: bookings|las reservas|the bookings
foro|fix/hilos|src/hilos.js|fix: thread order|el foro|the forum
radio|feat/programacion|src/programa.js|feat: schedule|la radio|the radio
citas|fix/horarios|src/citas.js|fix: time zones|las citas|the appointments
libreria|feat/catalogo|src/catalogo.js|feat: catalog|la librería|the bookshop
deportes|fix/resultados|src/resultados.js|fix: live scores|los deportes|the sports app
fotos|feat/galeria|src/galeria.js|feat: gallery|la galería|the gallery
tareas|fix/tablero|src/tablero.js|fix: board drag|el tablero|the board
correo|feat/plantillas|src/correo.mjs|feat: email templates|el correo|the mailer
mapas|fix/rutas|src/rutas.js|fix: route lines|los mapas|the maps
comunidad|feat/perfiles|src/perfiles.js|feat: profiles|la comunidad|the community
codigo|feat/practicas|src/practicas.js|feat: practice sets|la app de código|the coding app`);
REPO.forEach(([r,br,f,msg,es,en],i)=>{
 const ex=L(`El flujo sano de ${es}: rama propia, cambios preparados con add, commit con mensaje claro y Pull Request para revisar antes de main.`,`The healthy flow for ${en}: your own branch, changes staged with add, a clearly messaged commit and a Pull Request to review before main.`);
 I(`git-br-${i}`,"git",1,"command",L(`En ${r}, escribe el comando para crear y entrar a la rama ${br}.`,`In ${r}, write the command to create and enter the ${br} branch.`),"",`git switch -c ${br}`,ex);
 I(`git-add-${i}`,"git",1,"command",L(`En ${r}, escribe el comando para preparar solo ${f} para el commit.`,`In ${r}, write the command to stage only ${f} for the commit.`),"",`git add ${f}`,ex);
 I(`git-com-${i}`,"git",1,"command",L(`En ${r}, escribe el comando de commit con el mensaje exacto «${msg}».`,`In ${r}, write the commit command with the exact message “${msg}”.`),"",`git commit -m "${msg}"`,ex);
 M(`git-st-${i}`,"git",2,"choice",L(`En ${r}, git status --short muestra esto. ¿Qué significa?`,`In ${r}, git status --short shows this. What does it mean?`),` M ${f}`,L("Modificado en tu carpeta, aún sin preparar (sin add)","Modified in your folder, not yet staged (no add)"),[L("Ya está en el último commit","It is already in the last commit"),L("Está preparado y listo para commit","It is staged and ready to commit"),L("Git lo está ignorando","Git is ignoring it")],L("En --short, la segunda columna es la carpeta de trabajo y la primera lo preparado.","In --short, the second column is the working folder and the first is what is staged."));
 D(`git-ord-${i}`,"git",1,L(`Ordena el flujo de ${br} en ${r} hasta pedir revisión.`,`Order the ${br} flow in ${r} up to asking for review.`),[`git switch -c ${br}`,L(`Editar ${f} y probarlo`,`Edit ${f} and test it`),`git add ${f}`,`git commit -m "${msg}"`,`git push -u origin ${br}`,L("Abrir el Pull Request hacia main","Open the Pull Request into main")],ex);
 M(`git-rej-${i}`,"git",3,"scenario",L(`Tu push de ${br} en ${r} es rechazado: el remoto tiene commits que no tienes. ¿Qué haces?`,`Your ${br} push in ${r} is rejected: the remote has commits you lack. What do you do?`),"",L("git fetch, integrar esos commits (merge o rebase), probar y empujar de nuevo","git fetch, integrate those commits (merge or rebase), test and push again"),[L("git push --force sin mirar","git push --force without looking"),L("Borrar la rama remota","Delete the remote branch"),L("Clonar el repo en otra carpeta y copiar a mano","Clone the repo elsewhere and copy by hand")],L("Un rechazo non-fast-forward protege el trabajo ajeno; --force a ciegas puede borrarlo.","A non-fast-forward rejection protects other people's work; blind --force can erase it."));
 M(`git-msg-${i}`,"git",1,"best",L(`¿Qué mensaje de commit ayuda dentro de seis meses en ${r}?`,`Which commit message helps six months from now in ${r}?`),"",msg,["cambios","final final 2","asdf"],L("Un buen mensaje dice qué tipo de cambio es y qué toca, no cómo te sentías.","A good message says what kind of change it is and what it touches, not how you felt."));
});
REPO.slice(0,18).forEach(([r,br,f,msg,es,en],i)=>{
 const ex=L(`Deshacer en Git depende de dónde está el cambio: carpeta, zona preparada, commit local o commit ya compartido.`,`Undoing in Git depends on where the change is: folder, staging area, local commit or already-shared commit.`);
 I(`git-restore-${i}`,"git",2,"command",L(`En ${r} quieres descartar a propósito tus cambios sin preparar en ${f}. Escribe el comando.`,`In ${r} you deliberately want to discard your unstaged changes in ${f}. Write the command.`),"",`git restore ${f}`,ex);
 I(`git-unstage-${i}`,"git",2,"command",L(`En ${r}, ${f} está preparado pero no debe ir en este commit; conserva tus cambios. Escribe el comando.`,`In ${r}, ${f} is staged but should not be in this commit; keep your changes. Write the command.`),"",`git restore --staged ${f}`,ex);
 M(`git-soft-${i}`,"git",3,"choice",L(`El commit «${msg}» en ${r} es local y quieres rehacerlo conservando los cambios preparados. ¿Qué usas?`,`The “${msg}” commit in ${r} is local and you want to redo it keeping changes staged. What do you use?`),"","git reset --soft HEAD~1",["git reset --hard HEAD~1","git revert HEAD","git clean -fd"],ex);
 M(`git-revert-${i}`,"git",3,"scenario",L(`«${msg}» ya está en main de ${r} y el equipo lo bajó, pero hay que deshacerlo. ¿Cómo?`,`“${msg}” is already on ${r}'s main and the team pulled it, but it must be undone. How?`),"",L("git revert: un commit nuevo que invierte el cambio","git revert: a new commit that reverses the change"),[L("git reset --hard y push --force a main","git reset --hard and push --force to main"),L("Borrar el repositorio y empezar","Delete the repository and start over"),L("Editar el historial de cada compañero","Edit every teammate's history")],ex);
});
REPO.slice(2,18).forEach(([r,br,f,msg,es,en],i)=>{
 const ex=L(`Un conflicto no es un desastre: Git marca las dos versiones, tú decides el texto final, pruebas, haces add y commit.`,`A conflict is not a disaster: Git marks both versions, you decide the final text, test, add and commit.`);
 M(`git-confd-${i}`,"git",3,"debug",L(`${cap(es)} rompe al arrancar tras un merge en ${r}. ¿Qué quedó en ${f}?`,`${cap(en)} breaks on startup after a merge in ${r}. What was left in ${f}?`),`<<<<<<< HEAD\nconst tema = "oscuro";\n=======\nconst tema = "claro";\n>>>>>>> ${br}`,L("Los marcadores de conflicto sin resolver","Unresolved conflict markers"),[L("Un comentario de Git inofensivo","A harmless Git comment"),L("La firma del commit","The commit signature"),L("Un archivo binario","A binary file")],ex);
 D(`git-conf-${i}`,"git",2,L(`Ordena resolver el conflicto de ${f} en ${r}.`,`Order resolving the ${f} conflict in ${r}.`),[L("Leer ambas versiones entre los marcadores","Read both versions between the markers"),L("Dejar el texto final y borrar los marcadores","Keep the final text and delete the markers"),L("Probar que la app funciona","Test that the app works"),`git add ${f}`,L("Completar el commit de merge","Complete the merge commit")],ex);
 M(`git-confq-${i}`,"git",2,"choice",L(`En el conflicto de ${r}, ¿qué hay tras <<<<<<< HEAD?`,`In the ${r} conflict, what follows <<<<<<< HEAD?`),"",L("La versión de tu rama actual","Your current branch's version"),[L(`La versión de ${br} siempre`,`The ${br} version, always`),L("El ancestro común","The common ancestor"),L("Un error de sintaxis de Git","A Git syntax error")],ex);
 I(`git-merge-${i}`,"git",2,"command",L(`Estás en main de ${r}. Escribe el comando para fusionar ${br}.`,`You are on ${r}'s main. Write the command to merge ${br}.`),"",`git merge ${br}`,ex);
});
REPO.slice(4,20).forEach(([r,br,f,msg,es,en],i)=>{
 const ex=L(`origin es tu copia en GitHub; un Pull Request compara tu rama contra una base y se actualiza con cada push a la misma rama.`,`origin is your GitHub copy; a Pull Request compares your branch against a base and updates with every push to the same branch.`);
 I(`git-push-${i}`,"git",1,"command",L(`Escribe el primer push de ${br} en ${r}, dejando el seguimiento puesto.`,`Write the first push of ${br} in ${r}, setting up tracking.`),"",`git push -u origin ${br}`,ex);
 M(`git-pr-${i}`,"git",2,"choice",L(`Abres el PR de ${br} en ${r} para entrar a main. ¿Base y compare?`,`You open the ${br} PR in ${r} to land on main. Base and compare?`),"",L(`base: main · compare: ${br}`,`base: main · compare: ${br}`),[L(`base: ${br} · compare: main`,`base: ${br} · compare: main`),L("base: origin · compare: HEAD","base: origin · compare: HEAD"),L("Da igual, GitHub adivina","It does not matter, GitHub guesses")],ex);
 M(`git-prs-${i}`,"git",2,"scenario",L(`La revisión del PR de ${br} pide un arreglo en ${f}. ¿Cómo lo entregas?`,`The ${br} PR review asks for a fix in ${f}. How do you deliver it?`),"",L(`Commit en ${br} y push: el mismo PR se actualiza`,`Commit on ${br} and push: the same PR updates`),[L("Abrir un PR nuevo por cada arreglo","Open a new PR for every fix"),L("Empujar directo a main","Push straight to main"),L("Mandar el archivo por chat","Send the file over chat")],ex);
 M(`git-prb-${i}`,"git",2,"best",L(`¿Qué descripción de PR ayuda a quien revisa ${br} en ${r}?`,`Which PR description helps whoever reviews ${br} in ${r}?`),"",L("Qué cambia, por qué, cómo lo probaste y qué queda fuera","What changes, why, how you tested it and what is out of scope"),[L("«Cambios» y nada más","“Changes” and nothing else"),L("El diff pegado otra vez","The diff pasted again"),L("Una disculpa larga sin datos","A long apology with no data")],ex);
});
REPO.slice(0,14).forEach(([r,br,f,msg,es,en],i)=>{
 const ex=L(`stash guarda trabajo a medias para cambiar de rama limpio; por defecto no incluye archivos sin rastrear.`,`stash shelves half-done work so you can switch branches cleanly; by default it excludes untracked files.`);
 I(`git-stash-${i}`,"git",2,"command",L(`En ${r}, guarda tu trabajo a medias con el mensaje wip-${r}. Escribe el comando.`,`In ${r}, shelve your half-done work with the message wip-${r}. Write the command.`),"",`git stash push -m "wip-${r}"`,ex);
 M(`git-stashq-${i}`,"git",2,"choice",L(`En ${r} quieres recuperar el stash y quitarlo de la lista si aplica bien. ¿Qué usas?`,`In ${r} you want the stash back and off the list if it applies cleanly. What do you use?`),"","git stash pop",["git stash drop","git stash list","git stash clear"],ex);
 M(`git-stashs-${i}`,"git",3,"scenario",L(`Tu stash en ${r} dejó fuera un archivo nuevo sin rastrear. ¿Qué faltó?`,`Your stash in ${r} left out a new untracked file. What was missing?`),"",L("La opción -u para incluir archivos sin rastrear","The -u option to include untracked files"),[L("Un commit vacío primero","An empty commit first"),L("git push antes del stash","git push before the stash"),L("Borrar .gitignore","Deleting .gitignore")],ex);
});
rows(`
tests|npm test|CI_TOKEN|las pruebas|the tests
build|npm run build|BUILD_TOKEN|la compilación|the build
lint|npm run lint|LINT_TOKEN|el estilo de código|code style
deploy|npm run deploy|DEPLOY_TOKEN|el despliegue|the deploy
sitemap|node scripts/sitemap.mjs|SITEMAP_TOKEN|el sitemap|the sitemap
copia|node scripts/copia.mjs|BACKUP_KEY|la copia diaria|the daily backup
enlaces|npm run enlaces|LINKS_TOKEN|los enlaces internos|internal links
tipos|npm run tipos|TYPES_TOKEN|los tipos|the types
accesibilidad|npm run a11y|A11Y_TOKEN|la accesibilidad|accessibility
imagenes|node scripts/imagenes.mjs|IMAGES_KEY|las imágenes|the images
datos|node scripts/datos.mjs|DATA_TOKEN|los datos|the data
humo|npm run humo|SMOKE_TOKEN|la prueba de humo|the smoke test
paquete|npm pack|PACK_TOKEN|el paquete|the package
documentos|npm run docs|DOCS_TOKEN|la documentación|the docs
seguridad|npm audit --audit-level=high|AUDIT_TOKEN|las dependencias|the dependencies
publicar|npm run publicar|PUBLISH_KEY|la publicación|publishing`).forEach(([w,cmd,sec,es,en],i)=>{
 const ex=L(`Un workflow de Actions es YAML en .github/workflows: un evento lo despierta, uses trae acciones y run corre comandos; los secretos salen de GitHub Secrets.`,`An Actions workflow is YAML in .github/workflows: an event wakes it, uses brings actions and run runs commands; secrets come from GitHub Secrets.`);
 M(`git-act-${i}`,"git",2,"choice",L(`¿Cómo despiertas el workflow de ${es} solo al empujar a main?`,`How do you wake the ${en} workflow only on pushes to main?`),"","on:\n  push:\n    branches: [main]",["on: siempre","cuando: push a main","on:\n  pull_request:\n    branches: [todas]"],ex);
 M(`git-actd-${i}`,"git",3,"debug",L(`El workflow de ${es} no corre el comando. ¿La corrección?`,`The ${en} workflow does not run the command. The fix?`),`steps:\n  - uses: actions/checkout@v4\n  - uses: ${cmd}`,L(`Los comandos van con run: ${cmd}`,`Commands go with run: ${cmd}`),[L("Quitar actions/checkout","Remove actions/checkout"),L("Escribir el YAML con tabulaciones","Write the YAML with tabs"),L("Moverlo fuera de .github/workflows","Move it out of .github/workflows")],ex);
 M(`git-acts-${i}`,"git",3,"security",L(`El workflow de ${es} necesita ${sec}. ¿Cómo entra sin filtrarse?`,`The ${en} workflow needs ${sec}. How does it get in without leaking?`),"","env:\n  "+sec+": ${{ secrets."+sec+" }}",[`${sec}: clave-real-en-el-yaml`,`run: echo $${sec}`,`# ${sec} pegado en un comentario`],L("Los secretos viven en GitHub Secrets y entran por env; nunca en el YAML, el código ni los registros.","Secrets live in GitHub Secrets and enter through env; never in YAML, code or logs."));
 M(`git-actr-${i}`,"git",3,"refactor",L(`El workflow de ${es} repite el mismo job para Node 20 y 22. ¿Refactor?`,`The ${en} workflow repeats the same job for Node 20 and 22. Refactor?`),"",L("Un solo job con strategy.matrix de versiones","One job with a strategy.matrix of versions"),[L("Dos archivos casi iguales para siempre","Two near-identical files forever"),L("Probar solo la versión vieja","Test only the old version"),L("Copiar los pasos dentro de cada paso","Copy the steps inside each step")],ex);
});
REPO.slice(3,17).forEach(([r,br,f,msg,es,en],i)=>{
 const ex=L(`GitHub Pages de proyecto vive bajo /${r}/: las rutas absolutas y las mayúsculas del nombre importan de verdad.`,`A project GitHub Pages site lives under /${r}/: absolute paths and filename case truly matter.`);
 M(`git-pages-${i}`,"git",3,"scenario",L(`${cap(es)} se ve sin estilos en Pages: el HTML pide /assets/app.css. ¿Por qué?`,`${cap(en)} shows unstyled on Pages: the HTML asks for /assets/app.css. Why?`),"",L(`La ruta absoluta sale de /${r}/ y da 404; usa ruta relativa o la base del repo`,`The absolute path escapes /${r}/ and 404s; use a relative path or the repo base`),[L("Pages no sirve CSS","Pages does not serve CSS"),L("Falta un Pull Request","A Pull Request is missing"),L("El CSS necesita un secreto","The CSS needs a secret")],ex);
 M(`git-pagesq-${i}`,"git",2,"choice",L(`¿Qué necesita ${r} para que Pages sirva la portada?`,`What does ${r} need for Pages to serve the home page?`),"",L("Un index.html en la raíz de la carpeta publicada","An index.html at the root of the published folder"),[L("Un servidor Node encendido","A running Node server"),L("Una base de datos","A database"),L("Un archivo main.exe","A main.exe file")],L("Pages es hospedaje estático: HTML, CSS y JS del navegador, sin servidor tuyo.","Pages is static hosting: HTML, CSS and browser JS, with no server of yours."));
 M(`git-pagesd-${i}`,"git",2,"debug",L(`En tu PC ${r} abre, en Pages da 404 la portada. El archivo se llama Index.html. ¿La causa?`,`On your PC ${r} opens, on Pages the home 404s. The file is named Index.html. The cause?`),"",L("El servidor distingue mayúsculas: debe ser index.html","The server is case-sensitive: it must be index.html"),[L("Pages odia el HTML","Pages hates HTML"),L("Falta git stash","git stash is missing"),L("El repo es demasiado nuevo","The repo is too new")],ex);
});
rows(`
.env|una clave de API|an API key
.env.local|un token local|a local token
credenciales.json|credenciales de servicio|service credentials
clave.pem|una clave privada|a private key
id_ed25519|una clave SSH|an SSH key
.env.produccion|secretos de producción|production secrets
tokens.txt|tokens de acceso|access tokens
supabase-secreto.env|una clave de servidor|a server key
brevo.env|la clave de correo|the mail key
pagos.env|la clave de pagos|the payments key
backup.key|la clave de copias|the backup key
admin.env|un token de administración|an admin token
ci.env|un token de CI|a CI token
db.env|la contraseña de la base|the database password
firma.pem|una clave de firma|a signing key
sesiones.env|el secreto de sesiones|the session secret`).forEach(([f,es,en],i)=>{
 const ex=L(`Un secreto commiteado se considera filtrado aunque borres el archivo: el historial lo conserva hasta reescribirlo.`,`A committed secret counts as leaked even if you delete the file: history keeps it until rewritten.`);
 M(`git-sec-${i}`,"git",3,"security",L(`Empujaste ${f} con ${es} a un repo público. ¿Primer paso?`,`You pushed ${f} with ${en} to a public repo. First step?`),"",L("Revocar y rotar el secreto ya; después limpiar el historial","Revoke and rotate the secret now; then clean the history"),[L("Borrar el archivo en otro commit y respirar","Delete the file in another commit and relax"),L("Renombrar el repositorio","Rename the repository"),L("Hacer el repo privado y olvidar","Make the repo private and forget it")],ex);
 I(`git-secf-${i}`,"git",1,"fill",L(`Escribe la línea de .gitignore que deja fuera ${f}.`,`Write the .gitignore line that keeps ${f} out.`),"",f,ex);
 B(`git-secv-${i}`,"git",2,L(`¿Verdadero o falso? Añadir ${f} a .gitignore deja de rastrearlo si ya estaba en commits.`,`True or false? Adding ${f} to .gitignore stops tracking it if it was already committed.`),"",false,L(".gitignore solo afecta a archivos sin rastrear; uno rastreado necesita git rm --cached y rotar el secreto.",".gitignore only affects untracked files; a tracked one needs git rm --cached and secret rotation."));
});
REPO.slice(5,21).forEach(([r,br,f,msg,es,en],i)=>{
 const n=3+i%7,a=1+i%5,ex=L(`log, diff y status son los ojos de Git: mirar antes de tocar evita casi todos los sustos.`,`log, diff and status are Git's eyes: looking before touching avoids almost every scare.`);
 I(`git-log-${i}`,"git",1,"command",L(`En ${r}, escribe el comando para ver los últimos ${n} commits, uno por línea.`,`In ${r}, write the command to see the last ${n} commits, one per line.`),"",`git log --oneline -${n}`,ex);
 M(`git-diff-${i}`,"git",2,"choice",L(`En ${r} quieres ver exactamente lo que entrará al commit de ${f}. ¿Qué comando?`,`In ${r} you want to see exactly what will enter the ${f} commit. Which command?`),"","git diff --staged",["git diff","git status --short","git log --oneline"],L("git diff mira la carpeta contra lo preparado; --staged mira lo preparado contra el último commit.","git diff looks at folder vs staged; --staged looks at staged vs the last commit."));
 N(`git-ahead-${i}`,"git",2,"predict",L(`Según este estado de ${r}, ¿cuántos commits tuyos faltan por empujar?`,`From this ${r} status, how many of your commits are unpushed?`),`On branch ${br}\nYour branch is ahead of 'origin/${br}' by ${a} commit${a>1?"s":""}.`,a,ex);
});
REPO.slice(0,14).forEach(([r,br,f,msg,es,en],i)=>{
 M(`git-split-${i}`,"git",3,"refactor",L(`En ${f} de ${r} mezclaste un arreglo y un rediseño. ¿Cómo los separas en dos commits?`,`In ${r}'s ${f} you mixed a fix and a redesign. How do you split them into two commits?`),"",L("git add -p para preparar por trozos (hunks) y commitear cada tema","git add -p to stage by hunks and commit each topic"),[L("Un commit gigante llamado «todo»","One giant commit called “everything”"),L("Borrar la mitad y reescribirla mañana","Delete half and rewrite it tomorrow"),L("Dos repos, uno por tema","Two repos, one per topic")],L("Commits de un solo tema se revisan, se revierten y se entienden; add -p es la tijera.","Single-topic commits review, revert and read well; add -p is the scissors."));
 M(`git-del-${i}`,"git",2,"best",L(`${br} ya se fusionó en ${r} y quieres borrar la rama local con red de seguridad. ¿Qué usas?`,`${br} is merged in ${r} and you want to delete the local branch with a safety net. What do you use?`),"",`git branch -d ${br}`,[`git branch -D ${br}`,`git reset --hard ${br}`,"rm -rf .git"],L("-d se niega si la rama no está fusionada; -D fuerza y puede perder trabajo.","-d refuses if the branch is unmerged; -D forces and can lose work."));
});

/* ================= Brevo ================= */
const BEV=rows(`
bienvenida|12|nombre|plan|la bienvenida|the welcome message
recibo|14|cliente|total|el recibo de compra|the purchase receipt
pedido|16|cliente|numeroPedido|la confirmación del pedido|the order confirmation
envio|18|cliente|seguimiento|el aviso de envío|the shipping notice
clase|21|estudiante|leccion|el aviso de clase nueva|the new lesson notice
recordatorio|23|nombre|fecha|el recordatorio|the reminder
certificado|25|estudiante|curso|el certificado|the certificate
invitacion|27|invitado|equipo|la invitación al equipo|the team invitation
alerta|29|nombre|dispositivo|la alerta de seguridad|the security alert
factura|31|cliente|importe|la factura|the invoice
suscripcion|33|nombre|plan|la confirmación de suscripción|the subscription confirmation
cancelacion|35|nombre|fechaFin|la cancelación|the cancellation
progreso|37|estudiante|porcentaje|el resumen de progreso|the progress summary
logro|39|jugador|logro|el logro desbloqueado|the unlocked achievement
soporte|41|nombre|ticket|la respuesta de soporte|the support reply
reserva|43|huesped|fecha|la reserva|the booking
evento|45|asistente|evento|el aviso del evento|the event notice
pago|47|cliente|importe|el pago recibido|the payment received
cuenta|49|nombre|cuenta|el cambio de cuenta|the account change
resumen|51|nombre|semana|el resumen semanal|the weekly summary`);
BEV.forEach(([k,id,p1,p2,es,en],i)=>{
 const ex=L(`La API transaccional de Brevo recibe JSON en el servidor: templateId elige la plantilla y params llena sus variables {{ params.… }}.`,`Brevo's transactional API takes JSON on the server: templateId picks the template and params fills its {{ params.… }} variables.`);
 M(`brevo-ev-${i}`,"brevo",2,"choice",L(`¿Qué payload envía ${es} con plantilla?`,`Which payload sends ${en} with a template?`),"",`{ sender, to: [{ email: usuario.correo }], templateId: ${id}, params: { ${p1}, ${p2} } }`,[`{ template_id: ${id}, variables: [${p1}] }`,`{ templateId: "${k}", params: "${p1}" }`,`{ htmlTemplate: ${id}, to: usuario.correo }`],ex);
 I(`brevo-evf-${i}`,"brevo",2,"fill",L(`Completa la clave de params que llena {{ params.${p1} }} en ${es}.`,`Complete the params key that fills {{ params.${p1} }} in ${en}.`),`params: { ___: usuario.nombre, ${p2} }`,p1,ex);
 M(`brevo-evd-${i}`,"brevo",3,"debug",L(`Brevo responde 400 al enviar ${es}. ¿El fallo en el payload?`,`Brevo returns 400 when sending ${en}. The payload flaw?`),`{ sender, to: usuario.correo, templateId: ${id}, params: { ${p1}, ${p2} } }`,L("to debe ser una lista de objetos: [{ email: … }]","to must be a list of objects: [{ email: … }]"),[L(`templateId ${id} es demasiado pequeño`,`templateId ${id} is too small`),L("params no puede llevar dos claves","params cannot hold two keys"),L("Falta un DOCTYPE","A DOCTYPE is missing")],ex);
 M(`brevo-evs-${i}`,"brevo",3,"security",L(`Alguien pone la llamada de ${es} en el navegador con la api-key de Brevo. ¿Por qué es grave?`,`Someone puts the ${en} call in the browser with the Brevo api-key. Why is that serious?`),"",L("Cualquiera la copia y envía correo como tu cuenta; la llamada va en servidor con la clave en env","Anyone copies it and sends mail as your account; the call belongs on a server with the key in env"),[L("El navegador es más lento que el servidor","The browser is slower than the server"),L("Brevo cobra doble desde el navegador","Brevo charges double from the browser"),L("La clave se ve fea en el código","The key looks ugly in code")],L("Claves de Brevo solo en servidor, variables de entorno o GitHub Secrets: jamás en el navegador ni en un repo público.","Brevo keys only on servers, environment variables or GitHub Secrets: never in the browser or a public repo."));
 M(`brevo-evq-${i}`,"brevo",2,"scenario",L(`A veces ${p2} llega vacío y ${es} sale con un hueco. ¿Qué haces?`,`Sometimes ${p2} arrives empty and ${en} goes out with a gap. What do you do?`),"",L(`Validar los params en el servidor antes de enviar y probar la plantilla con datos reales`,`Validate params on the server before sending and test the template with real data`),[L("Enviar dos veces por si acaso","Send twice just in case"),L("Quitar la variable de la plantilla","Remove the variable from the template"),L("Culpar al buzón del usuario","Blame the user's inbox")],ex);
 M(`brevo-evr-${i}`,"brevo",3,"refactor",L(`Tres handlers repiten el fetch a Brevo para ${es} y otros avisos. ¿Refactor?`,`Three handlers repeat the Brevo fetch for ${en} and other notices. Refactor?`),"",L("Una función de servidor enviarTransaccional(templateId, para, params) con errores y registro en un sitio","One server function enviarTransaccional(templateId, para, params) with errors and logging in one place"),[L("Copiar el fetch a un cuarto handler","Copy the fetch into a fourth handler"),L("Mover la api-key a un archivo compartido del navegador","Move the api-key to a shared browser file"),L("Enviar desde el CSS","Send from the CSS")],ex);
 M(`brevo-evb-${i}`,"brevo",3,"best",L(`Brevo acepta ${es}. ¿Qué guardas en tu registro?`,`Brevo accepts ${en}. What do you store in your log?`),"",L("El messageId devuelto, el evento y la hora; sin claves ni cuerpo del correo","The returned messageId, the event and the time; no keys or mail body"),[L("La api-key completa, para depurar","The full api-key, for debugging"),L("Nada: si salió, salió","Nothing: sent is sent"),L("La contraseña del usuario","The user's password")],L("El messageId conecta tu envío con los webhooks de entrega y rebote sin guardar datos sensibles.","The messageId connects your send to delivery and bounce webhooks without storing sensitive data."));
});
const BDOM=rows(`
Supabase Auth|cursos.example.com|Supabase Auth
el panel de la tienda|tienda.example.com|the shop panel
la academia|academia.example.com|the academy
el chat|chat.example.com|the chat
las reservas|viajes.example.com|the bookings
la escuela|escuela.example.com|the school
el foro|foro.example.com|the forum
la librería|libros.example.com|the bookshop
el tablero|tareas.example.com|the board
la comunidad|comunidad.example.com|the community
el blog|blog.example.com|the blog
la radio|radio.example.com|the radio
las citas|citas.example.com|the appointments
la galería|fotos.example.com|the gallery
el juego|juego.example.com|the game
los mapas|mapas.example.com|the maps`);
BDOM.forEach(([app,dom,appEn],i)=>{
 const ex=L(`SMTP de Brevo: smtp-relay.brevo.com, puerto 587 con STARTTLS, usuario = tu login SMTP y contraseña = una clave SMTP, no la de tu cuenta.`,`Brevo SMTP: smtp-relay.brevo.com, port 587 with STARTTLS, username = your SMTP login and password = an SMTP key, not your account password.`);
 M(`brevo-smtp-${i}`,"brevo",2,"choice",L(`Configuras el SMTP de ${app} (${dom}) con Brevo. ¿Host y puerto?`,`You set up SMTP for ${appEn} (${dom}) with Brevo. Host and port?`),"","smtp-relay.brevo.com · 587 (STARTTLS)",["smtp.brevo.com · 25 sin cifrar","api.brevo.com · 587 (STARTTLS)","localhost · 587"],ex);
 I(`brevo-smtpf-${i}`,"brevo",1,"fill",L(`Completa el puerto SMTP con STARTTLS para ${app}.`,`Complete the STARTTLS SMTP port for ${appEn}.`),`host: smtp-relay.brevo.com\nport: ___`,"587",ex);
 M(`brevo-smtpd-${i}`,"brevo",3,"debug",L(`El SMTP de ${app} rechaza la autenticación usando tu contraseña de la cuenta Brevo. ¿La corrección?`,`SMTP for ${appEn} rejects authentication using your Brevo account password. The fix?`),"",L("Generar una clave SMTP en Brevo y usarla con tu login SMTP","Generate an SMTP key in Brevo and use it with your SMTP login"),[L("Cambiar el puerto a 80","Change the port to 80"),L("Quitar STARTTLS","Remove STARTTLS"),L("Usar el correo del usuario como contraseña","Use the user's email as the password")],ex);
 M(`brevo-smtps-${i}`,"brevo",3,"security",L(`¿Dónde vive la clave SMTP de ${app}?`,`Where does the SMTP key for ${appEn} live?`),"",L("En la configuración del servidor o en variables de entorno, fuera del código","In server settings or environment variables, out of the code"),[L("En el JavaScript del navegador","In the browser JavaScript"),L("En el README público","In the public README"),L("En un comentario del HTML","In an HTML comment")],ex);
 M(`brevo-spf-${i}`,"brevo",2,"choice",L(`Solo Brevo envía por ${dom}. ¿Qué registro SPF publicas?`,`Only Brevo sends for ${dom}. Which SPF record do you publish?`),"","v=spf1 include:spf.brevo.com ~all",["v=spf1 include:brevo.example.com ~all","spf=brevo; puerto=587","v=dkim1 include:spf.brevo.com ~all"],L("SPF dice qué servidores pueden enviar por tu dominio; DKIM firma el correo y DMARC pone la política si algo no alinea.","SPF says which servers may send for your domain; DKIM signs the mail and DMARC sets policy when something misaligns."));
 M(`brevo-dkim-${i}`,"brevo",2,"match",L(`Relaciona DKIM en ${dom} con su trabajo.`,`Match DKIM on ${dom} with its job.`),"",L("Firmar el correo para probar que no se alteró y que el dominio lo avala","Sign the mail to prove it was not altered and the domain vouches for it"),[L("Listar los servidores que pueden enviar","List the servers allowed to send"),L("Elegir el puerto SMTP","Choose the SMTP port"),L("Guardar la plantilla","Store the template")],L("SPF autoriza servidores, DKIM firma y DMARC decide qué hacer con los fallos: los tres juntos dan entregabilidad.","SPF authorizes servers, DKIM signs and DMARC decides what to do with failures: together they earn deliverability."));
 M(`brevo-dnss-${i}`,"brevo",3,"scenario",L(`${dom} tiene dos registros SPF y los correos fallan la comprobación. ¿Arreglo?`,`${dom} has two SPF records and mail fails the check. Fix?`),"",L("Fusionarlos en un solo registro SPF con todos los include","Merge them into one SPF record with every include"),[L("Añadir un tercer SPF de desempate","Add a third tie-breaking SPF"),L("Borrar DKIM","Delete DKIM"),L("Enviar desde un dominio sin verificar","Send from an unverified domain")],L("Un dominio, un registro SPF: dos registros invalidan la comprobación entera.","One domain, one SPF record: two records invalidate the whole check."));
 B(`brevo-dnsv-${i}`,"brevo",2,L(`¿Verdadero o falso? Verificar el remitente de ${dom} garantiza llegar a la bandeja de entrada.`,`True or false? Verifying the ${dom} sender guarantees the inbox.`),"",false,L("Verificar es el mínimo: SPF, DKIM, DMARC, consentimiento y buena reputación hacen el resto.","Verification is the minimum: SPF, DKIM, DMARC, consent and good reputation do the rest."));
});
rows(`
delivered|marcar el envío como entregado|mark the send as delivered|los recibos|receipts
hard_bounce|retirar esa dirección de futuros envíos|remove that address from future sends|el boletín|the newsletter
soft_bounce|anotarlo y reintentar en otro envío, sin insistir en bucle|note it and retry on a later send, without looping|las clases|classes
spam|dejar de escribir a esa persona y revisar el consentimiento|stop mailing that person and review consent|la comunidad|the community
unsubscribe|respetar la baja en tu base al momento|honor the opt-out in your database at once|el resumen semanal|the weekly summary
blocked|revisar reputación y contenido antes de seguir enviando|review reputation and content before sending more|la tienda|the shop
invalid_email|corregir o retirar la dirección inválida|fix or remove the invalid address|el registro|signup
deferred|esperar: el servidor destino pidió tiempo|wait: the destination server asked for time|las reservas|bookings
opened|sumar la apertura a tus estadísticas, sin perseguir a nadie|add the open to your stats, without chasing anyone|el curso|the course
click|registrar el interés y medir, sin guardar datos de más|record the interest and measure, without storing extra data|el blog|the blog
request|anotar que Brevo aceptó el envío|note that Brevo accepted the send|los pedidos|orders
hard_bounce|suprimir la dirección y no reintentarla|suppress the address and not retry it|las invitaciones|invitations
unsubscribe|sincronizar la baja con tu app|sync the opt-out with your app|los avisos|notices
delivered|cerrar el envío como entregado en tu registro|close the send as delivered in your log|los certificados|certificates
spam|parar esa campaña y revisar de dónde salieron los contactos|stop that campaign and review where contacts came from|los eventos|events
soft_bounce|vigilar si se repite antes de retirar la dirección|watch whether it repeats before removing the address|el soporte|support`).forEach(([ev,esA,enA,es,en],i)=>{
 const ex=L(`Los webhooks de Brevo avisan qué pasó tras el envío; tu endpoint responde 2xx rápido, deduplica y actúa según el evento.`,`Brevo webhooks report what happened after sending; your endpoint answers 2xx fast, deduplicates and acts by event.`);
 M(`brevo-wh-${i}`,"brevo",2,"choice",L(`Llega un webhook ${ev} de ${es}. ¿Qué toca?`,`A ${ev} webhook arrives for ${en}. What is right?`),"",L(cap(esA),cap(enA)),[L("Reenviar el mismo correo en bucle hasta que abra","Resend the same mail in a loop until it opens"),L("Borrar la cuenta de la persona","Delete the person's account"),L("Desactivar los webhooks","Turn webhooks off")],ex);
 M(`brevo-whd-${i}`,"brevo",3,"debug",L(`El webhook ${ev} de ${es} a veces llega dos veces y duplicas el efecto. ¿La corrección?`,`The ${ev} webhook for ${en} sometimes arrives twice and you double the effect. The fix?`),"",L("Deduplicar por messageId + evento antes de actuar","Deduplicate by messageId + event before acting"),[L("Responder 500 a todo","Answer 500 to everything"),L("Ignorar el segundo día de cada mes","Ignore the second day of each month"),L("Guardar el payload dos veces","Store the payload twice")],ex);
 M(`brevo-whs-${i}`,"brevo",3,"security",L(`Diseñas el endpoint de webhooks de ${es}. ¿Qué es lo seguro?`,`You design the webhook endpoint for ${en}. What is safe?`),"",L("HTTPS, validar la forma del evento y guardar solo los datos que necesitas","HTTPS, validate the event's shape and store only the data you need"),[L("Confiar en cualquier POST y ejecutar lo que pida","Trust any POST and run whatever it asks"),L("Publicar los payloads completos en un registro público","Publish full payloads in a public log"),L("Poner la api-key en la URL del webhook","Put the api-key in the webhook URL")],ex);
 M(`brevo-whq-${i}`,"brevo",3,"scenario",L(`Tu handler de ${ev} en ${es} tarda 20 segundos y Brevo reintenta. ¿Mejor diseño?`,`Your ${ev} handler for ${en} takes 20 seconds and Brevo retries. Better design?`),"",L("Responder 2xx enseguida y procesar el trabajo pesado en una cola","Answer 2xx right away and process heavy work in a queue"),[L("Tardar más para que se canse","Take longer so it gives up"),L("No responder nunca","Never answer"),L("Procesarlo en el navegador del usuario","Process it in the user's browser")],ex);
});
rows(`
400|corregir el payload; reintentar igual dará el mismo 400|fix the payload; retrying as-is gives the same 400|un recibo|a receipt
401|revisar la clave del servidor, sin imprimirla|check the server key, without printing it|la bienvenida|the welcome
403|revisar permisos y remitente verificado|review permissions and the verified sender|una invitación|an invitation
429|esperar con backoff y bajar el ritmo|wait with backoff and slow down|el boletín|the newsletter
500|reintentar con backoff exponencial y límite|retry with exponential backoff and a cap|un pedido|an order
502|tratarlo como fallo temporal y reintentar con espera|treat it as temporary and retry with a wait|una clase|a class
503|encolar y reintentar más tarde|queue it and retry later|un certificado|a certificate
400|leer el error, arreglar el campo y no reintentar a ciegas|read the error, fix the field and not retry blindly|una reserva|a booking
401|rotar o corregir la clave en env del servidor|rotate or fix the key in server env|el soporte|support
429|respetar la espera y espaciar los envíos|respect the wait and space out sends|los avisos|notices
500|reintentar pocas veces y avisar si sigue|retry a few times and alert if it persists|una factura|an invoice
403|confirmar dominio autenticado y remitente|confirm the authenticated domain and sender|un evento|an event
502|reintentar con jitter para no golpear todos a la vez|retry with jitter so everything does not hit at once|el resumen|the summary
400|validar params y direcciones antes de llamar|validate params and addresses before calling|un logro|an achievement
503|guardar el envío en cola con su id de evento|keep the send queued with its event id|un envío|a shipment
429|reducir concurrencia y reintentar después|reduce concurrency and retry later|la comunidad|the community`).forEach(([st,esA,enA,es,en],i)=>{
 const ex=L(`Reintentar solo tiene sentido en fallos temporales (429 y 5xx), con backoff, jitter, límite y un id de evento que evite duplicados.`,`Retrying only makes sense on temporary failures (429 and 5xx), with backoff, jitter, a cap and an event id that prevents duplicates.`);
 M(`brevo-re-${i}`,"brevo",3,"scenario",L(`Brevo responde ${st} al enviar ${es}. ¿Qué toca?`,`Brevo returns ${st} when sending ${en}. What is right?`),"",L(cap(esA),cap(enA)),[L("Reintentar al instante en bucle infinito","Retry instantly in an infinite loop"),L("Mandar la clave al navegador a ver si así va","Move the key to the browser and see"),L("Borrar la plantilla","Delete the template")],ex);
 M(`brevo-red-${i}`,"brevo",3,"debug",L(`Este bucle de ${es} empeora cualquier fallo. ¿El problema?`,`This loop for ${en} makes any failure worse. The problem?`),`while (true) { const r = await enviar(); if (r.ok) break; }`,L("Reintenta todo, sin espera, sin límite y sin mirar el estado","It retries everything, with no wait, no cap and no look at the status"),[L("Usa await","It uses await"),L("La función se llama enviar","The function is called enviar"),L("Falta un comentario","A comment is missing")],ex);
 M(`brevo-reb-${i}`,"brevo",3,"best",L(`Diseñas reintentos para ${es}. ¿La política sana?`,`You design retries for ${en}. The healthy policy?`),"",L("Solo 429/5xx, backoff exponencial con jitter, pocos intentos y deduplicar por id de evento","Only 429/5xx, exponential backoff with jitter, few attempts and dedupe by event id"),[L("Todo, cada segundo, para siempre","Everything, every second, forever"),L("Nunca reintentar ni registrar","Never retry or log"),L("Reintentar desde el navegador de cada usuario","Retry from each user's browser")],ex);
});
rows(`
el boletín de cursos|the course newsletter
los avisos de la tienda|shop notices
la comunidad del chat|the chat community
los estudiantes de XML|XML students
los huéspedes del hotel|hotel guests
la liga de deportes|the sports league
los lectores del blog|blog readers
la escuela de cocina|the cooking school
los clientes de la librería|bookshop customers
el club de música|the music club
los asistentes a eventos|event attendees
la academia de código|the coding academy
los viajeros frecuentes|frequent travelers
el foro de ayuda|the help forum
la radio comunitaria|the community radio
los equipos del tablero|board teams`).forEach(([es,en],i)=>{
 const ex=L(`La entregabilidad se gana con consentimiento real, bajas respetadas al momento y listas limpias de rebotes duros.`,`Deliverability is earned with real consent, instantly honored opt-outs and lists cleaned of hard bounces.`);
 M(`brevo-con-${i}`,"brevo",2,"scenario",L(`Te ofrecen una lista comprada para ${es}. ¿Qué haces?`,`You are offered a bought list for ${en}. What do you do?`),"",L("Rechazarla: sin consentimiento hay spam, bloqueos y daño a tu dominio","Reject it: without consent come spam reports, blocks and domain damage"),[L("Enviar poco a poco para que no se note","Send slowly so nobody notices"),L("Usarla solo los fines de semana","Use it only on weekends"),L("Cambiar de dominio cada envío","Change domains every send")],ex);
 M(`brevo-cons-${i}`,"brevo",3,"security",L(`Alguien se da de baja de ${es}. ¿Qué debe pasar en tu sistema?`,`Someone unsubscribes from ${en}. What must happen in your system?`),"",L("Supresión inmediata en Brevo y en tu base; ningún envío de marketing más","Immediate suppression in Brevo and your database; no more marketing sends"),[L("Esperar un mes por si cambia de idea","Wait a month in case they change their mind"),L("Escribirle desde otro remitente","Mail them from another sender"),L("Borrar el registro de la baja","Delete the opt-out record")],ex);
 M(`brevo-conb-${i}`,"brevo",2,"best",L(`¿Cómo crece sana la lista de ${es}?`,`How does the ${en} list grow healthily?`),"",L("Doble opt-in, expectativas claras y contenido que la gente pidió","Double opt-in, clear expectations and content people asked for"),[L("Casillas ya marcadas y letra pequeña","Pre-checked boxes and fine print"),L("Importar contactos de otro proyecto sin permiso","Import contacts from another project without permission"),L("Enviar a quien alguna vez escribió","Mail anyone who ever wrote in")],ex);
 B(`brevo-conv-${i}`,"brevo",1,L(`¿Verdadero o falso? Conviene seguir enviando a direcciones con rebote duro en ${es}.`,`True or false? It is wise to keep sending to hard-bounced addresses in ${en}.`),"",false,ex);
});
BEV.slice(0,14).forEach(([k,id,p1,p2,es,en],i)=>{
 const ex=L(`En la plantilla, {{ params.${p1} }} lee exactamente la clave ${p1} del payload: mayúsculas y nombres deben coincidir.`,`In the template, {{ params.${p1} }} reads exactly the ${p1} payload key: case and names must match.`);
 I(`brevo-tpl-${i}`,"brevo",1,"fill",L(`La plantilla de ${es} debe leer la clave ${p1} del payload. Completa la variable.`,`The ${en} template must read the ${p1} payload key. Complete the variable.`),`{{ params.___ }}`,p1,ex);
 M(`brevo-tplq-${i}`,"brevo",2,"choice",L(`El dato ${p2} cambia en cada envío de ${es}. ¿Por dónde entra a la plantilla?`,`The ${p2} value changes on every ${en} send. How does it enter the template?`),"",L(`En params del payload, como {{ params.${p2} }}`,`In the payload params, as {{ params.${p2} }}`),[L("Escrito a mano en la plantilla para todos","Hard-coded in the template for everyone"),L("En la api-key","In the api-key"),L("En el registro SPF","In the SPF record")],ex);
 M(`brevo-tple-${i}`,"brevo",2,"error",L(`La plantilla de ${es} sale con un hueco. ¿La causa?`,`The ${en} template goes out with a gap. The cause?`),`template: {{ params.${cap(p1)} }}\npayload: params: { ${p1} }`,L(`La plantilla pide ${cap(p1)} y el payload manda ${p1}: las claves distinguen mayúsculas`,`The template asks ${cap(p1)} and the payload sends ${p1}: keys are case-sensitive`),[L("Brevo borra la primera variable","Brevo deletes the first variable"),L("Falta DKIM para ver variables","DKIM is needed to see variables"),L("El puerto 587 recorta params","Port 587 trims params")],ex);
});
rows(`
cursos-app|BREVO_API_KEY
tienda-app|BREVO_SMTP_KEY
chat-app|BREVO_API_KEY_PROD
academia|BREVO_CORREO_KEY
reservas|BREVO_API_KEY
escuela|BREVO_SMTP_CLAVE
foro|BREVO_API_KEY_PROD
libreria|BREVO_KEY
tablero|BREVO_API_KEY
comunidad|BREVO_SMTP_KEY
blog|BREVO_API_KEY_PROD
radio|BREVO_CORREO_KEY
citas|BREVO_API_KEY
codigo|BREVO_SMTP_CLAVE`).forEach(([r,v],i)=>{
 const ex=L(`En CI, la clave de Brevo vive en GitHub Secrets y entra por env; en el servidor, en variables de entorno. Nunca en YAML, código ni navegador.`,`In CI, the Brevo key lives in GitHub Secrets and enters through env; on the server, in environment variables. Never in YAML, code or the browser.`);
 I(`brevo-env-${i}`,"brevo",3,"command",L(`Dentro del repo ${r}, escribe el comando de gh para guardar el secreto ${v} (te lo pedirá sin mostrarlo).`,`Inside the ${r} repo, write the gh command to store the ${v} secret (it will prompt without showing it).`),"",`gh secret set ${v}`,ex);
 M(`brevo-envs-${i}`,"brevo",3,"security",L(`El workflow de ${r} envía correo con Brevo. ¿Cómo recibe ${v}?`,`The ${r} workflow sends mail with Brevo. How does it receive ${v}?`),"","env:\n  "+v+": ${{ secrets."+v+" }}",[`${v}: clave-real-en-el-yaml`,`run: echo $${v}`,`# clave guardada en un comentario del workflow`],ex);
 M(`brevo-envr-${i}`,"brevo",3,"refactor",L(`En ${r} la clave, el remitente y los templateId están pegados por el código. ¿Refactor?`,`In ${r} the key, sender and templateIds are pasted through the code. Refactor?`),"",L("Clave solo en env/Secrets del servidor; remitente e ids en una configuración única","Key only in server env/Secrets; sender and ids in one config"),[L("Todo a un archivo público compartido","Everything into one shared public file"),L("La clave en el navegador y los ids en CSS","The key in the browser and ids in CSS"),L("Dejarlo: copiar y pegar es configuración","Leave it: copy-paste is configuration")],ex);
});
BEV.slice(0,12).forEach(([k,id,p1,p2,es,en],i)=>{
 const a=1+i%3,b=i%2,c=(i+1)%3;
 D(`brevo-ord-${i}`,"brevo",2,L(`Ordena poner en producción ${es} con Brevo.`,`Order putting ${en} into production with Brevo.`),[L("Autenticar el dominio: SPF, DKIM y DMARC","Authenticate the domain: SPF, DKIM and DMARC"),L("Verificar el remitente","Verify the sender"),L(`Probar la plantilla ${id} con params reales`,`Test template ${id} with real params`),L("Enviar desde el servidor con la clave en env","Send from the server with the key in env"),L("Vigilar webhooks de entrega y rebote","Watch delivery and bounce webhooks")],L("Primero identidad del dominio, después plantilla probada, envío en servidor y observación con webhooks.","Domain identity first, then a tested template, server sending and webhook watching."));
 N(`brevo-num-${i}`,"brevo",2,"predict",L(`Un envío de ${es} lleva ${a} en to, ${b} en cc y ${c} en bcc. ¿Cuántos destinatarios son en total?`,`A send of ${en} has ${a} in to, ${b} in cc and ${c} in bcc. How many recipients in total?`),`templateId: ${id} · to x${a} · cc x${b} · bcc x${c}`,a+b+c,L(`to + cc + bcc = ${a} + ${b} + ${c} = ${a+b+c}; cada destinatario cuenta como envío.`,`to + cc + bcc = ${a} + ${b} + ${c} = ${a+b+c}; every recipient counts as a send.`));
});
})();

const COUNTS={items:ITEMS.length,lessons:CONCEPTS.length,tracks:TRACKS.length,
 types:[...new Set(ITEMS.map(i=>i.type))].length,projects:TRACKS.reduce((n,t)=>n+t.projects.length,0),
 byTrack:Object.fromEntries(TRACKS.map(t=>[t.id,ITEMS.filter(i=>i.track===t.id).length])),
 byLevel:Object.fromEntries([1,2,3].map(n=>[n,ITEMS.filter(i=>i.level===n).length])),
 byType:Object.fromEntries([...new Set(ITEMS.map(i=>i.type))].map(t=>[t,ITEMS.filter(i=>i.type===t).length]))};
const CV={TRACKS,CONCEPTS,ITEMS,COUNTS,PLAN,L};
if(typeof module!=="undefined"&&module.exports)module.exports=CV;
if(typeof window!=="undefined")window.CV=CV;
})();
