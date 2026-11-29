/**
 * Genera docs/BIBLIOGRAFIA.md a partire da src/sim/bibliography.ts (unica fonte delle citazioni).
 *
 * Si aggiorna da solo: il plugin in vite.config.ts lo rigenera all'avvio di `npm run dev`,
 * a ogni salvataggio di src/sim/bibliography.ts e a ogni `npm run build`.
 * A mano: `npm run bibliografia`.
 */
import { readFileSync, writeFileSync, mkdirSync } from 'node:fs';
import { dirname, join, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';

export const BIB_SOURCE = 'src/sim/bibliography.ts';
export const BIB_OUTPUT = 'docs/BIBLIOGRAFIA.md';

/** Blocchi della bibliografia, nell'ordine in cui compaiono nel documento. */
const BLOCKS = [
  { name: 'BIB_ALESSANDRO', title: 'Alessandro — gatto, anemia non rigenerativa da FeLV', file: 'src/sim/cases/michele.ts' },
  { name: 'BIB_RAFFAELE', title: 'Raffaele — gatto, ipokaliemia e iperaldosteronismo primario', file: 'src/sim/cases/birillo.ts' },
  { name: 'BIB_EMANUELE', title: 'Emanuele — cane, anemia immunomediata e sospetto linfoma', file: 'src/sim/cases/nala.ts' },
  { name: 'BIB_GENERAL', title: 'Fonti comuni a tutti i casi', file: null },
];

/** Estrae le sezioni { title, refs } di una costante esportata da bibliography.ts. */
function parseBlock(src, name) {
  const m = src.match(new RegExp(`export const ${name}[^=]*=\\s*[\\[{]([\\s\\S]*?)\\n[\\]}];`));
  if (!m) throw new Error(`${BIB_SOURCE}: costante ${name} non trovata`);
  const sections = [];
  const re = /title: '([^']*)',\s*refs: \[([\s\S]*?)\]/g;
  let s;
  while ((s = re.exec(m[1]))) {
    sections.push({ title: s[1], refs: [...s[2].matchAll(/'([^']*)'/g)].map((r) => r[1]) });
  }
  return sections;
}

export function generateBibliography(root = process.cwd()) {
  const src = readFileSync(join(root, BIB_SOURCE), 'utf8');
  const lines = [
    '# Bibliografia di VetCase 3D',
    '',
    '<!-- File generato automaticamente da scripts/bibliografia.mjs: non modificarlo a mano. -->',
    `<!-- Per aggiungere o correggere una fonte modifica ${BIB_SOURCE}. -->`,
    '',
    'Fonti scientifiche da cui vengono i parametri clinici, i valori di riferimento, i farmaci con i loro dosaggi, le terapie e i protocolli usati nei casi del simulatore.',
    'Nel gioco le stesse fonti si aprono con il tasto **(f) Bibliografia**, accanto alle schede informative e nel debriefing di ogni caso.',
    '',
  ];
  let n = 0;
  const seen = new Set();
  for (const b of BLOCKS) {
    lines.push(`## ${b.title}`, '');
    if (b.file) lines.push(`Dati del caso: \`${b.file}\``, '');
    for (const sec of parseBlock(src, b.name)) {
      lines.push(`### ${sec.title}`, '');
      for (const r of sec.refs) {
        n++;
        seen.add(r);
        lines.push(`${n}. ${r}`);
      }
      lines.push('');
    }
  }
  lines.push('---', '', `Totale: ${n} citazioni (${seen.size} fonti diverse).`, '');
  const out = join(root, BIB_OUTPUT);
  const text = lines.join('\n');
  let old = '';
  try {
    old = readFileSync(out, 'utf8');
  } catch {
    /* primo avvio */
  }
  if (old !== text) {
    mkdirSync(dirname(out), { recursive: true });
    writeFileSync(out, text);
  }
  return { count: n, changed: old !== text };
}

/** Plugin Vite: rigenera la bibliografia in dev (all'avvio e a ogni modifica) e in build. */
export function bibliographyPlugin() {
  let root = process.cwd();
  const run = (why) => {
    try {
      const r = generateBibliography(root);
      if (r.changed) console.log(`[bibliografia] ${BIB_OUTPUT} aggiornato (${why}): ${r.count} citazioni`);
    } catch (e) {
      console.warn(`[bibliografia] non aggiornata: ${e.message}`);
    }
  };
  return {
    name: 'vetcase-bibliografia',
    configResolved(c) {
      root = c.root;
    },
    buildStart() {
      run('avvio');
    },
    configureServer(server) {
      const target = resolve(root, BIB_SOURCE);
      server.watcher.add(target);
      server.watcher.on('change', (f) => {
        if (resolve(f) === target) run('modifica');
      });
    },
  };
}

// uso da riga di comando: node scripts/bibliografia.mjs
if (process.argv[1] && resolve(process.argv[1]) === fileURLToPath(import.meta.url)) {
  const root = resolve(dirname(fileURLToPath(import.meta.url)), '..');
  const r = generateBibliography(root);
  console.log(`${BIB_OUTPUT}: ${r.count} citazioni${r.changed ? ' (aggiornato)' : ' (già aggiornato)'}`);
}
