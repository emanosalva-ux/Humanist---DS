---
name: git-sync
description: Sincroniza el repositorio local de ds-humanist con GitLab (trae main, la rama base y la rama actual) sin subir nada. Úsalo cuando el usuario ejecute /git-sync o pida sincronizar o actualizar el repositorio.
argument-hint: ""
model: haiku
effort: low
metadata:
  author: "practicanteux (GreenApps)"
  source: "ds-humanist"
  version: "1.1.0"
  created: "2026-12-01"
---

# Sincronizar el repositorio

Solo trae cambios: **nunca hagas commit, push ni merge** en esta skill. La **rama base** es la que indica `CLAUDE.md` (sección «Rama base»); en lo que sigue, `<base>` es esa rama. Git no está en el PATH: usa `"/c/Program Files/Git/cmd/git.exe"` (Bash) o `& "C:\Program Files\Git\cmd\git.exe"` (PowerShell).

1. `git fetch --prune origin`.
2. Mira `git status -sb` y la rama actual.
3. Si hay cambios sin commit, guárdalos con `git stash -u` antes de actualizar y recupéralos al final con `git stash pop`. Si `stash pop` da conflictos, detente y explícalos; no los resuelvas por tu cuenta.
4. Actualiza `main` con `git pull --ff-only origin main` y, si `<base>` no es `main`, también `<base>` con `git pull --ff-only origin <base>` (cambiando de rama si hace falta y volviendo luego a la rama original).
5. Si la rama original existe en `origin`, actualízala con `git pull --ff-only`. Si no puede avanzar en fast-forward (historias divergentes), no hagas merge ni rebase: avisa y pregunta.
6. Si la rama original ya está fusionada en `origin/<base>` (o su remota aparece como `[gone]`) y no hay cambios sin commit, pasa a `<base>` y déjalo ahí.
7. **Limpieza (siempre preguntando).** Lista las ramas locales fusionadas en `origin/<base>` o marcadas `[gone]` (`git branch --merged origin/<base>` y `git branch -vv`), sin contar `main` ni `<base>`. Si hay alguna, enuméralas y pregunta al usuario si las borra. Solo con su sí, bórralas con `git branch -d` (nunca `-D`). No borres ramas remotas en esta skill.

Responde en 3–5 líneas: rama actual, commits nuevos traídos (`git log --oneline` del rango), si quedan cambios sin commit y cualquier aviso.
