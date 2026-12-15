# CódigoVivo

**En vivo / Live:** https://hackerboypro29.github.io/codigovivo/ · [English](https://hackerboypro29.github.io/codigovivo/en/)

Aprende **HTML, CSS, JavaScript, JSX, React y Supabase** en español e inglés,
entendiendo por qué funciona cada patrón. Gratis, sin cuenta y sin claves.

## Qué trae

- **72 lecciones** (12 por ruta, de principiante a avanzado). Cada concepto explica
  qué es, **por qué funciona así**, para qué se usa en aplicaciones reales, el error
  común y una **forma rápida de aprenderlo** propia de ese concepto.
- **5.008 prácticas y preguntas de examen** contadas por el propio motor
  (`assets/data.js`, verificado en `tests/run.mjs`): opción múltiple, completar código,
  detectar el error, predecir el resultado, ordenar pasos, escribir código con
  comprobación, verdadero/falso y relacionar concepto-uso. Cada respuesta explica el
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
- **Ruta rápida**: patrones, «si ves X, piensa Y», proyectos pequeños y chuletas.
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
