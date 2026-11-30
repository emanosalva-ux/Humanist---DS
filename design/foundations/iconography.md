# Iconografía

<!-- Pendiente: estilo de iconos y librería de origen -->

## Reglas de uso

- **Trazo:** todos los iconos usan el grosor `icon/base`.
- **Color:** iconos y textos comparten tokens (`color/text-icon/*`). Un icono junto a un texto usa el mismo token que el texto, salvo que el componente indique otro.
- **Tamaño:** se fija con `dimension/size N`. El más habitual es `dimension/size 6` (16px); en algunos componentes se usa `dimension/size 7` (20px).
- En los componentes, los iconos intercambiables se exponen con una propiedad de intercambio de instancia, normalmente junto a un booleano `show…` (ver [naming.md](naming.md)).

## Tokens relacionados

Variables de Figma: `semantic` → `icon/base`, `color/text-icon/*`, `dimension/*`. Pendiente de exportar a `tokens/`.

## Do / Don't

- ✅ Icono de 16px con trazo `icon/base`.
- ❌ Cambiar el grosor del trazo de un icono a mano.
