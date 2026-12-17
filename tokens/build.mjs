// Genera, a partir de tokens/**/*.json:
//   build/tokens/theme.css        tema de Tailwind 4
//   build/tokens/paper-tokens.json tokens para importar en Paper
//   build/tokens/classes.json     clases que genera el tema (para tokens:check y el lint de la app)
//   tokens/MAPEO-TAILWIND.md      tabla de equivalencias
//   tokens/CONTRASTE.md           contraste de los pares texto/fondo en Light y Dark
//
// Reglas (ver tokens/README.md):
// - Primitivos (color/primitives, size/scale, breakpoints/{mobile,desktop}, effects/shadow):
//   variables --hs-*. Sin clase y fuera de Paper.
// - Semánticos: el nombre en Paper es el de la clase de Tailwind (--bg-page -> bg-page).
//   Esa variable vive en :root y el grupo estricto de Tailwind apunta a ella, así cada token
//   solo genera clases en las propiedades que le corresponden (bg-page existe, text-page no).
// - Base desktop-first (diseño a 1440 px) y Light. Dark sigue al sistema (prefers-color-scheme) salvo que
//   data-theme="light" o "dark" lo fuerce. Mobile por debajo de screen-tablet.
// - Una referencia que no existe detiene el build.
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
function lookup(p, ctx = 'base') {
  const t = CTX[ctx][p.join('.')];
  if (!t) throw new Error(`Referencia rota: {${p.join('.')}} (contexto ${ctx})`);
  return t;
}
function resolve(v, ctx = 'base') {
  while (isRef(v)) v = lookup(refPath(v), ctx).$value;
  return v;
}
// Comprueba todas las referencias de todos los tokens, también dentro de valores compuestos.
for (const [ctx, tokens] of Object.entries(CTX)) {
  for (const [key, token] of Object.entries(tokens)) {
    for (const m of JSON.stringify(token).matchAll(/\{([^}"]+)\}/g)) {
      if (!tokens[m[1]]) throw new Error(`Referencia rota: {${m[1]}} en ${key} (contexto ${ctx})`);
    }
  }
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
const css = (v) => (isRef(v) ? (lookup(refPath(v)), `var(${refVar(refPath(v))})`) : v);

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
const classes = new Set();
const addClasses = (list) => list.forEach((c) => classes.add(c));
const hex = { base: {}, dark: {} }; // clase -> color resuelto, para el contraste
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
    addClasses(utils.map((u) => `${u}-${cls}`));
    for (const ctx of ['base', 'dark']) {
      hex[ctx][`${group}-${cls}`] = resolve((ctx === 'dark' ? darkFlat[path.join('.')] ?? token : token).$value, ctx);
    }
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
    // Mismo nombre en Paper y en Tailwind: :root lleva el de Paper y el tema apunta al primitivo
    // (var(--opacity-disabled) dentro del tema sería una referencia a sí misma).
    const other = runtime(name, path, token);
    theme.push(`  ${name}: ${other ? `var(${name})` : css(token.$value)};`);
    addClasses([`opacity-${rest.join('-')}`]);
    paper.push({ name, type: 'opacity', value: `${resolve(token.$value)}%`, description: '' });
    row('Semánticos · opacidad', {
      token: path.join('/'), layer: 'Semántico', paper: `\`${name}\` (opacidad)`,
      tw: code([name]), cls: code([`opacity-${rest.join('-')}`]), value: label(token.$value),
    });
  } else {
    throw new Error(`Grupo de color sin regla: ${path.join('.')}`);
  }
}

// Color final de cada nivel de sombra (color + opacidad), precalculado por modo: hex de 8 cifras,
// sin color-mix (sin él, los navegadores antiguos pintaban la sombra opaca).
const hex8 = (color, pct) => color.slice(0, 7) + Math.round((pct / 100) * 255).toString(16).padStart(2, '0');
for (const level of ['subtle', 'default', 'strong']) {
  const name = `--shadow-color-${level}`;
  const [l, d] = ['base', 'dark'].map((ctx) => hex8(resolve('{shadow.color}', ctx), resolve(`{shadow.${level}}`, ctx)));
  root.push(`  ${name}: ${l};`);
  if (d !== l) darkCss.push(`  ${name}: ${d};`);
  row('Semánticos · color y opacidad de sombra', {
    token: `(calculado) shadow.color × shadow.${level}`, layer: 'Semántico', paper: '— (solo código)',
    tw: code([name]), cls: '— (dentro de `shadow-elevation-*`)', value: l, other: d !== l ? `Dark: ${d}` : '',
  });
}

// ---------- semánticos: espaciado y dimensión ----------
// El nombre es el valor, como en Tailwind: N = px / 4 (4 = 16px), px = 1px, 0_5 = 2px (clase w-0.5).
const SCALES = [
  ['size/spacing.json', 'Semánticos · espaciado', 'spacing',
    ['--padding', '--gap', '--space', '--margin'], ['p', 'gap', 'space-y', 'm']],
  ['size/dimension.json', 'Semánticos · dimensión', 'size',
    ['--width', '--min-width', '--max-width', '--height', '--min-height', '--max-height', '--size'],
    ['w', 'min-w', 'max-w', 'h', 'min-h', 'max-h', 'size']],
];
for (const [file, section, prefix, groups, utils] of SCALES) {
  for (const { path, token } of leaves(read(file))) {
    const key = path.join('-');
    const cls = key.replace('_', '.');
    const name = `--${prefix}-${key}`;
    root.push(`  ${name}: ${css(token.$value)};`);
    // --size-N es a la vez el nombre de Paper y el grupo de Tailwind: ahí el tema apunta al primitivo.
    groups.forEach((g) => theme.push(`  ${g}-${key}: ${`${g}-${key}` === name ? css(token.$value) : `var(${name})`};`));
    addClasses(utils.map((u) => `${u}-${cls}`));
    paper.push({ name, type: 'spacing', value: resolve(token.$value), description: '' });
    row(section, {
      token: `${prefix}/${key}`, layer: 'Semántico', paper: `\`${name}\` (spacing)`,
      tw: code(groups.map((g) => `${g}-${key}`)), cls: code(utils.map((u) => `${u}-${cls}`)), value: label(token.$value),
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
    addClasses([`rounded-${key}`]);
    paper.push({ name, type: 'radius', value: resolve(token.$value), description: '' });
    row('Semánticos · forma', { ...r, paper: `\`${name}\` (radius)`, tw: code([`--radius-${key}`]), cls: code([`rounded-${key}`]) });
  } else if (path[0] === 'border-width') {
    theme.push(`  --border-width-${key}: ${css(token.$value)};`);
    addClasses([`border-${key}`]);
    row('Semánticos · forma', { ...r, paper: '— (solo código)', tw: code([`--border-width-${key}`]), cls: code([`border-${key}`]) });
  } else {
    theme.push(`  --stroke-width-${key}: ${css(token.$value)};`);
    addClasses([`stroke-${key}`]);
    row('Semánticos · forma', { ...r, paper: '— (solo código)', tw: code([`--stroke-width-${key}`]), cls: code([`stroke-${key}`]) });
  }
}

// ---------- semánticos: elevación y movimiento (solo código) ----------
function shadowColor(ref) {
  const level = refPath(ref)[1];
  return level === 'focus' ? 'var(--shadow-focus)' : `var(--shadow-color-${level})`;
}
for (const { path, token } of leaves(read('effects/elevation.json'))) {
  const name = `--${path.join('-')}`;
  const layers = token.$value.map((l) =>
    [css(l.offsetX), css(l.offsetY), css(l.blur), css(l.spread), shadowColor(l.color)].join(' '));
  theme.push(`  ${name}: ${layers.join(', ')};`);
  addClasses([name.slice(2)]);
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
  addClasses([cls]);
  row('Semánticos · movimiento', {
    token: path.join('/'), layer: 'Semántico', paper: '— (solo código)', tw: code([name]), cls: code([cls]), value,
  });
}

// La clase transition sin duration-* ni ease-* usa estos (sin ellos duraba 0s).
const TRANSITION_DEFAULT = { duration: 'duration.level-3', ease: 'ease.enter' };
const defDuration = resolve(`{${TRANSITION_DEFAULT.duration}}`);
const defEase = bezier(resolve(`{${TRANSITION_DEFAULT.ease}}`));
theme.push(`  --default-transition-duration: ${defDuration};`, `  --default-transition-timing-function: ${defEase};`);
row('Semánticos · movimiento', {
  token: '(por defecto de transition)', layer: 'Semántico', paper: '— (solo código)',
  tw: code(['--default-transition-duration', '--default-transition-timing-function']), cls: code(['transition']),
  value: `\`${TRANSITION_DEFAULT.duration}\` (${defDuration}) · \`${TRANSITION_DEFAULT.ease}\``,
});

// ---------- semánticos: tipografía ----------
const styles = read('typography/styles.json');
// Con respaldo, y como fuente por defecto de la página (preflight usa --default-font-family).
const sans = `${css(styles.font.sans.$value)}, ui-sans-serif, system-ui, sans-serif`;
root.push(`  --font-sans: ${sans};`);
theme.push(`  --font-sans: ${sans};`, '  --default-font-family: var(--font-sans);');
addClasses(['font-sans']);
paper.push({ name: '--font-sans', type: 'fontFamily', value: `"${resolve(styles.font.sans.$value)}"`, description: '' });
row('Semánticos · tipografía', {
  token: 'font/sans', layer: 'Semántico', paper: '`--font-sans` (font)', tw: code(['--font-sans', '--default-font-family']),
  cls: `${code(['font-sans'])} y el texto sin clase`, value: `${label(styles.font.sans.$value)} + ui-sans-serif, system-ui, sans-serif`,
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
  // Las cuatro viven en :root (nombres de Paper). --text-<estilo> además genera la clase: en el tema
  // apunta al primitivo, porque var(--text-<estilo>) sería una referencia a sí misma.
  for (const [name, value, type] of parts) {
    root.push(`  ${name}: ${css(value)};`);
    if (type === 'fontSize') theme.push(`  ${name}: ${css(value)};`);
    const mobile = resolve(value, 'mobile');
    const base = resolve(value);
    paper.push({ name, type, value: String(base), description: base !== mobile ? `Mobile: ${mobile}` : '' });
  }
  theme.push(
    `  --text-${key}--line-height: var(--leading-${key});`,
    `  --text-${key}--letter-spacing: var(--tracking-${key});`,
    `  --text-${key}--font-weight: var(--font-${key});`,
  );
  addClasses([`text-${key}`]);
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

// ---------- contraste (WCAG 2.2, texto normal 4.5:1) ----------
function luminance(h) {
  const [r, g, b] = [1, 3, 5].map((i) => parseInt(h.slice(i, i + 2), 16) / 255)
    .map((c) => (c <= 0.04045 ? c / 12.92 : ((c + 0.055) / 1.055) ** 2.4));
  return 0.2126 * r + 0.7152 * g + 0.0722 * b;
}
const ratio = (a, b) => {
  const [x, y] = [luminance(a), luminance(b)].sort((m, n) => n - m);
  return (x + 0.05) / (y + 0.05);
};
// Pares que el sistema combina: el texto general sobre las superficies, y cada "on-X" sobre su fondo.
const colorsOf = (prefix) => Object.keys(hex.base).filter((k) => k.startsWith(prefix));
const generalText = colorsOf('text-').filter((k) => !/-on-|on-color|disabled/.test(k));
const PAIRS = [
  ...generalText.flatMap((t) => ['bg-page', 'bg-surface-1', 'bg-surface-2'].map((b) => [t, b])),
  ...colorsOf('text-accent-').filter((k) => !k.includes('-on-')).map((t) => [t, `bg-${t.slice(5)}`]),
  ...colorsOf('text-accent-on-').map((t) => [t, `bg-accent-${t.slice(15)}-solid`]),
  ...colorsOf('text-feedback-').filter((k) => !k.includes('-on-')).map((t) => [t, `bg-${t.slice(5)}`]),
  ...colorsOf('text-feedback-on-').map((t) => [t, `bg-feedback-${t.slice(17)}-solid`]),
  ...['text-action-on-base', ...colorsOf('text-on-color-')].map((t) => [t, 'bg-action-base-solid']),
  ['text-action-destructive', 'bg-action-destructive'],
].filter(([t, b]) => hex.base[t] && hex.base[b]);
const contrast = [];
for (const [t, b] of PAIRS) {
  for (const [ctx, mode] of [['base', 'Light'], ['dark', 'Dark']]) {
    if (hex[ctx][b].length > 7) continue; // fondos con transparencia: dependen de lo que hay debajo
    contrast.push({ t, b, mode, fg: hex[ctx][t], bg: hex[ctx][b], r: ratio(hex[ctx][t], hex[ctx][b]) });
  }
}
const failing = contrast.filter((c) => c.r < 4.5).sort((a, b) => a.r - b.r);
const cmd = [
  '# Contraste de los pares texto/fondo',
  '',
  '> Generado por `tokens/build.mjs` (`npm run tokens`): no editar a mano.',
  '',
  `Pares revisados: ${contrast.length} (${PAIRS.length} en Light y Dark). Mínimo: 4.5:1 (WCAG 2.2, texto normal). `
    + 'Los textos grandes (24px, o 18,66px en negrita) y los iconos necesitan 3:1. Quedan fuera los colores `disabled` (exentos) '
    + 'y los fondos con transparencia.',
  '',
  `## Por debajo de 4.5:1 (${failing.length})`,
  '',
  '| Texto | Fondo | Modo | Colores | Contraste | ¿Llega a 3:1? |',
  '|---|---|---|---|---|---|',
  ...failing.map((c) => `| \`${c.t}\` | \`${c.b}\` | ${c.mode} | ${c.fg} / ${c.bg} | ${c.r.toFixed(2)} | ${c.r >= 3 ? 'Sí' : '**No**'} |`),
  '',
];
writeFileSync(new URL('CONTRASTE.md', TOKENS), cmd.join('\n'));

// ---------- theme.css ----------
// Lo que Dark cambia, con su valor Light, para una zona con data-theme="light" dentro de una Dark.
const lightBack = darkCss.map((l) => root.find((r) => r.startsWith(`${l.split(':')[0]}:`)));
const out = [
  '/* Generado por tokens/build.mjs: no editar a mano. Ver tokens/README.md. */',
  '/* Uso: @import "tailwindcss"; @import "<ruta>/theme.css"; */',
  '',
  '/* dark: con data-theme="dark", o con el sistema en oscuro si nada fuerza Light. */',
  '@custom-variant dark {',
  '  &:where([data-theme=dark], [data-theme=dark] *) { @slot; }',
  '  @media (prefers-color-scheme: dark) {',
  '    &:where(:root:not([data-theme=light]), :root:not([data-theme=light]) *):not(:where([data-theme=light], [data-theme=light] *)) { @slot; }',
  '  }',
  '}',
  '',
  '/* 1. Primitivos: valores crudos. No generan clases ni van a Paper. Base: Desktop. */',
  ':root {', ...prim, '}',
  '',
  '/* 2. Semánticos: los nombres de Paper. Apuntan a primitivos. Base: Light. */',
  ':root {', '  color-scheme: light;', ...root, '}',
  '',
  '/* 3. Modo Dark: cambia los semánticos de color. Sigue al sistema; data-theme="light" o "dark" lo fuerza. */',
  '@media (prefers-color-scheme: dark) {', '  :root:not([data-theme="light"]) {', '    color-scheme: dark;',
  ...darkCss.map((l) => `  ${l}`), '  }', '}',
  '[data-theme="dark"] {', '  color-scheme: dark;', ...darkCss, '}',
  '[data-theme="light"] {', '  color-scheme: light;', ...lightBack, '}',
  '',
  `/* 4. Mobile (por debajo de ${mobileBelow}): cambia los primitivos de tipografía. */`,
  `@media (width < ${mobileBelow}) {`, '  :root {', ...mobileCss, '  }', '}',
  '',
  '/* 5. Tailwind: grupos estrictos que apuntan a los semánticos. Solo existen las clases definidas aquí, */',
  '/*    y el CSS final solo incluye las que la app usa. */',
  '@theme inline {', '  --*: initial;', ...theme, '}',
  '',
];
mkdirSync(BUILD, { recursive: true });
writeFileSync(new URL('theme.css', BUILD), out.join('\n'));
writeFileSync(new URL('paper-tokens.json', BUILD), `${JSON.stringify(paper, null, 2)}\n`);
writeFileSync(new URL('classes.json', BUILD), `${JSON.stringify([...classes].sort(), null, 2)}\n`);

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
  `- **Valor:** Light y Desktop (base, diseño a 1440 px). **Otro modo:** Dark (sistema en oscuro o \`data-theme="dark"\`) o Mobile (por debajo de ${mobileBelow}).`,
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

console.log(`theme.css, paper-tokens.json (${paper.length}), classes.json (${classes.size}), MAPEO-TAILWIND.md y CONTRASTE.md generados.`, counts);
if (failing.length) console.warn(`Contraste: ${failing.length} pares por debajo de 4.5:1 (ver tokens/CONTRASTE.md).`);
