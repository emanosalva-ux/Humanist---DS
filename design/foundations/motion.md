# Motion

Duraciones y curvas de las animaciones. Los valores viven en `tokens/motion/motion.json`. En Paper se importan desde `build/tokens/semantic.css` con `/sync-paper`.

## Reglas de uso

- Si el usuario tiene activado `prefers-reduced-motion`, los cambios son inmediatos, sin animación.
- La salida de un elemento es su entrada reproducida al revés: misma duración, misma distancia y curva invertida.
- Duraciones y curvas siempre con las clases `duration-level-N` y `ease-enter` / `ease-exit`, nunca con valores sueltos.
- Los tokens se nombran por escala o por rol, no por componente: un drawer o un modal reutiliza los del sidebar.

## Animaciones definidas

### Sidebar

| | Entrada | Salida |
|---|---|---|
| Qué se mueve | El sidebar se desplaza en horizontal (`translateX`) | Igual, en sentido contrario |
| Distancia | 289 px (ancho del sidebar) | 289 px |
| Duración | `duration-level-4` (300 ms) | `duration-level-4` (300 ms) |
| Curva | `ease-enter` (desacelera al llegar) | `ease-exit` (la de entrada al revés: acelera al irse) |

- El prototipo de referencia dura 283 ms; se redondea a 300 ms para encajar en la escala.
- El contenido del sidebar se mueve con él; no tiene fundido propio.

## Tokens relacionados

Un solo modo. Los tokens no se aplican a capas; se usan en prototipos y en código (`var(--hs-motion-duration-level-4)`; las curvas también como clases `ease-enter` y `ease-exit`).

| Token | Valor | Uso |
|---|---|---|
| `duration-level-1` | 100 ms | |
| `duration-level-2` | 150 ms | |
| `duration-level-3` | 200 ms | |
| `duration-level-4` | 300 ms | Sidebar |
| `duration-level-5` | 400 ms | |
| `ease-enter` | `cubic-bezier(0, 0, 0.35, 1)` | Elementos que entran o se expanden |
| `ease-exit` | `cubic-bezier(0.65, 0, 1, 1)` | Elementos que salen o se colapsan |

Las curvas se guardan como texto (`string`).

Exportadas en `tokens/motion/motion.json`.

## Do / Don't
