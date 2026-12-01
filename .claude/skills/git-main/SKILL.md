---
name: git-main
description: Sube los cambios de ds-humanist directamente a main (commit en una rama, merge sin merge request y push). Úsalo solo cuando el usuario ejecute /git-main.
argument-hint: "[descripción del cambio]"
disable-model-invocation: true
model: sonnet
effort: low
metadata:
  author: "practicanteux (GreenApps)"
  source: "ds-humanist"
  version: "1.0.0"
  created: "2026-12-01"
---

# Subir cambios directo a main

Argumento recibido: `$ARGUMENTS`

Esta skill **se salta la revisión por merge request**. Úsala solo para cambios pequeños o ya revisados. Git no está en el PATH: usa `"/c/Program Files/Git/cmd/git.exe"` (Bash) o `& "C:\Program Files\Git\cmd\git.exe"` (PowerShell).

1. **Revisa qué se sube.** `git status -sb` y `git diff --stat`. Si no hay cambios, dilo y termina. Si ves archivos con secretos (`.env`, `settings.local.json`, credenciales), no los incluyas y avisa.
2. **Parte de main actualizado.** `git fetch origin`; guarda los cambios con `git stash -u`, cambia a `main`, `git pull --ff-only origin main`, crea una rama con el mismo criterio de nombres que `/git-mr` (`docs/`, `config/`, `figma/`, `fix/`) y recupera los cambios con `git stash pop`. Si hay conflictos, detente y explícalos.
3. **Commit:** `git add -A` y un mensaje en español, en imperativo, primera línea de menos de 72 caracteres y viñetas si hay varios cambios. Termina con la línea de coautoría que indique la sesión.
4. **Sube la rama** (`git push -u origin <rama>`) para que quede registro.
5. **Fusiona en main:** cambia a `main`, `git merge --no-ff <rama> -m "Merge branch '<rama>' into 'main'"` y `git push origin main`. Si el push a `main` es rechazado (rama protegida o main avanzó), no fuerces nada: avisa y ofrece usar `/git-mr`.
6. **Borra la rama usada**, ya fusionada: `git branch -d <rama>` y `git push origin --delete <rama>`. Hazlo solo si el push a `main` fue bien.
7. Devuelve en pocas líneas: hash del commit y del merge, rama usada (ya borrada) y archivos incluidos.

Nunca uses `--force`, `reset --hard` ni reescribas historia.
