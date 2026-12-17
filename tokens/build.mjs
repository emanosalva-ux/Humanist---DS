// Genera, a partir de tokens/**/*.json:
//   build/tokens/theme.css        tema de Tailwind 4
//   build/tokens/paper-tokens.json tokens para importar en Paper
//   tokens/MAPEO-TAILWIND.md      tabla de equivalencias
//
// Reglas (ver tokens/README.md):
// - Primitivos (color/primitives, size/scale, breakpoints/{mobile,desktop}, effects/shadow):
//   variables --hs-*. Sin clase y fuera de Paper.
// - Semánticos: el nombre en Paper es el de la clase de Tailwind (--bg-page -> bg-page).
//   Esa variable vive en :root y el grupo estricto de Tailwind apunta a ella, así cada token
//   solo genera clases en las propiedades que le corresponden (bg-page existe, text-page no).
// - Base desktop-first (diseño a 1440 px) y Light. Dark con data-theme="dark"; Mobile por debajo de screen-tablet.
import { mkdirSync, readFileSync, writeFileSync } from 'node:fs';

const TOKENS = new URL('./', import.meta.url);
const BUILD = new URL('../build/tokens/', import.meta.url);
const read = (file) => JSON.parse(readFileSync(new URL(file, TOKENS), 'utf8'));

// ---------- utilidades ----------
function leaves(node, path = [], out = []) {
  if (node && typeof node === 'object' && '$value' in node) {
    out.push({ path, token: node });
    return out;
  }
  for (const [key, child] of Object.entries(node ?? {})) {
    if (!key.startsWith('$')) leaves(child, [...path, key], out);
  }
  return out;
}
const flat = (...files) =>
  Object.fromEntries(files.flatMap((f) => leaves(read(f))).map(({ path, token }) => [path.join('.'), token]));

const REF = /^\{([^}]+)\}$/;
const isRef = (v) => typeof v === 'string' && REF.test(v);
const refPath = (v) => v.match(REF)[1].split('.');

const SHARED = [
  'color/primitives.json', 'size/scale.json', 'size/spacing.json', 'size/dimension.json',
  'shape/border.json', 'effects/shadow.json', 'effects/elevation.json', 'motion/motion.json',
  'typography/styles.json', 'breakpoints/screens.json',
];
const CTX = {
  base: flat(...SHARED, 'color/semantic.light.json', 'breakpoints/desktop.json'),
  dark: flat(...SHARED, 'color/semantic.dark.json', 'breakpoints/desktop.json'),
  mobile: flat(...SHARED, 'color/semantic.light.json', 'breakpoints/mobile.json'),
};
function resolve(v, ctx = 'base') {
  while (isRef(v)) v = CTX[ctx][refPath(v).join('.')].$value;
  return v;
}
const bezier = (v) => `cubic-bezier(${v.join(', ')})`;

// Variable CSS de una referencia: primitivos -> --hs-*, semánticos -> su nombre de Paper.
const TYPO = {
  family: 'font-family', weight: 'font-weight', size: 'font-size',
  'line-height': 'line-height', 'paragraph-spacing': 'paragraph-spacing',
};
function refVar(p) {
  if (p[0] === 'color' || p[0] === 'opacity' || p[0] === 'scale') return `--hs-${p.join('-')}`;
  if (p[0] === 'typography') return `--hs-${TYPO[p[1]]}${p[2] ? `-${p[2]}` : ''}`;
  if (p[0] === 'effects') return `--hs-shadow-${p[2]}-${p[3]}`;
  return `--${p.join('-')}`;
}
const css = (v) => (isRef(v) ? `var(${refVar(refPath(v))})` : v);

// Valor legible para la tabla: `neutral/50` (#f9f9fa).
function label(v, ctx = 'base') {
  if (!isRef(v)) return Array.isArray(v) ? bezier(v) : String(v);
  const p = refPath(v);
  const name = p[0] === 'color' ? `${p[1]}/${p[2]}` : p.join('/');
  const r = resolve(v, ctx);
  return `\`${name}\` (${p[0] === 'opacity' ? `${r}%` : r})`;
}

// ---------- acumuladores ----------
const prim = [];
const root = [];
const darkCss = [];
const mobileCss = [];
const theme = [];
const paper = [];
const rows = new Map();
function row(section, r) {
  if (!rows.has(section)) rows.set(section, []);
  rows.get(section).push(r);
}
// Descripción para Paper: sin Markdown.
const plain = (s) => s.replace(/`/g, '');
const code = (list) => list.map((x) => `\`${x}\``).join(', ');

// ---------- primitivos ----------
for (const { path, token } of leaves(read('color/primitives.json'))) {
  const name = `--hs-${path.join('-')}`;
  const value = path[0] === 'opacity' ? `${token.$value}%` : token.$value;
  prim.push(`  ${name}: ${value};`);
  row(path[0] === 'color' ? 'Primitivos · color' : 'Primitivos · opacidad',
    { token: path.join('/'), layer: 'Primitivo', tw: name, value });
}
for (const { path, token } of leaves(read('size/scale.json'))) {
  const name = `--hs-${path.join('-')}`;
  prim.push(`  ${name}: ${token.$value};`);
  row('Primitivos · escala', { token: path.join('/'), layer: 'Primitivo', tw: name, value: token.$value });
}
// Base Desktop (desktop-first); Mobile cambia por debajo de screen-tablet.
const mobileTypo = flat('breakpoints/mobile.json');
for (const { path, token } of leaves(read('breakpoints/desktop.json'))) {
  const name = refVar(path);
  const key = path.join('.');
  const desktop = resolve(token.$value, 'base');
  const mobile = resolve(mobileTypo[key].$value, 'mobile');
  prim.push(`  ${name}: ${css(token.$value)};`);
  if (mobile !== desktop) mobileCss.push(`    ${name}: ${css(mobileTypo[key].$value)};`);
  row('Primitivos · tipografía', {
    token: path.join('/'), layer: 'Primitivo', tw: name, value: label(token.$value),
    other: mobile !== desktop ? `Mobile: ${label(mobileTypo[key].$value, 'mobile')}` : '',
  });
}
for (const { path, token } of leaves(read('effects/shadow.json'))) {
  const name = refVar(path);
  prim.push(`  ${name}: ${token.$value};`);
  row('Primitivos · piezas de sombra', { token: path.join('/'), layer: 'Primitivo', tw: name, value: token.$value });
}

// ---------- semánticos: colores (con modo Dark) ----------
const light = read('color/semantic.light.json');
const darkFlat = flat('color/semantic.dark.json');
const COLOR = {
  bg: { groups: ['--background-color'], utils: ['bg'], section: 'Semánticos · fondo (bg)' },
  text: { groups: ['--text-color'], utils: ['text'], section: 'Semánticos · texto e iconos (text)' },
  border: { groups: ['--border-color'], utils: ['border'], section: 'Semánticos · borde (border)' },
  chart: { groups: ['--background-color', '--fill', '--stroke'], utils: ['bg', 'fill', 'stroke'], section: 'Semánticos · gráficos (chart)' },
};
function runtime(name, path, token) {
  const darkToken = darkFlat[path.join('.')];
  root.push(`  ${name}: ${css(token.$value)};`);
  const changes = darkToken && darkToken.$value !== token.$value;
  if (changes) darkCss.push(`  ${name}: ${css(darkToken.$value)};`);
  return changes ? `Dark: ${label(darkToken.$value, 'dark')}` : '';
}
for (const { path, token } of leaves(light)) {
  const [group, ...rest] = path;
  const name = `--${path.join('-')}`;
  if (COLOR[group]) {
    const { groups, utils, section } = COLOR[group];
    const cls = group === 'chart' ? path.join('-') : rest.join('-');
    const vars = groups.map((g) => `${g}-${cls}`);
    vars.forEach((v) => theme.push(`  ${v}: var(${name});`));
    const other = runtime(name, path, token);
    paper.push({ name, type: 'color', value: resolve(token.$value), description: plain(other) });
    row(section, {
      token: path.join('/'), layer: 'Semántico', paper: `\`${name}\` (color)`,
      tw: code(vars), cls: code(utils.map((u) => `${u}-${cls}`)), value: label(token.$value), other,
    });
  } else if (group === 'shadow') {
    const type = path[1] === 'subtle' || path[1] === 'default' || path[1] === 'strong' ? 'opacity' : 'color';
    const other = runtime(name, path, token);
    const value = type === 'opacity' ? `${resolve(token.$value)}%` : resolve(token.$value);
    paper.push({ name, type, value, description: plain(other) });
    row('Semánticos · color y opacidad de sombra', {
      token: path.join('/'), layer: 'Semántico', paper: `\`${name}\` (${type === 'opacity' ? 'opacidad' : 'color'})`,
      tw: '—', cls: `— (forma \`shadow-${path[1] === 'focus' ? 'focus-ring' : 'elevation-*'}\`)`, value: label(token.$value), other,
    });
  } else if (group === 'opacity') {
    // Mismo nombre en Paper y en Tailwind: va directo al tema.
    theme.push(`  ${name}: ${css(token.$value)};`);
    const darkToken = darkFlat[path.join('.')];
    if (darkToken.$value !== token.$value) darkCss.push(`  ${name}: ${css(darkToken.$value)};`);
    paper.push({ name, type: 'opacity', value: `${resolve(token.$value)}%`, description: '' });
    row('Semánticos · opacidad', {
      token: path.join('/'), layer: 'Semántico', paper: `\`${name}\` (opacidad)`,
      tw: code([name]), cls: code([`opacity-${rest.join('-')}`]), value: label(token.$value),
    });
  } else {
    throw new Error(`Grupo de color sin regla: ${path.join('.')}`);
  }
}

// ---------- semánticos: espaciado y dimensión ----------
const SCALES = [
  ['size/spacing.json', 'Semánticos · espaciado', ['--padding', '--gap', '--space', '--margin'], ['p', 'gap', 'space-y', 'm']],
  ['size/dimension.json', 'Semánticos · dimensión',
    ['--width', '--min-width', '--max-width', '--height', '--min-height', '--max-height', '--size'],
    ['w', 'min-w', 'max-w', 'h', 'min-h', 'max-h', 'size']],
];
for (const [file, section, groups, utils] of SCALES) {
  for (const { path, token } of leaves(read(file))) {
    const key = path.join('-');
    const name = `--${key}`;
    root.push(`  ${name}: ${css(token.$value)};`);
    groups.forEach((g) => theme.push(`  ${g}-${key}: var(${name});`));
    paper.push({ name, type: 'spacing', value: resolve(token.$value), description: '' });
    row(section, {
      token: path.join('/'), layer: 'Semántico', paper: `\`${name}\` (spacing)`,
      tw: code(groups.map((g) => `${g}-${key}`)), cls: code(utils.map((u) => `${u}-${key}`)), value: label(token.$value),
    });
  }
}

// ---------- semánticos: forma ----------
for (const { path, token } of leaves(read('shape/border.json'))) {
  const key = path.slice(1).join('-');
  const r = { token: path.join('/'), layer: 'Semántico', value: label(token.$value) };
  if (path[0] === 'rounded') {
    const name = `--rounded-${key}`;
    root.push(`  ${name}: ${css(token.$value)};`);
    theme.push(`  --radius-${key}: var(${name});`);
    paper.push({ name, type: 'radius', value: resolve(token.$value), description: '' });
    row('Semánticos · forma', { ...r, paper: `\`${name}\` (radius)`, tw: code([`--radius-${key}`]), cls: code([`rounded-${key}`]) });
  } else if (path[0] === 'border-width') {
    theme.push(`  --border-width-${key}: ${css(token.$value)};`);
    row('Semánticos · forma', { ...r, paper: '— (solo código)', tw: code([`--border-width-${key}`]), cls: code([`border-${key}`]) });
  } else {
    theme.push(`  --stroke-width-${key}: ${css(token.$value)};`);
    row('Semánticos · forma', { ...r, paper: '— (solo código)', tw: code([`--stroke-width-${key}`]), cls: code([`stroke-${key}`]) });
  }
}

// ---------- semánticos: elevación y movimiento (solo código) ----------
function shadowColor(ref) {
  const level = refPath(ref)[1];
  return level === 'focus'
    ? 'var(--shadow-focus)'
    : `color-mix(in srgb, var(--shadow-color) var(--shadow-${level}), transparent)`;
}
for (const { path, token } of leaves(read('effects/elevation.json'))) {
  const name = `--${path.join('-')}`;
  const layers = token.$value.map((l) =>
    [css(l.offsetX), css(l.offsetY), css(l.blur), css(l.spread), shadowColor(l.color)].join(' '));
  theme.push(`  ${name}: ${layers.join(', ')};`);
  row('Semánticos · elevación', {
    token: path.join('/'), layer: 'Semántico', paper: '— (solo código; en Paper se arma con `--shadow-*`)',
    tw: code([name]), cls: code([name.slice(2)]), value: `${layers.length} capa(s)`,
  });
}
for (const { path, token } of leaves(read('motion/motion.json'))) {
  const key = path.slice(1).join('-');
  const [name, cls] = path[0] === 'duration'
    ? [`--transition-duration-${key}`, `duration-${key}`]
    : [`--ease-${key}`, `ease-${key}`];
  const value = Array.isArray(token.$value) ? bezier(token.$value) : token.$value;
  theme.push(`  ${name}: ${value};`);
  row('Semánticos · movimiento', {
    token: path.join('/'), layer: 'Semántico', paper: '— (solo código)', tw: code([name]), cls: code([cls]), value,
  });
}

// ---------- semánticos: tipografía ----------
const styles = read('typography/styles.json');
theme.push(`  --font-sans: ${css(styles.font.sans.$value)};`);
paper.push({ name: '--font-sans', type: 'fontFamily', value: `"${resolve(styles.font.sans.$value)}"`, description: '' });
row('Semánticos · tipografía', {
  token: 'font/sans', layer: 'Semántico', paper: '`--font-sans` (font)', tw: code(['--font-sans']),
  cls: code(['font-sans']), value: label(styles.font.sans.$value),
});
for (const [key, token] of Object.entries(styles.text)) {
  const v = token.$value;
  const ext = token.$extensions?.['co.humanist'] ?? {};
  if (ext.textDecoration) {
    const base = key.replace(/-underline$/, '');
    row('Semánticos · tipografía', {
      token: `text/${key}`, layer: 'Semántico', paper: `los de \`${base}\``, tw: '—',
      cls: `\`text-${base} ${ext.textDecoration}\``, value: '',
    });
    continue;
  }
  const parts = [
    [`--text-${key}`, v.fontSize, 'fontSize', 'size'],
    [`--leading-${key}`, v.lineHeight, 'lineHeight', 'line height'],
    [`--tracking-${key}`, v.letterSpacing, 'letterSpacing', 'tracking'],
    [`--font-${key}`, v.fontWeight, 'fontWeight', 'weight'],
  ];
  // --text-<estilo> vive en el tema (genera la clase); las otras tres solo en :root.
  for (const [name, value, type] of parts) {
    if (type === 'fontSize') theme.push(`  ${name}: ${css(value)};`);
    else root.push(`  ${name}: ${css(value)};`);
    const mobile = resolve(value, 'mobile');
    const base = resolve(value);
    paper.push({ name, type, value: String(base), description: base !== mobile ? `Mobile: ${mobile}` : '' });
  }
  theme.push(
    `  --text-${key}--line-height: var(--leading-${key});`,
    `  --text-${key}--letter-spacing: var(--tracking-${key});`,
    `  --text-${key}--font-weight: var(--font-${key});`,
  );
  row('Semánticos · tipografía', {
    token: `text/${key}`, layer: 'Semántico',
    paper: parts.map(([n, , , t]) => `\`${n}\` (${t})`).join(', '),
    tw: `\`--text-${key}\` (+ line-height, letter-spacing, font-weight)`, cls: code([`text-${key}`]),
    value: `${label(v.fontSize)} / ${label(v.lineHeight)} · ${label(v.fontWeight)} · ${v.letterSpacing}`,
  });
}

// ---------- semánticos: pantallas ----------
const screens = read('breakpoints/screens.json');
for (const [key, token] of Object.entries(screens)) {
  // Mobile es el extremo inferior: existe para Paper, pero no genera variante (se usa max-screen-tablet:).
  const base = key === 'screen-mobile';
  root.push(`  --${key}: ${token.$value};`);
  if (!base) theme.push(`  --breakpoint-${key}: ${token.$value};`);
  paper.push({ name: `--${key}`, type: 'breakpoint', value: token.$value, description: '' });
  row('Semánticos · pantallas', {
    token: key, layer: 'Semántico', paper: `\`--${key}\` (breakpoint)`,
    tw: base ? '— (es la base)' : code([`--breakpoint-${key}`]),
    cls: base ? '— (sin prefijo)' : code([`${key}:`]), value: token.$value,
  });
}
const mobileBelow = screens['screen-tablet'].$value;

// ---------- theme.css ----------
const out = [
  '/* Generado por tokens/build.mjs: no editar a mano. Ver tokens/README.md. */',
  '/* Uso: @import "tailwindcss"; @import "<ruta>/theme.css"; */',
  '',
  '@custom-variant dark (&:where([data-theme=dark], [data-theme=dark] *));',
  '',
  '/* 1. Primitivos: valores crudos. No generan clases ni van a Paper. Base: Desktop. */',
  ':root {', ...prim, '}',
  '',
  '/* 2. Semánticos: los nombres de Paper. Apuntan a primitivos. Base: Light. */',
  ':root {', ...root, '}',
  '',
  '/* 3. Modo Dark: cambia los semánticos de color. */',
  '[data-theme="dark"] {', ...darkCss, '}',
  '',
  `/* 4. Mobile (por debajo de ${mobileBelow}): cambia los primitivos de tipografía. */`,
  `@media (width < ${mobileBelow}) {`, '  :root {', ...mobileCss, '  }', '}',
  '',
  '/* 5. Tailwind: grupos estrictos que apuntan a los semánticos. Solo existen las clases definidas aquí. */',
  '@theme static inline {', '  --*: initial;', ...theme, '}',
  '',
];
mkdirSync(BUILD, { recursive: true });
writeFileSync(new URL('theme.css', BUILD), out.join('\n'));
writeFileSync(new URL('paper-tokens.json', BUILD), `${JSON.stringify(paper, null, 2)}\n`);

// ---------- MAPEO-TAILWIND.md ----------
const counts = {};
for (const list of rows.values()) for (const r of list) counts[r.layer] = (counts[r.layer] ?? 0) + 1;
const md = [
  '# Mapeo de tokens a Tailwind 4 y Paper',
  '',
  '> Generado por `tokens/build.mjs` (`npm run tokens`): no editar a mano.',
  '',
  '**Regla:** el nombre del token en Paper es el de la clase de Tailwind (`--bg-page` → `bg-page`). '
    + 'La variable de Paper vive en `:root` y el grupo estricto de Tailwind apunta a ella, así cada token '
    + 'solo genera clases en las propiedades que le corresponden (`bg-page` existe, `text-page` no).',
  '',
  `**Total:** ${Object.values(counts).reduce((a, b) => a + b, 0)} tokens · `
    + Object.entries(counts).map(([k, v]) => `${k}: ${v}`).join(' · '),
  '',
  '- **Primitivo:** variable `--hs-*`. Sin clase y fuera de Paper.',
  '- **Semántico:** nombre en Paper (con su tipo), variable del tema de Tailwind y clases que genera.',
  `- **Valor:** Light y Desktop (base, diseño a 1440 px). **Otro modo:** Dark (\`data-theme="dark"\`) o Mobile (por debajo de ${mobileBelow}).`,
  '',
];
for (const [section, list] of rows) {
  const prim = list[0].layer === 'Primitivo';
  md.push(`## ${section} (${list.length})`, '');
  if (prim) {
    md.push('| Token | Variable | Valor | Otro modo |', '|---|---|---|---|');
    for (const r of list) md.push(`| \`${r.token}\` | \`${r.tw}\` | ${r.value} | ${r.other ?? ''} |`);
  } else {
    md.push('| Token | En Paper | Variable Tailwind | Clases | Valor | Otro modo |', '|---|---|---|---|---|---|');
    for (const r of list) md.push(`| \`${r.token}\` | ${r.paper} | ${r.tw} | ${r.cls} | ${r.value} | ${r.other ?? ''} |`);
  }
  md.push('');
}
writeFileSync(new URL('MAPEO-TAILWIND.md', TOKENS), md.join('\n'));

console.log(`theme.css, paper-tokens.json (${paper.length}) y MAPEO-TAILWIND.md generados.`, counts);
