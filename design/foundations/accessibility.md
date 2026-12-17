# Accesibilidad global

El sistema cumple **WCAG 2.2, nivel AA**. Estas reglas aplican a todos los componentes, patterns y templates; cada elemento detalla las suyas en su `accessibility.md`.

## Reglas de uso

### 1. Contraste

| Qué | Mínimo |
|---|---|
| Texto normal | 4.5:1 |
| Texto grande (desde 18 px, o 14 px en negrita) | 3:1 |
| Bordes, iconos y partes de controles necesarias para usarlos (borde de un campo, círculo del radio, thumb del scrollbar) | 3:1 |
| Elementos deshabilitados | Exentos |

- Se valida en los modos **Light y Dark**.
- Pares pendientes de verificar: `color/foreground/placeholder` y `color/border/caption` sobre `color/background/surface-1`; `color/border/accent/primary` sobre `color/background/page`.

### 2. Foco visible

- Todo elemento interactivo muestra un indicador de foco al recibir foco con teclado, y el foco nunca queda tapado por otros elementos (barras fijas, menús).
- **Los componentes no dibujan su propio estado de foco.** En diseño se usa el componente **Focus Ring** (página `🔗 Focus Ring`):
  - Se pone el elemento interactivo en su propiedad `content` (intercambio de instancia).
  - Dibuja un borde `color/border/action/primary-event` de `border/width/sm`, separado 4 px del elemento por todos los lados, que se estira con el contenido.
  - Variante `radius` = `4` · `8` · `12` · `16` · `20` · `full` (radio del anillo): siempre la del radio del elemento + 4 px, para que el anillo quede concéntrico. Detalle en [Focus Ring](../components/focus-ring/usage.md).
- En código, el indicador de foco reproduce el mismo anillo (`:focus-visible`).
- Los elementos interactivos que ya tienen su propio estado `focus` en Figma (`Search` y los campos de texto, con el effect style `focus/ring`) no usan Focus Ring: se muestra su variante `state=focus`.

### 3. Tamaño del área interactiva

- Mínimo **24 × 24 px** por elemento interactivo.
- El área incluye la etiqueta: en un radio o checkbox cuenta también el texto, no solo el control.
- Si un elemento es más pequeño, debe tener al menos 24 px de separación respecto a otros elementos interactivos.

### 4. Teclado

- Todo se puede usar sin mouse.
- El orden de Tab sigue el orden visual.
- Esc cierra menús, modales y drawers, y devuelve el foco al elemento que los abrió.
- Las flechas se mueven dentro de los componentes compuestos (grupos de radios, segmentos, menús, listas de resultados); Tab entra y sale del grupo.

### 5. No depender solo del color

- Los errores siempre llevan texto (helper), además del color.
- Lo obligatorio lleva el "*" visual y además se indica en código (`aria-required`).
- Los estados y series de los gráficos llevan etiqueta o patrón, no solo color.

### 6. Texto y zoom

- La interfaz funciona con zoom al 200 % sin perder contenido ni funciones.
- `body/xsm` (12 px) solo para metadatos, helpers y contadores; nunca para texto principal.

### 7. Lectores de pantalla

- Todo control tiene un nombre accesible (texto visible o `aria-label`).
- Los iconos decorativos van ocultos (`aria-hidden="true"`).
- Las regiones de la página (landmarks: navegación, cabecera, contenido principal) las define el UI Shell.
- Los cambios dinámicos se anuncian: resultados de búsqueda, errores de validación y toasts (`aria-live`).
- El idioma de la página es `es`.

### 8. Movimiento reducido

- Si el usuario tiene activado `prefers-reduced-motion`, los cambios son inmediatos, sin animación (ver [motion.md](motion.md)).

### 9. Cómo se verifica

- Antes de publicar un componente: revisión con la skill `design:accessibility-review`.
- Todo token de color nuevo se comprueba con las reglas de contraste de este documento.

## Tokens relacionados

- Foco: componente `Focus Ring`, `color/border/action/primary-event`, `border/width/sm`, `border/radius/*`.
- Effect style `focus/ring` (solo en componentes concretos).
- `opacity/disabled`, `color/foreground/*`.

## Do / Don't

- ✅ Mostrar el foco de un botón envolviéndolo en `Focus Ring` con el radio que le corresponde.
- ❌ Crear una variante `state=focus` en cada componente solo para dibujar el anillo.
- ✅ Error con borde rojo y helper con el texto del error.
- ❌ Indicar un error solo cambiando el color del borde.
- ❌ Áreas de click menores de 24 × 24 px sin separación suficiente.
