# Iconografía

Los iconos son de **[Lucide](https://lucide.dev)** (repositorio: [github.com/lucide-icons/lucide](https://github.com/lucide-icons/lucide)). En código se usa su paquete para el framework del proyecto (por ejemplo `lucide-react`) y se busca el icono por su nombre en Lucide.

## Estilo

- **De línea** (outline), sin versiones rellenas.
- **Puntas y uniones redondeadas** (`stroke-linecap` y `stroke-linejoin`: `round`), como en Lucide.

## Reglas de uso

- **Trazo:** todos los iconos usan el grosor `icon/base`.
- **Color:** iconos y textos comparten tokens (`color/foreground/*`). Un icono junto a un texto usa el mismo token que el texto, salvo que el componente indique otro.
- **Tamaño:** se fija con `dimension/size-N`. El más habitual es `dimension/size-6` (16px); en algunos componentes se usa `dimension/size-7` (20px).
- En los componentes, los iconos intercambiables se exponen con una propiedad de intercambio de instancia, normalmente junto a un booleano `show…` (ver [naming.md](naming.md)).

## Tokens relacionados

Variables de Figma: colecciones `border` (`icon/base`), `color` (`color/foreground/*`) y `dimension`. Exportadas en `tokens/` (`shape/border.json` → `border.icon.base`, `color/`, `size/dimension.json`).

## Do / Don't

- ✅ Icono de 16px con trazo `icon/base`.
- ❌ Cambiar el grosor del trazo de un icono a mano.
