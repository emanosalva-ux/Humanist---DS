// Genera las páginas de documentación de Storybook a partir de los .md del repositorio.
//
// Los .md siguen siendo la única fuente de verdad: cada página MDX generada solo importa
// su .md (con ?raw) y lo pinta con <DocPage>. No edites storybook/docs/ a mano: se borra
// y se vuelve a crear cada vez que arranca o se construye Storybook. Las páginas se guardan en
// el repositorio: si añades, quitas o renombras un .md, sube también los cambios de storybook/docs/.
//
// Salida:
//   storybook/docs/**/*.mdx   una página por archivo .md
//   storybook/docs/routes.json  ruta del .md -> id de la página, para reescribir los enlaces
import { existsSync, mkdirSync, readdirSync, readFileSync, rmSync, writeFileSync } from 'node:fs';
import { dirname, join, posix, relative } from 'node:path';
import { fileURLToPath } from 'node:url';
import { toId } from 'storybook/internal/csf';

const ROOT = fileURLToPath(new URL('../', import.meta.url));
const OUT = fileURLToPath(new URL('./docs/', import.meta.url));
const COMPONENT = fileURLToPath(new URL('./components/DocPage.jsx', import.meta.url));

// Páginas sueltas: ruta del .md -> título en Storybook.
const PAGES = {
  'README.md': 'Introducción/Humanist',
  'DESIGN.md': 'Introducción/Guía del sistema',
  'design/element-types.md': 'Introducción/Tipos de elemento',
  'design/paper-projects.md': 'Introducción/Proyectos en Paper',
  'CHANGELOG.md': 'Introducción/Changelog',
  'tokens/README.md': 'Tokens/Guía de tokens',
  'tokens/MAPEO-TAILWIND.md': 'Tokens/Mapeo a Tailwind',
};

const FOUNDATIONS = {
  color: 'Color',
  typography: 'Tipografía',
  spacing: 'Espaciado',
  shape: 'Forma',
  elevation: 'Elevación',
  motion: 'Motion',
  iconography: 'Iconografía',
  accessibility: 'Accesibilidad',
  content: 'Contenido',
  hotkeys: 'Atajos de teclado',
  naming: 'Nomenclatura',
};

// Los cuatro archivos de cada elemento, en el orden en que se muestran.
const ELEMENT_FILES = {
  usage: 'Uso',
  style: 'Estilo',
  accessibility: 'Accesibilidad',
  code: 'Código',
};

const ELEMENT_GROUPS = {
  'design/components': 'Componentes',
  'design/patterns': 'Patrones',
  'design/templates': 'Plantillas',
};

const toPosix = (p) => p.split('\\').join('/');

function frontmatterName(file) {
  const match = readFileSync(join(ROOT, file), 'utf8').match(/^---\r?\n([\s\S]*?)\r?\n---/);
  return match?.[1].match(/^name:\s*(.+?)\s*$/m)?.[1];
}

function collectPages() {
  const pages = [];
  const add = (file, title) => {
    if (existsSync(join(ROOT, file))) pages.push({ file, title });
  };

  for (const [file, title] of Object.entries(PAGES)) add(file, title);

  const foundations = join(ROOT, 'design/foundations');
  for (const entry of readdirSync(foundations).filter((f) => f.endsWith('.md'))) {
    const slug = entry.replace(/\.md$/, '');
    add(`design/foundations/${entry}`, `Fundamentos/${FOUNDATIONS[slug] ?? slug}`);
  }

  for (const [dir, group] of Object.entries(ELEMENT_GROUPS)) {
    const abs = join(ROOT, dir);
    if (!existsSync(abs)) continue;
    for (const element of readdirSync(abs, { withFileTypes: true })) {
      if (!element.isDirectory()) continue;
      const base = `${dir}/${element.name}`;
      const name = frontmatterName(`${base}/usage.md`) ?? element.name;
      for (const [file, label] of Object.entries(ELEMENT_FILES)) {
        add(`${base}/${file}.md`, `${group}/${name}/${label}`);
      }
    }
  }
  return pages;
}

const pages = collectPages();

rmSync(OUT, { recursive: true, force: true });
mkdirSync(OUT, { recursive: true });

const routes = {};
for (const { file, title } of pages) {
  routes[file] = toId(title, 'docs');

  const mdxPath = join(OUT, file.replace(/\.md$/, '.mdx'));
  mkdirSync(dirname(mdxPath), { recursive: true });
  const rel = (target) => {
    const r = toPosix(relative(dirname(mdxPath), target));
    return r.startsWith('.') ? r : `./${r}`;
  };

  writeFileSync(
    mdxPath,
    `{/* Generado por storybook/generate-docs.mjs a partir de ${file}. No editar. */}
import { Meta } from '@storybook/addon-docs/blocks';
import { DocPage } from '${rel(COMPONENT)}';
import source from '${rel(join(ROOT, file))}?raw';

<Meta title="${title}" />

<DocPage source={source} path="${posix.normalize(file)}" />
`,
  );
}

writeFileSync(join(OUT, 'routes.json'), `${JSON.stringify(routes, null, 2)}\n`);
console.log(`Storybook: ${pages.length} páginas de documentación generadas en storybook/docs/`);
