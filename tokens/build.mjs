// Genera build/tokens/theme.css (Tailwind 4) a partir de tokens/color/*.json.
import { mkdir, writeFile } from 'node:fs/promises';
import StyleDictionary from 'style-dictionary';

const EXT = 'co.humanist.figma';
const cssName = (path) => `--hs-${path.join('-')}`;
const refToVar = (ref) => `var(${cssName(ref.slice(1, -1).split('.'))})`;

async function load(mode) {
  const sd = new StyleDictionary({
    usesDtcg: true,
    source: ['tokens/color/primitives.json', `tokens/color/semantic.${mode}.json`],
    platforms: { css: {} },
    log: { verbosity: 'silent', errors: { brokenReferences: 'throw' } },
  });
  const { allTokens } = await sd.getPlatformTokens('css');
  return allTokens;
}

function cssValue(token) {
  const { $value: original, $extensions } = token.original;
  const alpha = $extensions?.[EXT];
  // Color con opacidad: se conservan las dos referencias.
  if (alpha) return `color-mix(in srgb, ${refToVar(alpha.color)} ${refToVar(alpha.opacity)}, transparent)`;
  if (typeof original === 'string' && original.startsWith('{')) return refToVar(original);
  return token.path[0] === 'opacity' ? `${original}%` : original;
}

const isPrimitive = (t) => t.filePath.endsWith('primitives.json');
const declare = (tokens) => tokens.map((t) => `  ${cssName(t.path)}: ${cssValue(t)};`);

const light = await load('light');
const dark = await load('dark');
const lightSemantic = light.filter((t) => !isPrimitive(t));
const darkSemantic = dark.filter((t) => !isPrimitive(t));

const missing = lightSemantic.filter((t) => !darkSemantic.some((d) => d.path.join() === t.path.join()));
if (missing.length || lightSemantic.length !== darkSemantic.length) {
  throw new Error('Light y Dark no definen los mismos tokens');
}

// Cada grupo de Figma genera solo su tipo de clase, para no repetir el grupo en el nombre
// (bg-page en vez de bg-background-page). chart sirve para cualquier propiedad.
const NAMESPACES = {
  background: ['background-color'],
  'text-icon': ['text-color'],
  border: ['border-color', 'outline-color', 'ring-color'],
  chart: ['color'],
};

const colors = lightSemantic.filter((t) => t.path[0] === 'color');
const theme = colors.flatMap((t) => {
  const [, group, ...rest] = t.path;
  if (!NAMESPACES[group]) throw new Error(`Grupo de color sin clase asignada: ${group}`);
  const name = (group === 'chart' ? [group, ...rest] : rest).join('-');
  return NAMESPACES[group].map((ns) => `  --${ns}-${name}: var(${cssName(t.path)});`);
});

const css = [
  '/* Generado por tokens/build.mjs. No editar a mano. */',
  '',
  '/* Primitivos: solo para alias, no usar directamente. */',
  ':root {',
  ...declare(light.filter(isPrimitive)),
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
  '/* Utilidades de Tailwind: solo colores semánticos. */',
  '@theme inline {',
  '  --color-*: initial;',
  ...theme,
  '}',
  '',
].join('\n');

await mkdir('build/tokens', { recursive: true });
await writeFile('build/tokens/theme.css', css);
console.log(`build/tokens/theme.css: ${colors.length} colores semánticos`);
