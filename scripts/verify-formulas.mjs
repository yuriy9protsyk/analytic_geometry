import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { createRequire } from 'node:module';

const projectDir = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const require = createRequire(path.join(projectDir, 'package.json'));
const katex = require('katex');

const dataDir = path.join(projectDir, 'src/data');
const files = fs.readdirSync(dataDir).filter((f) => f.endsWith('.ts'));
const issues = [];
const allBlockIds = new Set();
let inlineChecked = 0;
let displayChecked = 0;

for (const f of files) {
  const txt = fs.readFileSync(path.join(dataDir, f), 'utf8');
  for (const m of txt.matchAll(/id:\s*'(m\d+-[a-z0-9-]+)'/g)) {
    allBlockIds.add(m[1]);
  }
}

for (const f of files) {
  const txt = fs.readFileSync(path.join(dataDir, f), 'utf8');
  for (const m of txt.matchAll(/(?:theoryAnchorId|anchorId):\s*'([^']+)'/g)) {
    if (!allBlockIds.has(m[1])) issues.push(`${f}: missing anchor ${m[1]}`);
  }
  // Check standalone latex / resultFormula / formulaLatex fields
  for (const m of txt.matchAll(/(?:latex|formulaLatex|resultFormula|symbolLatex|valueLatex):\s*'((?:\\'|[^'\n])*)'/g)) {
    const formula = m[1].replace(/\\\\/g, '\\').replace(/\\'/g, "'");
    displayChecked++;
    try {
      katex.renderToString(formula, { throwOnError: true, strict: false });
    } catch (err) {
      issues.push(`${f}: KaTeX field error in [${formula.slice(0, 60)}]: ${err.message}`);
    }
  }
  // Check inline $...$ in all string literals
  for (const m of txt.matchAll(/'((?:\\'|[^'\n])*)'/g)) {
    const raw = m[1].replace(/\\\\/g, '\\').replace(/\\'/g, "'");
    const dollars = (raw.match(/\$/g) || []).length;
    if (dollars % 2 !== 0) {
      issues.push(`${f}: odd $ count in [${raw.slice(0, 60)}]`);
    } else if (dollars > 0) {
      for (const fm of raw.matchAll(/\$([^$]+)\$/g)) {
        inlineChecked++;
        try {
          katex.renderToString(fm[1], { throwOnError: true, strict: false });
        } catch (err) {
          issues.push(`${f}: KaTeX inline error in [${fm[1].slice(0, 60)}]: ${err.message}`);
        }
      }
    }
  }
}

function walk(d) {
  let out = [];
  for (const e of fs.readdirSync(d, { withFileTypes: true })) {
    const p = path.join(d, e.name);
    if (e.isDirectory()) out = out.concat(walk(p));
    else if (p.endsWith('.tsx')) out.push(p);
  }
  return out;
}

for (const p of walk(path.join(projectDir, 'src'))) {
  const lines = fs.readFileSync(p, 'utf8').split(/\r?\n/);
  lines.forEach((line, idx) => {
    if (/>[^<]*\$[^<{]*</.test(line)) issues.push(`${path.basename(p)}:${idx + 1} raw $ in JSX`);
    if (line.includes('**') && line.includes('</')) issues.push(`${path.basename(p)}:${idx + 1} raw ** in JSX`);
  });
}

console.log('Anchors verified:', allBlockIds.size);
console.log('KaTeX standalone formulas verified:', displayChecked);
console.log('KaTeX inline formulas verified:', inlineChecked);
console.log('Issues:', issues.length ? issues : 'NONE');
if (issues.length) process.exit(1);

