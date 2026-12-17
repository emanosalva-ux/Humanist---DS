// Dentro de cada elemento: sus cuatro páginas de documentación y, al final, sus stories (Ejemplos).
const ELEMENT_PAGES = ['*', ['Uso', 'Estilo', 'Accesibilidad', 'Código', 'Ejemplos']];

/** @type {import('@storybook/react-vite').StorybookConfig} */
const config = {
  // Las páginas de storybook/docs/ las genera storybook/generate-docs.mjs a partir de los .md.
  // Las stories de los componentes viven junto a su código, en src/ (ver src/README.md).
  stories: ['../storybook/**/*.mdx', '../src/**/*.stories.@(js|jsx|ts|tsx)'],
  addons: ['@storybook/addon-docs', '@storybook/addon-a11y'],
  framework: '@storybook/react-vite',
  // Es un sitio de documentación: sin la guía de inicio de Storybook en la barra lateral.
  features: { sidebarOnboardingChecklist: false, menuOnboardingChecklist: false },
  storySorts: [
    {
      order: [
        'Introducción',
        ['Humanist', 'Guía del sistema', 'Tipos de elemento', 'Proyectos en Paper', 'Changelog'],
        'Fundamentos',
        [
          'Color',
          'Tipografía',
          'Espaciado',
          'Forma',
          'Elevación',
          'Motion',
          'Iconografía',
          'Accesibilidad',
          'Contenido',
          'Atajos de teclado',
          'Nomenclatura',
        ],
        'Componentes',
        ELEMENT_PAGES,
        'Patrones',
        ELEMENT_PAGES,
        'Plantillas',
        ELEMENT_PAGES,
        'Tokens',
        ['Guía de tokens', 'Mapeo a Tailwind', 'Relaciones entre tokens'],
      ],
    },
  ],
};

export default config;
