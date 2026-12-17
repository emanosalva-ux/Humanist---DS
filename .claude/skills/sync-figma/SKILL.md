---
name: sync-figma
description: Sincroniza cambios hechos en Figma con la documentación del design system (design/, tokens/) y con el código, usando los agentes figma-reader, ds-architect y storybook-dev. Se ejecuta con /sync-figma <url de Figma>, o sin URL para revisar todo el sistema.
argument-hint: "[url de Figma]"
disable-model-invocation: true
metadata:
  author: "practicanteux (GreenApps)"
  source: "ds-humanist"
  version: "1.2.0"
  created: "2026-11-29"
---

# Sincronizar Figma con el design system

Argumento recibido: `$ARGUMENTS`

## 0. Requisitos

- El MCP de Figma debe estar disponible. Si no lo está, detente y pide al usuario que lo autorice con `/mcp`.
- Lee `DESIGN.md` para conocer la estructura del repositorio.

## 1. Modo

- **Con URL**: sincroniza solo ese nodo, componente o librería.
- **Sin URL (revisión general)**: recorre los elementos de `design/` que tengan enlace en `figma:` y las variables de la librería. **Solo informa**: con los resúmenes del paso 1b, `ds-architect` compara cada elemento con su documentación y tú presentas una tabla con cada elemento, su `last_synced` y si hay diferencias con Figma. Después pregunta al usuario qué elementos quiere sincronizar y no cambies nada hasta que responda.

## 1b. Lectura de Figma: `figma-reader`

La lectura de Figma la hace `figma-reader` (Haiku), no `ds-architect` (Opus), para que las lecturas grandes no gasten contexto caro.

1. Reúne los componentes a leer: el nodo de la URL (si es una página, todos sus componentes) o, en revisión general, el `figma:` de cada elemento de `design/`.
2. Divídelos en **lotes de 4 componentes como máximo** y lanza un `figma-reader` por lote, **todos en paralelo** en el mismo mensaje. Pásale a cada uno el `fileKey`, el `sessionId` si lo hay y su lote.
3. Si alguno devuelve `Pendientes`, lanza otro lote solo con esos nodos.
4. Junta los resúmenes: son la entrada de `ds-architect`.

Si solo hay un componente pequeño, puedes saltarte este paso y dejar que `ds-architect` lo lea directamente.

## 2. Preparar la rama

`<base>` es la rama base que indica `CLAUDE.md` (sección «Rama base»).

```
git switch <base>
git pull
git switch -c sync/figma-<AAAA-MM-DD>-<nombre-corto>
```

Si hay cambios sin commitear, detente y pregunta al usuario qué hacer con ellos.

## 3. Documentación: `ds-architect`

`ds-architect` no aplica ningún cambio sin aprobación, así que este paso tiene dos fases:

1. **Propuesta:** lanza `ds-architect` con los resúmenes de `figma-reader` y la lista de archivos de `design/` y `tokens/` de esos elementos. Pídele solo la propuesta de cambios de su sección «Sincronización con Figma», y que no vuelva a leer Figma salvo para resolver una duda concreta.
2. **Validación:** muestra la propuesta al usuario y **espera su aprobación**. Puede aprobar todo, una parte o nada.
3. **Aplicación:** retoma el mismo `ds-architect` con `SendMessage` y la lista exacta de cambios aprobados para que los aplique. Si el usuario no aprobó nada, termina aquí.

Guarda la lista de cambios aplicados.

## 4. Código: `storybook-dev`

- Si existe código de componentes en el repositorio y hay elementos con `sync: pending-code`, lanza el agente `storybook-dev` para implementarlos y verificarlos.
- Si todavía no hay código, sáltate este paso y deja los elementos en `pending-code`.

## 5. Revisión y merge request

1. Muestra al usuario un resumen: archivos cambiados, cambios de tokens, elementos en `up-to-date` y en `pending-code`.
2. **Pide autorización antes de hacer commit y push.**
3. Con su autorización, haz commit y abre el merge request en GitLab:

```
git push -u origin HEAD -o merge_request.create -o merge_request.target=<base> -o "merge_request.title=Sync Figma: <resumen>"
```

Nunca hagas push directamente a `main` ni a `<base>`. Termina con el enlace al merge request.
