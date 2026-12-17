# Iconografía

Los iconos son de **[Lucide](https://lucide.dev)** (repositorio: [github.com/lucide-icons/lucide](https://github.com/lucide-icons/lucide)). En código se usa su paquete para el framework del proyecto (por ejemplo `lucide-react`) y se busca el icono por su nombre en Lucide.

## Estilo

- **De línea** (outline), sin versiones rellenas.
- **Puntas y uniones redondeadas** (`stroke-linecap` y `stroke-linejoin`: `round`), como en Lucide.

## Reglas de uso

- **Trazo:** todos los iconos usan el grosor `stroke-icon`.
- **Color:** iconos y textos comparten tokens (`text-*`). Un icono junto a un texto usa el mismo token que el texto, salvo que el componente indique otro.
- **Tamaño:** se fija con `size-N`. El más habitual es `size-4` (16px); en algunos componentes se usa `size-5` (20px).
- En los componentes, los iconos intercambiables se exponen con una propiedad de intercambio de instancia, normalmente junto a un booleano `show…` (ver [naming.md](naming.md)).

## Tokens relacionados

Fuente: `tokens/` (`shape/border.json` → `stroke-width.icon`, `color/`, `size/dimension.json`). En Paper se importan desde `build/tokens/semantic.css` con `/sync-paper`.

## Do / Don't

- ✅ Icono de 16px con trazo `stroke-icon`.
- ❌ Cambiar el grosor del trazo de un icono a mano.
