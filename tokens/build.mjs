// Genera build/tokens/theme.css (Tailwind 4) a partir de tokens/**/*.json.
import { mkdir, writeFile } from 'node:fs/promises';
import StyleDictionary from 'style-dictionary';

const EXT = 'co.humanist.figma';

// Archivos sin modos. Los que tienen modos se añaden en load().
const PRIMITIVES = ['tokens/color/primitives.json', 'tokens/size/scale.json'];
const SYSTEM = [
  'tokens/size/spacing.json',
  'tokens/size/dimension.json',
  'tokens/shape/border.json',
  'tokens/motion/motion.json',
  'tokens/effects/shadow.json',
  'tokens/effects/elevation.json',
  'tokens/typography/styles.json',
];

// Los nombres de Figma pueden llevar espacios (paragraph-spacing/size 1): en CSS pasan a guion.
const cssName = (path) => `--hs-${path.join('-').replace(/\s+/g, '-')}`;
const refToVar = (ref) => `var(${cssName(ref.slice(1, -1).split('.'))})`;
const isRef = (v) => typeof v === 'string' && v.startsWith('{');
const val = (v) => (isRef(v) ? refToVar(v) : v);

async function load(theme, viewport) {
  const sd = new StyleDictionary({
    usesDtcg: true,
    source: [...PRIMITIVES, ...SYSTEM, `tokens/color/semantic.${theme}.json`, `tokens/breakpoints/${viewport}.json`],
    platforms: { css: {} },
    log: { verbosity: 'silent', errors: { brokenReferences: 'throw' } },
  });
  const { allTokens } = await sd.getPlatformTokens('css');
  return allTokens;
}

const from = (tokens, ...files) => tokens.filter((t) => files.some((f) => t.filePath.replace(/\\/g, '/').endsWith(f)));

function cssValue(token) {
  const { $value: original, $extensions } = token.original;
  const type = token.$type;
  const alpha = $extensions?.[EXT]?.opacity && $extensions[EXT];
  // Color con opacidad: se conservan las dos referencias.
  if (alpha) return `color-mix(in srgb, ${refToVar(alpha.color)} ${refToVar(alpha.opacity)}, transparent)`;
  if (isRef(original)) return refToVar(original);
  if (token.path[0] === 'opacity') return `${original}%`;
  if (type === 'cubicBezier') return `cubic-bezier(${original.join(', ')})`;
  if (type === 'fontFamily') return `"${original}", sans-serif`;
  if (type === 'shadow') {
    return original.map((s) => [s.offsetX, s.offsetY, s.blur, s.spread, s.color].map(val).join(' ')).join(', ');
  }
  return original;
}

// Un text style no cabe en una variable: se reparte en font, letter-spacing y, si los tiene, paragraph-spacing y text-decoration.
function declareTypography(token) {
  const name = cssName(token.path);
  const { fontFamily, fontWeight, fontSize, lineHeight, letterSpacing } = token.original.$value;
  const ext = token.original.$extensions?.[EXT] ?? {};
  return [
    `  ${name}-font: ${val(fontWeight)} ${val(fontSize)}/${val(lineHeight)} ${val(fontFamily)};`,
    `  ${name}-letter-spacing: ${letterSpacing};`,
    ...(ext.paragraphSpacing ? [`  ${name}-paragraph-spacing: ${val(ext.paragraphSpacing)};`] : []),
    ...(ext.textDecoration ? [`  ${name}-text-decoration: ${ext.textDecoration};`] : []),
  ];
}

const declare = (tokens) =>
  tokens.flatMap((t) => (t.$type === 'typography' ? declareTypography(t) : [`  ${cssName(t.path)}: ${cssValue(t)};`]));

const light = await load('light', 'desktop');
const dark = await load('dark', 'desktop');
const mobile = await load('light', 'mobile');

const lightSemantic = from(light, 'semantic.light.json');
const darkSemantic = from(dark, 'semantic.dark.json');
const desktopTokens = from(light, 'breakpoints/desktop.json');
const mobileTokens = from(mobile, 'breakpoints/mobile.json');

const samePaths = (a, b) => a.length === b.length && a.every((t) => b.some((u) => u.path.join() === t.path.join()));
if (!samePaths(lightSemantic, darkSemantic)) throw new Error('Light y Dark no definen los mismos tokens');
if (!samePaths(desktopTokens, mobileTokens)) throw new Error('Desktop y Mobile no definen los mismos tokens');

// ---------- Utilidades de Tailwind ----------

// Cada grupo de color de Figma genera solo su tipo de clase, para no repetir el grupo en el nombre
// (bg-page en vez de bg-background-page). chart sirve para cualquier propiedad.
const NAMESPACES = {
  background: ['background-color'],
  foreground: ['text-color'],
  border: ['border-color', 'outline-color', 'ring-color'],
  chart: ['color'],
};

const colors = lightSemantic.filter((t) => t.path[0] === 'color');
const colorTheme = colors.flatMap((t) => {
  const [, group, ...rest] = t.path;
  if (!NAMESPACES[group]) throw new Error(`Grupo de color sin clase asignada: ${group}`);
  const name = (group === 'chart' ? [group, ...rest] : rest).join('-');
  return NAMESPACES[group].map((ns) => `  --${ns}-${name}: var(${cssName(t.path)});`);
});

const pick = (tokens, root) => tokens.filter((t) => t.path[0] === root);
const alias = (ns, tokens, nameOf = (t) => t.path.slice(1).join('-')) =>
  tokens.map((t) => `  --${ns}-${nameOf(t)}: var(${cssName(t.path)});`);

const system = from(light, ...SYSTEM);
// space y dimension comparten el namespace de Tailwind (p-, m-, gap-, w-, h-…): space/level-N → p-level-N, dimension/size-N → w-size-N.
// dimension/full (9999 px) no se expone: w-full ya existe y significa 100 %.
const spacingTheme = [
  ...alias('spacing', pick(system, 'space'), (t) => t.path[1]),
  ...alias('spacing', pick(system, 'dimension').filter((t) => t.path[1] !== 'full'), (t) => t.path[1]),
];
const radiusTheme = alias('radius', system.filter((t) => t.path[0] === 'border' && t.path[1] === 'radius'), (t) => t.path[2]);
const shadowTheme = alias('shadow', [...pick(system, 'elevation'), ...pick(system, 'focus')], (t) => t.path.join('-'));
const easeTheme = alias('ease', system.filter((t) => t.path[0] === 'motion' && t.path[1] === 'easing'), (t) => t.path[2]);
const weightTheme = alias('font-weight', desktopTokens.filter((t) => t.path[1] === 'weight'), (t) => t.path[2]);
// Los breakpoints van en media queries, donde var() no funciona: se usa el valor de Desktop.
const breakpointTheme = desktopTokens.filter((t) => t.path[0].startsWith('screen-')).map((t) => `  --breakpoint-${t.path[0]}: ${t.original.$value};`);

// Text styles: text-heading-h1, text-body-sm-bold… Las variantes Underline no se exponen: son el mismo estilo + la clase underline.
const textTheme = pick(system, 'text')
  .filter((t) => !t.original.$extensions?.[EXT]?.textDecoration)
  .flatMap((t) => {
    const n = `--text-${t.path.slice(1).join('-')}`;
    const { fontWeight, fontSize, lineHeight, letterSpacing } = t.original.$value;
    return [
      `  ${n}: ${val(fontSize)};`,
      `  ${n}--line-height: ${val(lineHeight)};`,
      `  ${n}--letter-spacing: ${letterSpacing};`,
      `  ${n}--font-weight: ${val(fontWeight)};`,
    ];
  });

const css = [
  '/* Generado por tokens/build.mjs. No editar a mano. */',
  '',
  '/* Primitivos: solo para alias, no usar directamente. */',
  ':root {',
  ...declare(from(light, ...PRIMITIVES)),
  '}',
  '',
  '/* Espaciado, medidas, bordes, motion, sombras y text styles. */',
  ':root {',
  ...declare(system),
  '}',
  '',
  ':root,',
  '[data-theme="light"] {',
  ...declare(lightSemantic),
  '}',
  '',
  '[data-theme="dark"] {',
  ...declare(darkSemantic),
  '}',
  '',
  '/* Colección breakpoints: Desktop por defecto; Mobile con data-viewport="mobile". */',
  ':root,',
  '[data-viewport="desktop"] {',
  ...declare(desktopTokens),
  '}',
  '',
  '[data-viewport="mobile"] {',
  ...declare(mobileTokens),
  '}',
  '',
  '/* Utilidades de Tailwind: solo tokens del sistema; se desactivan las escalas por defecto. */',
  '@theme inline {',
  '  --color-*: initial;',
  '  --spacing: initial;',
  '  --radius-*: initial;',
  '  --shadow-*: initial;',
  '  --ease-*: initial;',
  '  --font-*: initial;',
  '  --text-*: initial;',
  '  --breakpoint-*: initial;',
  ...colorTheme,
  ...spacingTheme,
  ...radiusTheme,
  ...shadowTheme,
  ...easeTheme,
  '  --font-sans: var(--hs-typography-family);',
  ...weightTheme,
  ...textTheme,
  ...breakpointTheme,
  '}',
  '',
].join('\n');

await mkdir('build/tokens', { recursive: true });
await writeFile('build/tokens/theme.css', css);
console.log(
  `build/tokens/theme.css: ${colors.length} colores semánticos, ${system.length} tokens del sistema, ${desktopTokens.length} de breakpoints`,
);
