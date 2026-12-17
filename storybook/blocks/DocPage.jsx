import { useEffect } from 'react';
import { Markdown } from '@storybook/addon-docs/blocks';
import routes from '../docs/routes.json';
import './DocPage.css';

// Separa los metadatos YAML (--- ... ---) del cuerpo del .md.
function splitFrontmatter(source) {
  const match = source.match(/^---\r?\n([\s\S]*?)\r?\n---\r?\n?/);
  if (!match) return { meta: null, body: source };
  const meta = {};
  for (const line of match[1].split(/\r?\n/)) {
    const pair = line.match(/^([\w-]+):\s*(.*)$/);
    if (pair) meta[pair[1]] = pair[2].replace(/\s+#.*$/, '').trim();
  }
  return { meta, body: source.slice(match[0].length) };
}

// Mismo criterio que GitHub y GitLab para los anclajes de los encabezados,
// para que enlaces como usage.md#relación-con-otros-elementos sigan funcionando.
const slugify = (text) =>
  text
    .toLowerCase()
    .trim()
    .replace(/[^\p{L}\p{N}\s_-]/gu, '')
    .replace(/\s/g, '-');

function resolvePath(from, target) {
  const parts = from.split('/').slice(0, -1);
  for (const part of target.split('/')) {
    if (part === '..') parts.pop();
    else if (part !== '.' && part !== '') parts.push(part);
  }
  return parts.join('/');
}

function topPathname() {
  try {
    return window.top.location.pathname;
  } catch {
    return '/';
  }
}

function makeLink(docPath) {
  return function DocLink({ href = '', children, ...props }) {
    if (/^[a-z]+:/i.test(href)) {
      return (
        <a href={href} target="_blank" rel="noreferrer" {...props}>
          {children}
        </a>
      );
    }
    if (href.startsWith('#')) {
      return (
        <a href={href} {...props}>
          {children}
        </a>
      );
    }
    const [file, hash] = href.split('#');
    const id = routes[resolvePath(docPath, decodeURI(file))];
    if (!id) return <span className="hs-doc-deadlink">{children}</span>;
    return (
      <a href={`${topPathname()}?path=/docs/${id}${hash ? `#${hash}` : ''}`} target="_top" {...props}>
        {children}
      </a>
    );
  };
}

const STATUS_TONE = { draft: 'neutral', beta: 'info', stable: 'success', deprecated: 'danger' };
const SYNC_TONE = { 'up-to-date': 'success', 'pending-docs': 'warning', 'pending-code': 'warning' };

function Pill({ label, value, tone = 'neutral' }) {
  return (
    <span className={`hs-doc-pill hs-doc-pill--${tone}`}>
      <span className="hs-doc-pill__label">{label}</span>
      {value}
    </span>
  );
}

function MetaBar({ meta }) {
  return (
    <div className="hs-doc-meta">
      {meta.type && <Pill label="Tipo" value={meta.type} />}
      {meta.status && <Pill label="Estado" value={meta.status} tone={STATUS_TONE[meta.status]} />}
      {meta.sync && <Pill label="Sync" value={meta.sync} tone={SYNC_TONE[meta.sync]} />}
      {meta.last_synced && <Pill label="Última sincronización" value={meta.last_synced} />}
    </div>
  );
}

// Lleva al anclaje cuando se llega desde un enlace con #encabezado.
function useScrollToHash() {
  useEffect(() => {
    let hash = window.location.hash;
    try {
      hash ||= window.top.location.hash;
    } catch {
      /* sin acceso a la ventana principal */
    }
    if (!hash) return;
    const target = document.getElementById(decodeURIComponent(hash.slice(1)));
    target?.scrollIntoView();
  }, []);
}

export function DocPage({ source, path }) {
  const { meta, body } = splitFrontmatter(source);
  useScrollToHash();
  return (
    <div className="hs-doc">
      {meta && <MetaBar meta={meta} />}
      <Markdown options={{ slugify, overrides: { a: makeLink(path) } }}>{body}</Markdown>
      <p className="hs-doc-source">
        Fuente: <code>{path}</code>
      </p>
    </div>
  );
}
