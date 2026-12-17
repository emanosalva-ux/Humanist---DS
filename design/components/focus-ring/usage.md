---
name: Focus Ring
type: component
status: draft
figma: https://www.figma.com/design/zQRRhTBBmtvGPD735SJ20Y/Humanist---DS?node-id=824-2860
storybook:
last_synced: 2026-12-16
sync: pending-code
---

# Focus Ring — Uso

## Propósito

Muestra qué elemento interactivo tiene el foco del teclado. Es un anillo que envuelve el elemento a 4 px de distancia por todos los lados.

En el sistema, **los componentes no dibujan su propio estado de foco**: en diseños y prototipos, el foco se muestra poniendo el elemento dentro de `Focus Ring`. En código, el mismo anillo se dibuja con `:focus-visible` (ver [Código](code.md)).

## Cuándo usar / Cuándo no usar

**Usar** cuando:
- Un diseño o un prototipo tiene que mostrar el foco de teclado sobre un elemento interactivo (un botón, una opción, un item de menú…).
- Se documenta el recorrido de teclado de una pantalla o de un flujo.

**No usar** cuando:
- El elemento no es interactivo (un texto, un `Avatar` suelto, un `Badge` sin `x`).
- El componente ya tiene su propio estado `focus` en Figma: `Search`, `_Input Field Control`, `_Field Dropdown` y `_Text Area Field`. Los elementos interactivos con foco propio no usan Focus Ring; se muestra su variante `state=focus`.
- Se quiere marcar una selección, un hover o un elemento activo: el foco solo indica dónde está el teclado.

## Casos de uso

- Mostrar en un prototipo el foco en el botón principal de un formulario.
- Señalar la opción con foco en un `Radio Button Group` o un `Checkbox Group`.
- Mostrar el foco en un item de `Contextual Menu` o en un item de `Pagination`.

## Do / Don't

| Do | Don't |
|---|---|
| Mete en `content` solo elementos interactivos de la lista de preferidos | Envolver textos, iconos sueltos o contenedores no interactivos |
| Elige la variante `radius` con 4 px más que el radio del elemento | Usar el mismo radio del elemento o siempre `radius=4` |
| Muestra un solo `Focus Ring` por pantalla: solo un elemento tiene el foco | Poner varios anillos a la vez en la misma pantalla |
| Deja libres los 4 px alrededor del elemento para que el anillo no se tape | Pegar otros elementos o recortar el anillo con un contenedor con `clip content` |
| Usa el componente para mostrar el foco | Dibujar un borde o una sombra de foco a mano dentro de cada componente |

## Contenido y microcopy

No tiene texto propio. El texto es el del elemento que envuelve.

## Comportamiento

- El anillo se estira con el contenido: si el elemento cambia de tamaño, el anillo lo sigue manteniendo los 4 px de separación.
- Solo aparece con foco de teclado (`:focus-visible`), no al hacer clic con el ratón.
- **Qué variante `radius` elegir:** siempre la del **radio del elemento + 4 px**. Como el anillo está separado 4 px, así queda concéntrico con el elemento y se mantienen la cohesión y la consistencia entre componentes.

| Radio del elemento | Variante |
|---|---|
| 0 | `radius=4` |
| `border/radius/xsm` (4), como `Checkbox` | `radius=8` |
| `border/radius/sm` (8), como `Button` | `radius=12` |
| `border/radius/md` (12) | `radius=16` |
| `border/radius/lg` (16) | `radius=20` |
| Circular (`border/radius/full`), como `Avatar` | `radius=full` |

## Relación con otros elementos

Elementos que admite `content` (valores preferidos del intercambio de instancia):

- **Botones:** [Button](../button/usage.md), `Icon Button`, `Split Button`, [Segmented Button](../segmented-button/usage.md) (`Segmented Button Item`).
- **Selección:** [Checkbox](../checkbox/usage.md) (`Checkbox` y `Checkbox Item`), [Radio Button](../radio-button/usage.md) (`Radio Button Item`), `Switch`, `Selection Pill`, `Slider`, `List Selection`.
- **Navegación:** [Pagination](../pagination/usage.md) (`Pagination Item`), `Tabs Item`, [Contextual Menu](../contextual-menu/usage.md) (`Contextual Menu Item`), `Card/Link`.
- **Campos:** `_OTP Digit`, `_Date Picker Day`, `Dropzone`.

[Search](../search/usage.md), `_Input Field Control`, `_Field Dropdown` y `_Text Area Field` también figuran entre los preferidos, pero tienen su propio estado `focus` y no usan Focus Ring.
- **Filtros:** `Filter Button`.

La regla general de foco visible está en [design/foundations/accessibility.md](../../foundations/accessibility.md#2-foco-visible).

## Referencias

- Figma: página `🔗 Focus Ring` (`824:2860`); `Focus Ring` `824:2893`.
