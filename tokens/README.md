# Tokens

Fuente de verdad de los valores del design system (color, tipografía, espaciado, radios, elevación, motion, breakpoints).

- Formato: JSON según el estándar W3C Design Tokens (DTCG), un archivo por categoría (`color.json`, `typography.json`, …).
- Jerarquía: **primitivos** (`color.blue.500`) → **semánticos** (`color.action.primary`) → **de componente** (`button.primary.background`).
- Los temas (claro/oscuro) se resuelven en la capa semántica.
- Las variables de Figma y el código se generan o sincronizan desde aquí. Nadie usa valores literales.

La explicación de cómo y cuándo usar cada token está en `design/foundations/`.
