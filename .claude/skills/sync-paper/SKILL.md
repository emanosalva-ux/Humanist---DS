---
name: sync-paper
description: Sincroniza los tokens de Paper con el repositorio de ds-humanist a partir del tema de Tailwind (build/tokens/semantic.css y primitives.css): crea los que faltan, actualiza los que cambiaron y lista los que sobran. Úsalo cuando el usuario ejecute /sync-paper o pida actualizar los tokens en Paper.
argument-hint: "[fileId de Paper]"
metadata:
  author: "practicanteux (GreenApps)"
  source: "ds-humanist"
  version: "1.0.0"
  created: "2026-12-17"
---

# Sincronizar los tokens con Paper

Argumento recibido: `$ARGUMENTS`

El repositorio es la única fuente de verdad: Paper recibe los tokens, nunca al revés. Si en Paper hay un valor distinto, gana el del repositorio.

## 1. Prepara

1. Ejecuta `npm run tokens:check`. Si falla, detente y explica el error: no se sincroniza un tema roto.
2. Lee `build/tokens/semantic.css` y `build/tokens/primitives.css`. Los tokens de Paper son las variables del bloque «1. Semánticos» de `semantic.css` (el `:root` con los nombres de Paper): el nombre es la variable y el valor es el de Light y Desktop, resolviendo cada `var(--hs-*)` con su primitivo del bloque «1. Primitivos» de `primitives.css`. Deduce el tipo del valor y del nombre (color, opacidad, spacing, radius, fuente, tamaño de texto, breakpoint). Para la descripción, toma el valor Dark del bloque «2. Modo Dark» de `semantic.css` y el Mobile del bloque «2. Mobile» de `primitives.css`, si los hay (por ejemplo, `Dark: neutral/800 (#2a2e34)`). Ignora el bloque `@theme` de Tailwind y los `--shadow-color-*` (solo código).
3. Carga la guía de Paper (`get_guide` con `paper-mcp-instructions`) y abre el archivo: el `fileId` del argumento o, si no hay, el archivo de tokens del proyecto (`01MA08YP34BA716NDY8WPBCWKQ`, «Mild echo»). Lee sus tokens con `get_tokens`.

## 2. Compara y pide aprobación

Agrupa por tipo y muestra un resumen:

- **Nuevos:** están en el tema y no en Paper.
- **Cambiados:** mismo nombre, otro valor, tipo o descripción. Muestra el valor de Paper y el del repositorio.
- **Sobrantes:** están en Paper y no en el tema (por ejemplo, nombres antiguos).

Pide aprobación antes de escribir. Para los sobrantes, pide una aprobación aparte: puede haber diseños que los usen.

## 3. Aplica

1. Crea los nuevos con `create_tokens` y actualiza los cambiados con `set_tokens`, en lotes por tipo.
2. Sobrantes aprobados: bórralos si Paper ofrece una herramienta para hacerlo. Si no, dale al usuario la lista para que los borre a mano.
3. Vuelve a leer los tokens con `get_tokens` y confirma que coinciden con el tema.

## 4. Informa

En pocas líneas: cuántos tokens se crearon, actualizaron y retiraron, y qué quedó pendiente. Si hiciste cambios, añade una línea al `CHANGELOG.md`.

## Reglas

- No edites `primitives.css` ni `semantic.css` (se generan) ni los JSON de `tokens/` para que cuadren con Paper. Si algo de Paper debería estar en el sistema, propónlo como cambio en `tokens/`.
- Paper no tiene modos: Dark y Mobile van en la descripción de cada token y no se importan.
- No hagas commit: para subir los cambios del repositorio están `/git-pr` y `/git-main`.
