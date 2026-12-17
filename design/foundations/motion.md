# Motion

Duraciones y curvas de las animaciones. Los valores viven en la colección de variables `motion` de Figma.

## Reglas de uso

- Si el usuario tiene activado `prefers-reduced-motion`, los cambios son inmediatos, sin animación.
- La salida de un elemento es su entrada reproducida al revés: misma duración, misma distancia y curva invertida.
- Duraciones y curvas siempre con tokens `motion/*`, nunca con valores sueltos.
- Los tokens se nombran por escala o por rol, no por componente: un drawer o un modal reutiliza los del sidebar.

## Animaciones definidas

### Sidebar

Referencia en Figma: frame `Frame 37` (node `803:22404`), instancia `Sidebar`.

| | Entrada | Salida |
|---|---|---|
| Qué se mueve | El sidebar se desplaza en horizontal (`translateX`) | Igual, en sentido contrario |
| Distancia | 289 px (ancho del sidebar) | 289 px |
| Duración | `motion/duration/level-4` (300 ms) | `motion/duration/level-4` (300 ms) |
| Curva | `motion/easing/enter` (desacelera al llegar) | `motion/easing/exit` (la de entrada al revés: acelera al irse) |

- El prototipo de Figma dura 283 ms; se redondea a 300 ms para encajar en la escala.
- En Figma la animación se repite en bucle con una pausa de 250 ms antes de empezar y otra al terminar. Esas pausas solo sirven para la vista previa; no forman parte de la animación.
- El contenido del sidebar se mueve con él; no tiene fundido propio.

## Tokens relacionados

Colección `motion` (un solo modo, `Default`). Las variables no tienen ámbito (scope) en Figma porque no se aplican a capas; se usan en prototipos y en código (`var(--hs-motion-duration-level-4)`; las curvas también como clases `ease-enter` y `ease-exit`).

| Token | Valor | Uso |
|---|---|---|
| `motion/duration/level-1` | 100 ms | |
| `motion/duration/level-2` | 150 ms | |
| `motion/duration/level-3` | 200 ms | |
| `motion/duration/level-4` | 300 ms | Sidebar |
| `motion/duration/level-5` | 400 ms | |
| `motion/easing/enter` | `cubic-bezier(0, 0, 0.35, 1)` | Elementos que entran o se expanden |
| `motion/easing/exit` | `cubic-bezier(0.65, 0, 1, 1)` | Elementos que salen o se colapsan |

Las curvas se guardan como texto (`string`): Figma no tiene un tipo de variable para curvas.

Exportadas en `tokens/motion/motion.json`.

## Do / Don't
