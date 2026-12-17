# CódigoVivo

**En vivo / Live:** https://hackerboypro29.github.io/codigovivo/ · [English](https://hackerboypro29.github.io/codigovivo/en/)

Aprende **HTML, CSS, JavaScript, JSON, Python de principiante a profesional, JSX, React, XML, .mjs, Supabase, Git/GitHub, Brevo, TypeScript, herramientas y producción, HTTP/APIs y seguridad, SQL profundo, pruebas, algoritmos y apps web reales** en español e inglés,
entendiendo por qué funciona cada patrón. Gratis, sin cuenta y sin claves.

## Qué trae

- **360 lecciones en 19 rutas** (las 11 originales con 20 cada una; 80 profundas: TypeScript 12,
  herramientas/producción 12, HTTP/APIs/seguridad 12, SQL profundo 12, pruebas 10, algoritmos 10
  y apps web reales 12; y **Python completo con 60 lecciones**: 20 de principiante, 20 de
  intermedio y 20 de avanzado/profesional, de `print` y bucles a clases, APIs, SQLite,
  Flask/FastAPI/Django, async, datos, automatización y despliegue). Las 140 profundas y de
  Python añaden **paso a paso y reto de comprobación** en los dos idiomas; las anteriores
  conservan su formato corto y no fueron reescritas. Cada concepto explica
  qué es, **por qué funciona así**, para qué se usa en aplicaciones reales, el error
  común y una **forma rápida de aprenderlo** propia de ese concepto.
- **16.862 prácticas y preguntas de examen** (3.950 solo de Python) contadas por el propio motor
  (`assets/data.js`, verificado en `tests/run.mjs`): opción múltiple, completar código,
  detectar el error, predecir el resultado, ordenar pasos, escribir código con
  comprobación, verdadero/falso, relacionar concepto-uso, depurar casos, elegir el
  mejor enfoque, escribir comandos, seguridad, refactorizar y escenarios de
  producción: **14 maneras** en principiante, intermedio y avanzado. Cada respuesta explica el
  porqué y el uso real, en los dos idiomas.
- **Exámenes con reloj** mezclados o por ruta y nivel, filtros, búsqueda, XP, racha,
  dominio, repaso de errores y repaso espaciado. El progreso vive en `localStorage`.
- **Editor con vista previa en vivo**: HTML/CSS/JS y JSX/React se actualizan solos
  mientras escribes (debounce de 350 ms, sin pulsar Ejecutar), lado a lado en
  escritorio y con pestañas Código/Vista previa en móvil. Consola, errores amables,
  anchos de escritorio/tableta/móvil, pantalla completa, reiniciar, copiar y descargar.
  El código corre en un `iframe sandbox="allow-scripts"` sin acceso al padre.
- **Supabase**: la vista de la consulta se actualiza en vivo, pero la base de datos
  **nunca se toca al escribir** — solo con el botón Ejecutar, contra el proyecto de la
  persona visitante, con su llave publicable guardada solo en memoria de la sesión.
  SQL/RLS se practica, se revisa localmente y se copia; una página estática no puede
  ejecutar SQL arbitrario con seguridad y no fingimos que sí.
- **Laboratorios seguros**: revisión estática local de Python (sin ejecutar Python ni hacer red:
  indentación, dos puntos, defaults mutables, `eval`, secretos, conversión de `input` y más,
  con copiar/descargar `.py`), validador/formateador JSON local, validador XML local, revisión estática de módulos .mjs
  (sin ejecutar Node), simulador Git en memoria y constructor de payloads Brevo
  sin enviar correo ni pedir llaves. Los secretos de Brevo van solo en servidor,
  variables de entorno o GitHub Secrets; SMTP con puerto 587 y sender verificado.
- **Ruta rápida**: plan original de 15 etapas (Python entra tras la lógica, en la etapa 4),
  patrones, «si ves X, piensa Y», **76 proyectos** (71 pequeños y **5 proyectos guiados
  completos** de preparación a despliegue: React+TypeScript+Supabase, API segura, chat en
  tiempo real, producto probado y API Python completa con base de datos, auth, pruebas y
  despliegue) y chuletas para las 19 rutas.
- Conteo por ruta: HTML 1.114 · CSS 1.592 · JavaScript 2.224 · JSON 660 · **Python 3.950** ·
  JSX 1.118 · React 1.080 · XML 680 · .mjs 710 · Supabase 1.356 · Git/GitHub 746 · Brevo 672 ·
  TypeScript 144 · herramientas 144 · seguridad 144 · SQL 144 · pruebas 120 ·
  algoritmos 120 · apps reales 144. **40 páginas SEO** ES/EN en el sitemap, incluidas
  `aprender-python.html` y `en/learn-python.html`.
- **Bilingüe completo ES/EN** sin servicio externo de traducción, tema oscuro por
  defecto con modo claro, responsive y accesible.

## Límites honestos

- El progreso es local al navegador; no hay cuentas ni sincronización.
- React y Supabase JS se cargan de CDN con versiones fijadas en el editor.
- Los errores crudos del navegador o de Supabase pueden llegar en inglés.
- Las prácticas generadas salen de plantillas con respuestas calculadas y probadas;
  no sustituyen construir proyectos reales (por eso el editor). El laboratorio Python es
  revisión estática con reglas simples: no ejecuta Python ni sustituye correr tu código.

## Desarrollo

```bash
node tools/generate-pages.mjs   # páginas SEO ES/EN + sitemap
node tests/run.mjs              # conteos, duplicados, bilingüe, editor, enlaces, secretos
python3 -m http.server 8000
```

Sitio estático sin dependencias. Despliegue a GitHub Pages con
`.github/workflows/pages.yml` (acciones oficiales, pruebas antes de publicar).
