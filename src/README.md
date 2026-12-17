# Código de los elementos

Aquí va el código en React de los elementos del sistema y sus stories de Storybook. Cada elemento tiene una carpeta con el mismo nombre que su documentación en `design/`:

```
src/
├── components/<slug>/     ← mismo <slug> que design/components/<slug>/
│   ├── <Nombre>.jsx       ← el componente (y sus piezas internas, si las tiene)
│   └── <Nombre>.stories.jsx
├── patterns/<slug>/       ← mismo <slug> que design/patterns/<slug>/
└── templates/<slug>/      ← mismo <slug> que design/templates/<slug>/
```

- `<Nombre>` en PascalCase, según [naming.md](../design/foundations/naming.md): `Icon Button` → `IconButton`. Una carpeta puede tener varios componentes (`button/` lleva `Button`, `IconButton` y `SplitButton`), cada uno con su archivo.
- La extensión (`.jsx` o `.tsx`) depende de la decisión sobre TypeScript, pendiente en `PENDIENTES.md`. Storybook ya lee las dos.

## Stories

Storybook carga cualquier `*.stories.*` de `src/`. Para que las stories queden junto a la documentación del elemento, el `title` es `<Grupo>/<name>/Ejemplos`, donde `<name>` es el `name:` del frontmatter de su `usage.md`:

```jsx
export default {
  title: 'Componentes/Radio Button/Ejemplos',
  component: RadioButtonGroup,
};
```

Así, en la barra lateral, cada elemento muestra Uso, Estilo, Accesibilidad, Código y, al final, Ejemplos. El grupo es `Componentes`, `Patrones` o `Plantillas`.

Qué stories escribir (variantes, estados, Playground, tests de interacción y accesibilidad) lo indica el agente `storybook-dev`. Al publicar un elemento, rellena `storybook:` en el frontmatter de sus cuatro `.md` con el enlace a sus Ejemplos y la ruta del código en «Referencias» de `code.md`.
