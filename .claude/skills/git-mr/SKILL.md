---
name: git-mr
description: Sube los cambios de ds-humanist a una rama nueva en GitLab y deja el enlace para abrir el merge request hacia la rama base (ver CLAUDE.md). No fusiona. Úsalo solo cuando el usuario ejecute /git-mr.
argument-hint: "[nombre de rama o descripción del cambio]"
disable-model-invocation: true
model: sonnet
effort: low
metadata:
  author: "practicanteux (GreenApps)"
  source: "ds-humanist"
  version: "1.1.0"
  created: "2026-12-01"
---

# Subir cambios con merge request

Argumento recibido: `$ARGUMENTS`

La **rama base** es la que indica `CLAUDE.md` (sección «Rama base»); en lo que sigue, `<base>` es esa rama. Git no está en el PATH: usa `"/c/Program Files/Git/cmd/git.exe"` (Bash) o `& "C:\Program Files\Git\cmd\git.exe"` (PowerShell).

1. **Revisa qué se sube.** `git status -sb` y `git diff --stat`. Si no hay cambios, dilo y termina. Si ves archivos con secretos (`.env`, `settings.local.json`, credenciales), no los incluyas y avisa.
2. **Parte de la rama base actualizada.** `git fetch origin`; guarda los cambios con `git stash -u`, cambia a `<base>`, `git pull --ff-only origin <base>`, crea la rama y recupera los cambios con `git stash pop`. Si hay conflictos, detente y explícalos.
3. **Nombre de la rama:** el del argumento, o uno descriptivo en kebab-case con prefijo según el contenido: `docs/` (documentación), `config/` (agentes, skills, configuración), `figma/` (registro de cambios de la librería), `fix/` (correcciones). Si la rama ya existe en `origin`, elige otro nombre.
4. **Commit:** `git add -A` y un mensaje en español, en imperativo, con una primera línea de menos de 72 caracteres y, si hay varios cambios, viñetas debajo. Termina el mensaje con la línea de coautoría que indique la sesión.
5. **Sube la rama:** `git push -u origin <rama>`.
6. **No fusiones.** Recuerda al usuario que marque «Delete source branch» al fusionar el merge request, que compruebe que su destino es `<base>` y que luego ejecute `/git-sync` para limpiar la rama local. Devuélvele el hash del commit, la lista de archivos incluidos y el enlace para abrir el merge request con la rama base como destino: `https://gitlab.com/greenapps-group/ds-humanist/-/merge_requests/new?merge_request%5Bsource_branch%5D=<rama>&merge_request%5Btarget_branch%5D=<base>` (no el que imprime GitLab, que apunta a `main`).
