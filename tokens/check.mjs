// Comprueba build/tokens/primitives.css + semantic.css con Tailwind 4 (npm run tokens:check):
// - existen todas las clases de classes.json y las variantes de modo y pantalla;
// - no existen las clases que el sistema prohíbe (paletas de Tailwind, grupos cruzados);
// - la fuente, la transición y las sombras por defecto son las del sistema;
// - el CSS final solo incluye lo que se usa y el tema no tiene referencias a sí mismo.
import { readFileSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import { compile } from '@tailwindcss/node';

const BUILD = new URL('../build/tokens/', import.meta.url);
const theme = ['primitives.css', 'semantic.css'].map((f) => readFileSync(new URL(f, BUILD), 'utf8')).join('\n');
const classes = JSON.parse(readFileSync(new URL('classes.json', BUILD), 'utf8'));

const compiler = await compile(`@import "tailwindcss";\n${theme}`, {
  base: fileURLToPath(new URL('../', import.meta.url)),
  onDependency() {},
});
const build = (candidates) => compiler.build(candidates);
const escape = (cls) => cls.replace(/[.:/[\]#%()]/g, '\\$&');
const has = (out, cls) => new RegExp(`\\.${escape(cls).replace(/[\\$]/g, '\\$&')}[\\s{:,)]`).test(out);

const errors = [];
const fail = (msg) => errors.push(msg);

// 1. Clases esperadas y variantes.
const VARIANTS = ['dark:bg-page', 'screen-tablet:p-4', 'screen-small:p-4', 'screen-large:p-4',
  'max-screen-tablet:p-4', 'max-screen-small:p-4', 'max-screen-standard:p-4', 'transition'];
const expected = [...classes, ...VARIANTS];
const out = build(expected);
for (const cls of expected) if (!has(out, cls)) fail(`Falta la clase ${cls}`);

// 2. Clases prohibidas: paletas y escalas de Tailwind, grupos cruzados, posición con la escala.
const FORBIDDEN = ['bg-red-500', 'text-gray-900', 'text-lg', 'text-base', 'shadow-md', 'rounded-xl', 'font-mono',
  'animate-spin', 'blur-sm', 'text-page', 'bg-heading', 'text-chart-green', 'border-page', 'p-7', 'w-7', 'gap-0.5',
  'w-level-4', 'p-size-4', 'top-4', 'inset-4', 'leading-h1', 'font-h1', 'screen-mobile:p-4'];
// Tailwind genera siempre p-px, duration-200 y los valores arbitrarios (p-[13px]): solo los frena el lint de la app.
const outForbidden = build(FORBIDDEN);
for (const cls of FORBIDDEN) if (has(outForbidden, cls)) fail(`Existe ${cls} y no debería`);

// 3. Valores por defecto.
const themeVar = (name) => theme.match(new RegExp(`${name}:\\s*([^;]+);`))?.[1];
if (!/font-family:\s*var\(--font-sans/.test(out)) fail('El texto sin clase no usa --font-sans');
if (!/--font-sans:\s*var\(--hs-font-family\),\s*ui-sans-serif/.test(theme)) fail('--font-sans no tiene fuentes de respaldo');
const duration = themeVar('--default-transition-duration');
if (!duration || !out.includes(`var(--tw-duration, ${duration})`)) fail('transition no usa la duración por defecto');
const ease = themeVar('--default-transition-timing-function');
if (!ease || !out.includes(`var(--tw-ease, ${ease})`)) fail('transition no usa la curva por defecto');

// 4. Sombras: color con alfa precalculado, sin color-mix.
const elevation = out.match(/\.shadow-elevation-1\s*\{[^}]*\}/)?.[0] ?? '';
if (!elevation.includes('var(--shadow-color-subtle)')) fail('shadow-elevation-1 no usa --shadow-color-subtle');
if (/color-mix\([^)]*--shadow-color/.test(theme)) fail('Las sombras siguen usando color-mix');

// 5. Solo lo usado y sin referencias a sí mismo.
const small = build(['p-4']);
if (/--width-10:/.test(small) || /--background-color-page:/.test(small)) fail('El CSS incluye variables de tema sin usar (¿static?)');
const block = theme.slice(theme.indexOf('@theme'));
for (const [, name, ref] of block.matchAll(/(--[\w-]+):\s*var\((--[\w-]+)\);/g)) {
  if (name === ref) fail(`El tema define ${name} con una referencia a sí mismo`);
}

if (errors.length) {
  console.error(`tokens:check: ${errors.length} error(es)\n- ${errors.join('\n- ')}`);
  process.exit(1);
}
console.log(`tokens:check: bien. ${expected.length} clases y variantes existen, ${FORBIDDEN.length} prohibidas no existen.`);
