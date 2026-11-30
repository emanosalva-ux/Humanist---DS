---
name: ds-help
description: Muestra un resumen de los comandos y agentes disponibles en ds-humanist, con para qué sirve cada uno y cómo se usa. Úsalo cuando el usuario ejecute /ds-help o pregunte qué comandos o agentes hay en el design system.
argument-hint: "[comando o agente concreto]"
model: haiku
effort: low
metadata:
  author: "practicanteux (GreenApps)"
  source: "ds-humanist"
  version: "1.0.0"
  created: "2026-11-29"
---

# Ayuda de ds-humanist

Argumento recibido: `$ARGUMENTS`

Construye el resumen **leyendo los archivos en este momento**, no de memoria, para que siempre esté al día.

## 1. Recoge la información

- **Comandos:** cada carpeta de `.claude/skills/`. De su `SKILL.md` toma `name`, `description`, `argument-hint` y `metadata` (autor y versión).
- **Agentes:** cada archivo de `.claude/agents/`. De su cabecera toma `name` y `description`; de su sección «Skills», las skills de plugins que usa.

## 2. Responde

**Sin argumento**, muestra:

1. **Comandos**: una tabla con
   - el comando (`/nombre`) y sus argumentos;
   - para qué sirve, en una frase;
   - cuándo usarlo.

   No incluyas `/ds-help` en la tabla.
2. **Agentes**: una tabla con
   - el agente;
   - qué hace, en una frase;
   - en qué comandos participa;
   - qué skills de plugins usa.
3. **Flujo habitual**, en una línea: `/design-feature` para diseñar → `/sync-figma` para llevar los cambios de Figma a la documentación y al código.
4. **Requisitos**, solo los que apliquen:
   - MCP de Figma autorizado (`/mcp`);
   - servidor `documental` para Eywa;
   - plugins `design` y `figma` instalados.

**Con argumento** (el nombre de un comando o agente), muestra solo ese elemento con más detalle:

- para qué sirve;
- argumentos;
- pasos o responsabilidades principales;
- pausas de aprobación;
- un ejemplo de uso.

## Reglas

- Responde en el idioma del usuario.
- Sé breve: es una ayuda rápida, no la documentación completa. Para más detalle, remite a `DESIGN.md`.
- Este comando solo lee: no modifiques ningún archivo.
