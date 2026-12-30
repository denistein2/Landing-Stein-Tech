#!/usr/bin/env node
// Checa links internos (href="/...") contra as rotas de src/app e os arquivos de public/.
// Sem dependencias. Sai com codigo 1 se achar link interno quebrado ou se nao achar nenhum link.
// Uso: node scripts/check-internal-links.mjs [raiz]
import { readdirSync, readFileSync, lstatSync, existsSync } from 'node:fs';
import { join, relative, sep, extname } from 'node:path';
import { fileURLToPath } from 'node:url';

const raiz = process.argv[2] ?? fileURLToPath(new URL('..', import.meta.url));
const EXT_FONTE = new Set(['.ts', '.tsx', '.js', '.jsx', '.mdx']);

function listar(dir, filtro) {
  const saida = [];
  if (!existsSync(dir)) return saida;
  for (const nome of readdirSync(dir)) {
    const cam = join(dir, nome);
    if (lstatSync(cam).isDirectory()) saida.push(...listar(cam, filtro));
    else if (filtro(cam)) saida.push(cam);
  }
  return saida;
}

// Rotas: src/app/**/page.* e route.* viram padroes; [slug] casa com um segmento.
export function montarRotas(raizApp) {
  const rotas = [];
  for (const arq of listar(raizApp, (c) => /(^|\/|\\)(page|route)\.(t|j)sx?$/.test(c))) {
    const rel = relative(raizApp, arq).split(sep).slice(0, -1);
    const segs = rel.filter((s) => !(s.startsWith('(') && s.endsWith(')')));
    const padrao = segs.map((s) => (/^\[.+\]$/.test(s) ? '[^/]+' : s.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')));
    rotas.push(new RegExp(`^/${padrao.join('/')}$`.replace(/\/$/, '') + '$'));
  }
  return rotas;
}

export function verificarLinks(root) {
  const rotas = montarRotas(join(root, 'src', 'app'));
  const publicos = new Set(
    listar(join(root, 'public'), () => true).map((c) => '/' + relative(join(root, 'public'), c).split(sep).join('/')),
  );
  const achados = [];
  let ok = 0;
  let naoVerificados = 0;
  // Aceita href="/x", href='/x', href={'/x'}, href={`/x`} (JSX) e href: '/x' (objeto, ex.: menus).
  const RE = /href\s*[=:]\s*(?:"(\/[^"]*)"|'(\/[^']*)'|\{\s*(?:"(\/[^"]*)"|'(\/[^']*)'|`(\/[^`]*)`)\s*\}|`(\/[^`]*)`)/g;
  for (const arq of listar(join(root, 'src'), (c) => EXT_FONTE.has(extname(c)))) {
    const texto = readFileSync(arq, 'utf8');
    for (const m of texto.matchAll(RE)) {
      const alvo = m[1] ?? m[2] ?? m[3] ?? m[4] ?? m[5] ?? m[6];
      if (alvo.startsWith('//')) continue;
      if (alvo.includes('${')) { naoVerificados++; continue; }
      const caminho = alvo.split(/[?#]/)[0].replace(/\/$/, '') || '/';
      const acha = publicos.has(caminho) || rotas.some((r) => r.test(caminho));
      if (acha) ok++;
      else achados.push({ arquivo: relative(root, arq), link: alvo });
    }
  }
  return { ok, naoVerificados, quebrados: achados };
}

if (process.argv[1] && fileURLToPath(import.meta.url) === process.argv[1]) {
  const r = verificarLinks(raiz);
  console.log(`links internos: ${r.ok} ok, ${r.quebrados.length} quebrado(s), ${r.naoVerificados} com trecho dinamico (nao checado)`);
  for (const q of r.quebrados) console.log(`QUEBRADO ${q.arquivo}: ${q.link}`);
  if (r.ok === 0 && r.quebrados.length === 0) console.log('NENHUM link interno encontrado: a checagem nao provou nada.');
  process.exit(r.quebrados.length || r.ok === 0 ? 1 : 0);
}
