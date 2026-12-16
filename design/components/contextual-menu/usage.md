---
name: Contextual Menu
type: component
status: draft
figma: https://www.figma.com/design/zQRRhTBBmtvGPD735SJ20Y/Humanist---DS?node-id=112-79
storybook:
last_synced: 2026-12-11
sync: pending-code
---

# Contextual Menu — Uso

## Propósito

Lista flotante de acciones que se abre desde un botón (por ejemplo, el `ellipsis` de una fila) y se aplica al elemento sobre el que se abrió. Esta carpeta documenta la página `🔗 Contextual Menu` de Figma: `Contextual Menu` (el contenedor) y `Contextual Menu Item` (cada fila del menú).

## Cuándo usar / Cuándo no usar

**Usar:**
- Para agrupar acciones secundarias de un elemento (una fila, una tarjeta) que no caben como botones.
- Cuando las acciones dependen del elemento sobre el que se abre.

**No usar:**
- Para elegir un valor de un campo: usar `Dropdown Select` o `Dropdown Menu` (`Input Field`).
- Para navegar entre secciones: usar `Tabs` o `Sidebar`.
- Para la acción principal de una fila: usar un botón visible.
- Con una sola opción: usar el botón directamente.

## Casos de uso

- Menú de opciones de una fila de `Table` (columna de acciones).
- Menú de opciones de una tarjeta o un elemento de lista.

## Do / Don't

| Do | Don't |
|---|---|
| Labels que empiezan con verbo en infinitivo y son cortos | Labels largos o ambiguos |
| Poner primero las acciones más usadas | Mezclar acciones de distinto nivel sin separador |
| Separar con `separator` las acciones de otro tipo (por ejemplo, navegar a otro registro) | Usar muchos separadores |
| Usar `destructive` solo en acciones que borran o no se pueden deshacer | Usar `destructive` para desactivar algo reversible |
| Mostrar el hotkey solo si el atajo existe de verdad | Mostrar un hotkey de relleno |
| Usar `heading` para dar nombre a un grupo largo | Usar `heading` en menús de menos de 5 opciones |

## Contenido y microcopy

- **Label:** verbo en infinitivo + objeto si hace falta ("Exportar", "Ir al registro de seguridad"). Sin puntuación final.
- **Opciones de dos estados** (activar / desactivar): el label cambia según el estado actual del registro y muestra solo la acción posible. En Figma el ejemplo muestra "Activar / Desactivar" como texto de diseño.
- **Hotkey:** atajo en texto, alineado a la derecha. Formato y registro en [Hotkeys](../../foundations/hotkeys.md).

Los textos de cada pantalla van en `design/copy/`.

## En tablas

En una `Table`, la columna de acciones (`_Table Cell` con `type=actions`) funciona así:

- **Editar nunca va en el menú:** es un botón de la columna (icono `pencil`). Hay excepciones, que se irán documentando.
- **Detalle** también es un botón de la columna (icono `eye`).
- El menú se abre con el botón `ellipsis` (`options`).
- **O el botón, o las tres opciones:** la columna muestra el botón (`showButton`) o muestra las otras tres (`showDetail`, `showEdit`, `showOptions`), nunca ambos.
- **Set de opciones más repetido** (referencia en HIS EP-02, página `↳ Motivos de negación`, node `4099:19194`):

| # | Elemento | Notas |
|---|---|---|
| 1 | Activar / Desactivar | Opción |
| 2 | Exportar | Opción |
| — | Separador | |
| 3 | Ir al registro de seguridad | Opción |

Cada tabla puede variar su set de opciones según el módulo; el contenido concreto se define por pantalla.

## Comportamiento

- **Apertura:** al pulsar el botón que lo dispara. Se abre junto al disparador y se cierra al elegir una opción, al pulsar fuera o con Esc.
- **`state` de cada opción:** `default`, `hover` (fondo `color/background/action/secondary-event`) y `disabled` (opacidad reducida, no se puede elegir).
- **Scroll:** si el menú no cabe, se muestran `scroll-up` y `scroll-down` al inicio y al final del contenido.
- **Elementos no interactivos:** `heading`, `separator` y los de scroll no reciben hover ni se eligen.

## Relación con otros elementos

- [Table](../table/usage.md): la columna de acciones lo abre desde el `Icon Button` `ellipsis` de [Button](../button/usage.md).
- [Divider](../divider/usage.md): el `separator` incluye un `Divider` horizontal `sm`.

## Referencias

- Figma: página `🔗 Contextual Menu` (node `112:21`); `Contextual Menu` `112:79`, `Contextual Menu Item` `112:77`. En HIS EP-02, instancia `4099:19194`.
