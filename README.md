# CódigoVivo

**En vivo / Live:** https://hackerboypro29.github.io/codigovivo/ · [English](https://hackerboypro29.github.io/codigovivo/en/)

Aprende **HTML, CSS, JavaScript, JSON, JSX, React, XML, .mjs, Supabase, Git/GitHub y Brevo** en español e inglés,
entendiendo por qué funciona cada patrón. Gratis, sin cuenta y sin claves.

## Qué trae

- **220 lecciones** (20 por ruta en 11 rutas, de principiante a avanzado). Cada concepto explica
  qué es, **por qué funciona así**, para qué se usa en aplicaciones reales, el error
  común y una **forma rápida de aprenderlo** propia de ese concepto.
- **11.952 prácticas y preguntas de examen** contadas por el propio motor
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
- **Laboratorios seguros**: validador/formateador JSON local, validador XML local, revisión estática de módulos .mjs
  (sin ejecutar Node), simulador Git en memoria y constructor de payloads Brevo
  sin enviar correo ni pedir llaves. Los secretos de Brevo van solo en servidor,
  variables de entorno o GitHub Secrets; SMTP con puerto 587 y sender verificado.
- **Ruta rápida**: plan original de 10 etapas, patrones, «si ves X, piensa Y»,
  **38 proyectos pequeños** y chuletas para las 11 rutas.
- Conteo por ruta: HTML 1.114 · CSS 1.592 · JavaScript 2.224 · JSON 660 · JSX 1.118 ·
  React 1.080 · XML 680 · .mjs 710 · Supabase 1.356 · Git/GitHub 746 · Brevo 672.
- **Bilingüe completo ES/EN** sin servicio externo de traducción, tema oscuro por
  defecto con modo claro, responsive y accesible.

## Límites honestos

- El progreso es local al navegador; no hay cuentas ni sincronización.
- React y Supabase JS se cargan de CDN con versiones fijadas en el editor.
- Los errores crudos del navegador o de Supabase pueden llegar en inglés.
- Las prácticas generadas salen de plantillas con respuestas calculadas y probadas;
  no sustituyen construir proyectos reales (por eso el editor).

## Desarrollo

```bash
node tools/generate-pages.mjs   # páginas SEO ES/EN + sitemap
node tests/run.mjs              # conteos, duplicados, bilingüe, editor, enlaces, secretos
python3 -m http.server 8000
```

Sitio estático sin dependencias. Despliegue a GitHub Pages con
`.github/workflows/pages.yml` (acciones oficiales, pruebas antes de publicar).
