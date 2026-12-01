---
name: git-mr
description: Sube los cambios de ds-humanist a una rama nueva en GitLab y deja el enlace para abrir el merge request hacia main. No fusiona. Úsalo solo cuando el usuario ejecute /git-mr.
argument-hint: "[nombre de rama o descripción del cambio]"
disable-model-invocation: true
model: sonnet
effort: low
metadata:
  author: "practicanteux (GreenApps)"
  source: "ds-humanist"
  version: "1.0.0"
  created: "2026-12-01"
---

# Subir cambios con merge request

Argumento recibido: `$ARGUMENTS`

Git no está en el PATH: usa `"/c/Program Files/Git/cmd/git.exe"` (Bash) o `& "C:\Program Files\Git\cmd\git.exe"` (PowerShell).

1. **Revisa qué se sube.** `git status -sb` y `git diff --stat`. Si no hay cambios, dilo y termina. Si ves archivos con secretos (`.env`, `settings.local.json`, credenciales), no los incluyas y avisa.
2. **Parte de main actualizado.** `git fetch origin`; guarda los cambios con `git stash -u`, cambia a `main`, `git pull --ff-only origin main`, crea la rama y recupera los cambios con `git stash pop`. Si hay conflictos, detente y explícalos.
3. **Nombre de la rama:** el del argumento, o uno descriptivo en kebab-case con prefijo según el contenido: `docs/` (documentación), `config/` (agentes, skills, configuración), `figma/` (registro de cambios de la librería), `fix/` (correcciones). Si la rama ya existe en `origin`, elige otro nombre.
4. **Commit:** `git add -A` y un mensaje en español, en imperativo, con una primera línea de menos de 72 caracteres y, si hay varios cambios, viñetas debajo. Termina el mensaje con la línea de coautoría que indique la sesión.
5. **Sube la rama:** `git push -u origin <rama>`.
6. **No fusiones.** Recuerda al usuario que marque «Delete source branch» al fusionar el merge request y que luego ejecute `/git-sync` para limpiar la rama local. Devuélvele el enlace para abrir el merge request que imprime GitLab (`https://gitlab.com/greenapps-group/ds-humanist/-/merge_requests/new?merge_request%5Bsource_branch%5D=<rama>`), el hash del commit y la lista de archivos incluidos.
