# Motion

<!-- Pendiente: el sistema todavía no tiene tokens de duración ni de easing -->

## Reglas de uso

- Si el usuario tiene activado `prefers-reduced-motion`, los cambios son inmediatos, sin animación.

### Pendiente de definir

- **Animación del sidebar del UI Shell** (expandir y colapsar): duración y curva. Hay una propuesta en revisión:
  - Expandir: 250ms, `cubic-bezier(0.2, 0, 0, 1)`.
  - Colapsar: 200ms, `cubic-bezier(0.3, 0, 0.8, 0.15)`.
  - Contenido del sidebar: fade de 150ms, `ease-out`.
- Cuando se definan, pueden convertirse en tokens con escala ordinal (por ejemplo `motion/duration/…` y `motion/easing/…`) y reutilizarse en modales, drawers y menús.

## Tokens relacionados

Ninguno por ahora.

## Do / Don't
