# Copy por módulo

El texto específico de cada pantalla de HIS+ Manager y de sus variantes, agrupado por módulo.

## Qué es y qué no es

| | `foundations/content.md` | `copy/` |
|---|---|---|
| Responde a | **Cómo** se escribe | **Qué** texto va en cada pantalla y variante |
| Contiene | Voz y tono, reglas de microcopy, formatos y glosario (términos y estados) | Títulos, textos de detalle, mensajes y etiquetas por pantalla y situación |
| Alcance | Todo el sistema | Un archivo por módulo |

- Aquí **no se redefine ninguna regla**: se aplican y se enlazan a la sección de `content.md` que las justifica.
- Los nombres de estados salen del glosario de [content.md](../foundations/content.md#estados). No se repiten ni se renombran aquí.
- Los colores y el aspecto de un elemento no se documentan aquí: viven en el componente y en `foundations/`.
- Formatos de fecha, hora y cifras: [content.md §8](../foundations/content.md#8-formatos). Los límites y las condiciones de cada dato los dan las historias de usuario.

## Estructura

Un archivo por módulo, con el mismo criterio de agrupación que el glosario de `content.md` (Personas y módulos, Historia clínica y atención, Agenda y citas, PyM y metas):

```
design/copy/
├── README.md              ← este archivo
├── _module-template.md    ← plantilla para crear un módulo nuevo
└── <modulo>.md            ← p. ej. agenda-citas.md
```

Si un módulo crece demasiado, se parte en ese momento.

## Qué se diseña y qué se documenta

- **Página nueva:** se diseña en Paper aunque se parezca a otra, porque su flujo y sus formularios cambian.
- **Variante de una página ya diseñada** (otro estado, otro contenido, otro rol): no se redibuja. Se documenta aquí qué cambia y qué texto lleva.
- **Variante que cambia la estructura o el flujo:** se diseña como pantalla propia.

## Cómo se lee cada módulo

Cada pantalla del módulo tiene tres partes y las mismas cinco columnas:

| Parte | Contiene |
|---|---|
| **Copy base** | El texto que siempre está (el camino feliz) |
| **Variantes** | Lo que cambia según una condición |
| **Mensajes** | Errores, confirmaciones, toasts y estados vacíos |

| Columna | Qué escribir |
|---|---|
| **Elemento** | Dónde aparece: Título, Subtítulo, Badge, Botón, Banner, Campo, Helper, Tooltip, Toast… |
| **Condición** | Cuándo se muestra. `Siempre` en el copy base; en variantes, la situación (`Cita = Cancelada`, `Sin permiso`, `Lista vacía`) |
| **Texto** | El copy exacto. Los datos variables van entre llaves con un nombre descriptivo: `{paciente}`, `{fecha}` |
| **Regla** | Sección de `content.md` que lo justifica (`§4`, `§6`…) |
| **Estado** | `Propuesto` o `Aprobado` |

## Convenciones

1. **Una fila es un texto en una situación.** Si el mismo elemento cambia en tres situaciones, son tres filas.
2. **Lo que no cambia no se repite.** Una variante que no menciona un elemento hereda el del copy base.
3. **Lo que se oculta se escribe:** `(se oculta)` en la columna Texto, para que no se lea como un olvido.
4. **Estados con el nombre exacto del glosario**, en formato `Grupo = Valor` (`Cita = Cancelada`). El grupo se indica también en el encabezado de la pantalla.
5. **Una condición por cosa.** Si una variante depende de dos factores, se unen con `+` (`Cita = Cancelada + Sin permiso`).
6. **Nombres de variables sin ambigüedad:** `{fecha_cita}` y `{fecha_nacimiento}`, nunca `{fecha}` para dos cosas distintas en el mismo módulo.
7. **Un copy `Aprobado` no se cambia sin avisar:** se pasa de nuevo a `Propuesto` y se vuelve a aprobar.

## Flujo de trabajo

1. Historias de usuario del módulo (`eywa-reader`).
2. Arquitectura de la información, flujos y camino feliz (`ux-architect`). **Aprobación.**
3. Pantallas del camino feliz en Paper (`paper-designer`).
4. Copy base del módulo (`ux-writer`). **Aprobación.**
5. Variantes y condiciones, sacadas de las historias (`ux-architect` y `eywa-reader`).
6. Copy de las variantes y mensajes (`ux-writer`). **Aprobación.**
7. Pantallas solo para las variantes que cambian estructura o flujo (`paper-designer`).
8. `PENDIENTES.md` al día; los términos nuevos entran primero al glosario de `content.md`.

Un término o un estado nuevo entra primero al glosario de `content.md` y después se usa aquí.
