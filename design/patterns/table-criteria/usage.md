---
name: Table Criteria
type: pattern
status: draft
figma: https://www.figma.com/design/zQRRhTBBmtvGPD735SJ20Y/Humanist---DS?node-id=212-430
storybook:
last_synced: 2026-12-02
sync: pending-docs
---

# Table Criteria — Uso

> **Borrador.** Ya están documentados todos los componentes que forman este pattern: `Badge Filter`, `Button`, `Divider`, `ScrollBar`, `Table` y `Table Toolbar`. Falta revisar las reglas de esta página contra ellos y resolver la decisión pendiente de la `x` del chip de orden.

## Propósito

Muestra, encima de una tabla, el orden y los filtros que se están aplicando a sus registros, y deja quitarlos. Así el usuario sabe siempre por qué ve esos registros y en qué orden.

Es un pattern porque combina componentes que ya existen (`Badge Filter`, un divisor y `Button`) con reglas propias de contenido y orden. En Figma es la pieza interna `_Table Criteria`, que `Table` expone como `criteria ↴`.

| Pieza | Nombre en Figma | Rol |
|---|---|---|
| Chip de orden | `sort chip` (`Badge Filter`, icono `arrow-down-up`) | Orden aplicado a la tabla. Siempre uno |
| Divisor | `divider` (divisor vertical `sm`) | Separa el orden de los filtros |
| Chips de filtro | `filter chip` en el slot `↳ filters` (`Badge Filter`, icono `list-filter`) | Un chip por filtro aplicado |
| Limpiar todo | `clear` (`Button` `tertiary` `sm`) | Quita todos los filtros de una vez |
| Botones de la barra | `filter` y `sort` en `toolbar ↴` (`Table Toolbar`) | Abren el menú para añadir filtros o cambiar el orden |

## Cuándo usar / Cuándo no usar

**Usar** cuando:
- La tabla tiene un orden visible para el usuario o se puede filtrar (casi todas las tablas de `Content/List`).

**No usar** cuando:
- La tabla tiene pocos registros fijos y no se ordena ni se filtra: oculta la fila con `showCriteria=false` en `Table`.
- Se quiere alternar entre vistas excluyentes: usa `Segmented Button`.
- Es una búsqueda por texto: va en el `Search` de la barra de herramientas, no como chip.

## Casos de uso

- Listado de pacientes ordenado por fecha y filtrado por estado y EPS: "Fecha: más reciente" | "Estado: Activo" · "EPS: Nuestra EPS".
- Agenda del día ordenada por hora: "Hora de cita: más próxima".
- Reserva de cita, con solo las citas de hoy en adelante: "Fecha: Desde hoy" (ver [Orden por defecto](#orden-por-defecto)).

## Do / Don't

| Do | Don't |
|---|---|
| El chip de orden primero, luego el divisor y los filtros | Mezclar el orden entre los filtros o ponerlo al final |
| Un chip por filtro, con el nombre de la columna que filtra | Filtros sobre datos que no se ven en ninguna columna |
| "Campo: valor" ("Estado: Activo") | Solo el valor ("Activo") o frases ("Mostrando solo activos") |
| Dirección del orden con palabras ("más reciente", "más próxima") | "Fecha ↓", "DESC", "Fecha: descendente" |
| Mostrar siempre el orden, también el orden por defecto | Ocultar el chip de orden cuando no se ha cambiado |

## Contenido y microcopy

### Formato del label

- **"Campo: valor"**: el nombre de la columna, dos puntos, un espacio y el valor. Sin punto final.
- El **campo** es el título de la columna tal como aparece en la cabecera de la tabla ("Hora de cita", "EPS").
- El **valor** va en estilo oración (ver [content.md](../../foundations/content.md#3-mayúsculas-estilo-oración)):
  - En los filtros, el valor se escribe como la opción del menú de filtro: mayúscula inicial y la forma del glosario ("Estado: Activo", "Cita: Confirmada"). Los nombres propios y las siglas conservan su forma ("EPS: Nuestra EPS").
  - En el orden, la dirección va en minúscula porque continúa la frase ("Fecha: más reciente").
- Con varios valores en un filtro, se separan con coma ("Estado: Activo, Inactivo"). Si no caben, se resumen con el número ("Estado: 3 seleccionados").
- Fechas, horas y cifras en los formatos de [content.md](../../foundations/content.md#8-formatos) ("Fecha: 06/11/2026–10/11/2026").

### Orden

- Siempre hay un orden y siempre se muestra en el primer chip.
- La dirección se nombra según el tipo de dato de la columna:

| Tipo de columna | Direcciones | Ejemplo |
|---|---|---|
| Fecha de creación o de registro | más reciente · más antigua | "Fecha: más reciente" |
| Fecha u hora futura (citas, vencimientos) | más próxima · más lejana | "Hora de cita: más próxima" |
| Texto | A–Z · Z–A | "Paciente: A–Z" |
| Número | mayor a menor · menor a mayor | "Edad: menor a mayor" |

- El adjetivo concuerda con el campo: "Fecha: más reciente", "Hora de cita: más próxima".

### Orden por defecto

- **Regla general:** los registros se muestran por fecha de creación, del más reciente al más antiguo. El chip de orden dice **"Fecha: más reciente"** y el usuario puede cambiarlo.
- **Excepción, listados de citas futuras** (por ejemplo, Reserva de cita): solo se muestran las citas de hoy en adelante, de la más próxima a la más lejana. El chip dice **"Fecha: Desde hoy"**.

### Filtros

- Cada filtro corresponde a una columna visible de la tabla. Si una columna se oculta, su filtro deja de ofrecerse.
- Los filtros se muestran en el orden en que se aplicaron.
- "Limpiar todo" es el texto fijo del botón (no "Borrar filtros" ni "Quitar todo").

## Comportamiento

- Al aplicar un filtro desde el botón de filtro de la barra, aparece su chip al final de los filtros y la tabla se actualiza.
- Al pulsar la `x` de un chip de filtro, se quita ese filtro.
- "Limpiar todo" quita todos los filtros. Solo se muestra cuando hay al menos un filtro.
- El divisor solo se muestra cuando hay al menos un filtro.
- El orden se cambia desde el botón de orden de la barra; el chip de orden se actualiza con el nuevo criterio.
- Si los filtros no devuelven registros, la tabla pasa a `state=no-results` y conserva los chips para que el usuario pueda quitarlos.
- Si los chips no caben en el ancho de la tabla, la fila se desplaza en horizontal (`showScroll`), sin salto de línea.

## Relación con otros elementos

- Va dentro de `Table` (`showCriteria`), debajo de `Table Toolbar`.
- Los botones `filter` y `sort` de `Table Toolbar` (`showFilter`, `showSort`) abren los menús que crean los chips. Si la tabla no se filtra, oculta a la vez `showFilter` en la barra y `showFilters` en la fila.
- Usa [`Badge Filter`](../../components/badge/usage.md) para los chips y [`Button`](../../components/button/usage.md) `tertiary` `sm` para "Limpiar todo".
- Se usa en el pattern `Content/List` (ver [element-types.md](../../element-types.md#patterns-de-contenido-content)).

## Referencias

- Figma: `_Table Criteria` (node `212:430`), `Table` (`669:4424`), `Table Toolbar` (`212:405`), `Badge Filter` (`273:5025`).
- [content.md](../../foundations/content.md): mayúsculas, formatos y glosario de estados.
