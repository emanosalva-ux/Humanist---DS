---
name: Search
type: component
status: draft
figma: https://www.figma.com/design/zQRRhTBBmtvGPD735SJ20Y/Humanist---DS?node-id=153-21
storybook:
last_synced: 2026-11-30
sync: pending-code
---

# Search — Uso

## Propósito

Campo para buscar o filtrar contenido. Mientras el usuario escribe, muestra debajo un menú con resultados o sugerencias.

## Cuándo usar / Cuándo no usar

**Usar** cuando el usuario necesita encontrar un elemento concreto dentro de un conjunto (pacientes, registros, opciones) escribiendo parte de su nombre.

**No usar**:
- para introducir datos de un formulario: usa Input Field;
- para elegir entre pocas opciones conocidas: usa un selector (Dropdown).

## Casos de uso

- Buscar un paciente o un registro y navegar a él.
- Filtrar una lista larga a partir de texto.

## Do / Don't

- Do: mostrar resultados desde el primer carácter.
- Do: mantener el texto escrito al cerrar el menú con Esc.
- Don't: abrir el menú vacío cuando no hay resultados.
- Don't: usar Search como campo de formulario con validación.

## Contenido y microcopy

- Placeholder por defecto: "Buscar". Puede concretarse ("Buscar paciente").
- Botón de borrar: etiqueta accesible "Borrar búsqueda".

## Comportamiento

| Elemento | Acción | Comportamiento |
|---|---|---|
| Campo | Click o Tab | Recibe el foco. Se muestra el botón de borrar aunque esté vacío |
| Campo | Escribir | Desde el primer carácter se abre el menú con resultados, que se actualizan con cada carácter |
| Botón de borrar | Click | Borra el texto y mantiene el foco en el campo |
| Resultado | Click o Enter | Cierra el menú y navega al resultado |
| Teclado | Esc | Cierra el menú sin borrar el texto |

- Sin resultados, el menú no se abre.
- No hay estado de carga.
- Texto largo: igual que Input Field, se recorre con las flechas del teclado.

## Relación con otros elementos

- Comparte la base visual del campo de Input Field.
- El menú es una instancia de `UDL/Dropdown Menu` (página Input Field), con `show search` desactivado.

## Referencias

- Figma: página `🔗 Search`, componente `Search` (node `153:21`).
