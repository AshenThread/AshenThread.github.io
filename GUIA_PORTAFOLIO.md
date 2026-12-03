# Cómo actualizar el portafolio

El sitio es `index.html`, `site.css` y `main.js`. GitHub Pages publica la raíz. No hay framework ni paso de build.

## Qué va en cada sección

- Hero y Sobre mí: solo datos del CV (semestre, GPA, mayo 2028, inglés B2 sin certificado, UISEK, disponibilidad).
- Habilidades: solo lo que está en los `package.json`, READMEs o el código de los repos públicos.
- Proyectos web: stack, rol y enlaces comprobados. Si no hay demo pública, decirlo.
- Cómo construyo: él diseña la arquitectura y la lógica, y las herramientas de IA aceleran la implementación. No lo presentes como si la IA diseñara el sistema. El PR #12 de Diario Gamer sigue abierto: no lo describas como si ya estuviera fusionado.
- Unity, realidad virtual y realidad aumentada (iOS y Android) van en el hero y en habilidades, junto al backend. No inventes un proyecto de RV o RA si no está ya en el sitio.
- Diseño: Conecta Ecuador, UnderCooked y las piezas de Unity / motion.

## Al agregar un proyecto

1. Confirma el repositorio y, si existe, la demo (abre la URL).
2. Escribe el rol con lo que el repo acredita. No inventes clientes, métricas ni testimonios.
3. Duplica el texto en inglés (`.en`) y en español (`.es`).
4. Si hay captura, expórtala a `images/` en JPG, ancho máximo 1400 px. No subas un PNG de varios megabytes.
5. Revisa el encabezado en escritorio y en un ancho de teléfono: el menú se abre con el botón, y ES/EN cambia todo el texto visible.

`Styles.css` conserva estilos anteriores. Lo nuevo vive en `site.css`.
