---
name: Button
type: component
status: draft
figma: https://www.figma.com/design/zQRRhTBBmtvGPD735SJ20Y/Humanist---DS?node-id=45-313
storybook:
last_synced: 2026-12-02
sync: pending-code
---

# Button — Uso

## Propósito

Lanza una acción: guardar, continuar, cancelar, abrir un menú. Es el elemento interactivo básico del sistema.

| Pieza | Nombre en Figma | Rol |
|---|---|---|
| Botón | `Button` | Acción con texto y, opcionalmente, iconos |
| Botón de icono | `Icon Button` | Acción solo con icono, cuando el espacio es reducido y el icono se entiende solo |
| Botón dividido | `Split Button` | Acción principal más un menú con acciones relacionadas |

## Cuándo usar / Cuándo no usar

**Usar** cuando:
- La persona tiene que ejecutar una acción o confirmar un paso.
- `Icon Button`: acciones repetidas en filas, barras de herramientas o cabeceras, con un icono conocido (editar, borrar, cerrar).
- `Split Button`: hay una acción principal clara y otras parecidas que se usan menos ("Guardar" + "Guardar como borrador").

**No usar** cuando:
- Lleva a otra página o recurso sin ejecutar nada: usa un enlace.
- Se elige una opción entre varias: usa `Segmented Button`, `Radio Button` o `Selection Pill`.
- Se activa o desactiva un ajuste: usa `Switch`.
- El icono no se entiende sin texto: usa `Button` con texto en lugar de `Icon Button`.

## Casos de uso

| Tipo | Para qué | Ejemplo |
|---|---|---|
| `primary` | La acción principal de la pantalla o del bloque. Una por zona | "Guardar", "Agendar cita" |
| `secondary` | Acciones importantes que no son la principal | "Exportar", "Cancelar" en un formulario |
| `tertiary` | Acciones de baja prioridad o repetidas, sin fondo | "Ver más", acciones de una fila |
| `quaternary` | Casos específicos de la interfaz. Como `tertiary`, pero con el contenido en `color/foreground/action/primary` | Botón de expandir y colapsar el sidebar |
| `destructive` | Acciones que borran o anulan algo | "Eliminar registro" |

## Do / Don't

| Do | Don't |
|---|---|
| Un solo `primary` por zona o por modal | Varios `primary` compitiendo |
| Verbo en infinitivo que diga qué pasa ("Guardar cambios") | Textos genéricos ("Aceptar", "OK") si hay uno más claro |
| Pide confirmación antes de una acción `destructive` irreversible | Eliminar sin confirmación |
| Muestra iconos solo si ayudan a entender la acción | Dejar los iconos de ejemplo de Figma (vienen visibles por defecto) |
| Da a cada `Icon Button` un tooltip con su nombre | `Icon Button` sin nombre visible ni tooltip |

## Contenido y microcopy

- Verbo en infinitivo y estilo oración: "Guardar cambios", "Agendar cita" (ver `design/foundations/content.md`).
- Corto: idealmente una o dos palabras, máximo cuatro.
- `destructive`: nombra lo que se elimina ("Eliminar paciente").

## Comportamiento

- Al pulsarlo (click, Enter o Espacio) ejecuta la acción.
- `hover`: cambia el fondo. `disabled`: todo el botón con `opacity/disabled` y no responde.
- El foco se muestra con el componente Focus Ring (ver `accessibility.md`).
- `Split Button`: la parte izquierda ejecuta la acción principal; la flecha de la derecha abre un menú con las acciones relacionadas. Solo se usa en `primary` y `md`.
- Si la acción tarda, el botón no debe poder pulsarse dos veces. No existe estado de carga en Figma.

## Relación con otros elementos

- Lo usan `Pagination`, `Modal`, `Drawer`, `Form`, `Table` y las cabeceras.
- `Split Button` se compone de un `Button` y un `Icon Button` (`primary`, `md`).
- `quaternary` lo usa el botón de expandir y colapsar del `Sidebar`.
- Los iconos son de Lucide (ver `design/foundations/iconography.md`).

## Referencias

- Figma: página `🔗 Button` (node `45:20`); Button `45:313`, Icon Button `45:458`, Split Button `45:506`.
