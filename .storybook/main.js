const ELEMENT_PAGES = ['*', ['Uso', 'Estilo', 'Accesibilidad', 'Código']];

/** @type {import('@storybook/react-vite').StorybookConfig} */
const config = {
  // Las páginas de storybook/docs/ las genera storybook/generate-docs.mjs a partir de los .md.
  stories: ['../storybook/**/*.mdx'],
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
        ['Guía de tokens', 'Mapeo a Tailwind'],
      ],
    },
  ],
};

export default config;
