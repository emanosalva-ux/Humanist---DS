// Tabla de relaciones entre tokens: cada token con su cadena de referencias hasta el valor final
// (token → primitivo → valor), en los dos modos de su grupo. Lee los JSON de tokens/ tal cual,
// con los mismos archivos por modo que tokens/build.mjs.
import { useMemo, useState } from 'react';
import './TokenRelations.css';

const files = import.meta.glob('../../tokens/**/*.json', { eager: true, import: 'default' });
const file = (name) => files[`../../tokens/${name}`];

// Todos los tokens hoja de un archivo: [{ path, token }].
function leaves(node, path = [], out = []) {
  for (const [key, value] of Object.entries(node ?? {})) {
    if (key.startsWith('$')) continue;
    if (value && typeof value === 'object' && '$value' in value) out.push({ path: [...path, key], token: value });
    else if (value && typeof value === 'object') leaves(value, [...path, key], out);
  }
  return out;
}
const flat = (...names) =>
  Object.fromEntries(names.flatMap((n) => leaves(file(n))).map(({ path, token }) => [path.join('.'), token]));

const SHARED = [
  'color/primitives.json', 'size/scale.json', 'size/spacing.json', 'size/dimension.json',
  'shape/border.json', 'effects/shadow.json', 'effects/elevation.json', 'motion/motion.json',
  'typography/styles.json', 'breakpoints/screens.json',
];
const CTX = {
  light: flat(...SHARED, 'color/semantic.light.json', 'breakpoints/desktop.json'),
  dark: flat(...SHARED, 'color/semantic.dark.json', 'breakpoints/desktop.json'),
  mobile: flat(...SHARED, 'color/semantic.light.json', 'breakpoints/mobile.json'),
};
const MODE_LABEL = { light: 'Light', dark: 'Dark', mobile: 'Mobile' };

const REF = /^\{([^}]+)\}$/;
const isRef = (v) => typeof v === 'string' && REF.test(v);

// Cadena de un valor: ['color.neutral.50', '#f0f1f2'] (referencias y, al final, el valor).
function chain(value, ctx) {
  const steps = [];
  const seen = new Set();
  let v = value;
  while (isRef(v)) {
    const path = v.match(REF)[1];
    steps.push({ ref: path });
    if (seen.has(path)) return [...steps, { error: 'referencia circular' }];
    seen.add(path);
    const target = CTX[ctx][path];
    if (!target) return [...steps, { error: 'no existe' }];
    v = target.$value;
  }
  return [...steps, { value: v }];
}

// Un valor puede ser simple o compuesto (tipografía, sombra): lista de [propiedad, cadena].
function parts(value, ctx) {
  if (Array.isArray(value)) {
    return value.flatMap((layer, i) =>
      Object.entries(layer).map(([k, v]) => [`${value.length > 1 ? `${i + 1} · ` : ''}${k}`, chain(v, ctx)]),
    );
  }
  if (value && typeof value === 'object') return Object.entries(value).map(([k, v]) => [k, chain(v, ctx)]);
  return [[null, chain(value, ctx)]];
}

// Grupos: archivo(s) cuyos tokens se listan y los dos modos que se comparan.
const GROUPS = [
  { id: 'color', label: 'Color', files: ['color/semantic.light.json'], modes: ['light', 'dark'] },
  { id: 'spacing', label: 'Espaciado', files: ['size/spacing.json'], modes: ['light'], prefix: 'spacing' },
  { id: 'size', label: 'Medidas', files: ['size/dimension.json'], modes: ['light'], prefix: 'size' },
  { id: 'shape', label: 'Forma', files: ['shape/border.json'], modes: ['light'] },
  { id: 'type', label: 'Tipografía', files: ['typography/styles.json'], modes: ['light', 'mobile'] },
  { id: 'elevation', label: 'Elevación', files: ['effects/elevation.json'], modes: ['light', 'dark'] },
  { id: 'motion', label: 'Motion', files: ['motion/motion.json'], modes: ['light'] },
  { id: 'screens', label: 'Pantallas', files: ['breakpoints/screens.json'], modes: ['light'] },
];
// En Tipografía, Light = Desktop.
const modeLabel = (group, mode) => (group.id === 'type' && mode === 'light' ? 'Desktop' : MODE_LABEL[mode]);

const isColor = (v) => typeof v === 'string' && /^(#|rgb|hsl|oklch)/i.test(v);

function Chain({ steps }) {
  return (
    <span className="hs-rel-chain">
      {steps.map((s, i) => (
        <span key={i} className="hs-rel-step">
          {i > 0 && <span className="hs-rel-arrow" aria-hidden="true">→</span>}
          {s.ref && <code className="hs-rel-ref">{s.ref}</code>}
          {'value' in s && (
            <span className="hs-rel-value">
              {isColor(s.value) && <span className="hs-rel-swatch" style={{ background: s.value }} aria-hidden="true" />}
              {String(s.value)}
            </span>
          )}
          {s.error && <span className="hs-rel-error">{s.error}</span>}
        </span>
      ))}
    </span>
  );
}

function Cell({ value, ctx }) {
  const list = parts(value, ctx);
  if (list.length === 1 && list[0][0] === null) return <Chain steps={list[0][1]} />;
  return (
    <dl className="hs-rel-parts">
      {list.map(([prop, steps]) => (
        <div key={prop}>
          <dt>{prop}</dt>
          <dd><Chain steps={steps} /></dd>
        </div>
      ))}
    </dl>
  );
}

function rowsOf(group) {
  return group.files.flatMap((name) =>
    leaves(file(name)).map(({ path, token }) => {
      const key = path.join('.');
      const values = group.modes.map((m) => (m === 'light' ? token : CTX[m][key] ?? token).$value);
      // Lo que se busca: el nombre, las referencias y los valores de la cadena, en los dos modos.
      const terms = [key, ...group.modes.flatMap((m, i) => parts(values[i], m).flatMap(([, s]) => s.map((x) => x.ref ?? x.value)))]
        .map((x) => String(x).toLowerCase());
      return { key, name: group.prefix ? `${group.prefix} · ${key}` : key, token, values, terms };
    }),
  );
}

export function TokenRelations() {
  const [groupId, setGroupId] = useState('color');
  const [query, setQuery] = useState('');
  const group = GROUPS.find((g) => g.id === groupId);
  const rows = useMemo(() => rowsOf(group), [group]);
  const q = query.trim().toLowerCase();
  // Si se escribe el nombre exacto de un token (neutral.50), solo sus usos; si no, coincidencia parcial.
  const exact = q && rows.some((r) => r.terms.some((x) => x === q || x.endsWith(`.${q}`)));
  const matches = (x) => (exact ? x === q || x.endsWith(`.${q}`) : x.includes(q));
  const shown = q ? rows.filter((r) => r.terms.some(matches)) : rows;
  const twoModes = group.modes.length > 1;

  return (
    <div className="hs-rel">
      <div className="hs-rel-toolbar">
        <div className="hs-rel-tabs" role="tablist" aria-label="Grupo de tokens">
          {GROUPS.map((g) => (
            <button
              key={g.id}
              type="button"
              role="tab"
              aria-selected={g.id === groupId}
              className="hs-rel-tab"
              onClick={() => setGroupId(g.id)}
            >
              {g.label}
            </button>
          ))}
        </div>
        <input
          type="search"
          className="hs-rel-search"
          placeholder="Buscar token o primitivo (p. ej. neutral.50)"
          aria-label="Buscar token o primitivo"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
        />
      </div>

      <p className="hs-rel-count">
        {shown.length} de {rows.length} tokens{twoModes && ` · las filas marcadas cambian entre ${group.modes.map((m) => modeLabel(group, m)).join(' y ')}`}
      </p>

      <table className="hs-rel-table">
        <thead>
          <tr>
            <th scope="col">Token</th>
            {group.modes.map((m) => (
              <th scope="col" key={m}>{twoModes ? modeLabel(group, m) : 'Referencia → valor'}</th>
            ))}
          </tr>
        </thead>
        <tbody>
          {shown.map((r) => {
            // Se compara la cadena resuelta: la misma referencia puede dar otro valor en el otro modo.
            const changes =
              twoModes &&
              JSON.stringify(parts(r.values[0], group.modes[0])) !== JSON.stringify(parts(r.values[1], group.modes[1]));
            return (
              <tr key={r.key} className={changes ? 'hs-rel-changes' : undefined}>
                <th scope="row">
                  <code>{r.name}</code>
                  {r.token.$description && <span className="hs-rel-desc">{r.token.$description}</span>}
                </th>
                {group.modes.map((m, i) => (
                  <td key={m}>
                    {twoModes && i > 0 && !changes ? <span className="hs-rel-same">Igual</span> : <Cell value={r.values[i]} ctx={m} />}
                  </td>
                ))}
              </tr>
            );
          })}
        </tbody>
      </table>
      {shown.length === 0 && <p className="hs-rel-empty">Ningún token coincide con «{query}».</p>}
    </div>
  );
}
