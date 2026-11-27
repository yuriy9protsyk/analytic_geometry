import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { createRequire } from 'node:module';

const projectDir = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const require = createRequire(path.join(projectDir, 'package.json'));
const katex = require('katex');
const ts = require('typescript');

// Load real TS modules by transpiling to CJS in memory
const moduleCache = new Map();
function loadTsModule(filePath) {
  const abs = path.resolve(filePath);
  if (moduleCache.has(abs)) return moduleCache.get(abs).exports;
  const src = fs.readFileSync(abs, 'utf8');
  const transpiled = ts.transpileModule(src, {
    compilerOptions: { module: ts.ModuleKind.CommonJS, target: ts.ScriptTarget.ES2020, esModuleInterop: true },
    fileName: abs,
  }).outputText;
  const mod = { exports: {} };
  moduleCache.set(abs, mod);
  const localRequire = (spec) => {
    if (spec.startsWith('.')) {
      const base = path.resolve(path.dirname(abs), spec);
      for (const candidate of [base, `${base}.ts`, `${base}.tsx`, path.join(base, 'index.ts')]) {
        if (fs.existsSync(candidate) && fs.statSync(candidate).isFile()) {
          return loadTsModule(candidate);
        }
      }
    }
    return require(spec);
  };
  const fn = new Function('require', 'module', 'exports', transpiled);
  fn(localRequire, mod, mod.exports);
  return mod.exports;
}

const { COURSE_MODULES, FINAL_TEST_QUESTIONS } = loadTsModule(path.join(projectDir, 'src/data/courseData.ts'));
const { isBlankMatch, isNumericMatch } = loadTsModule(path.join(projectDir, 'src/utils/mathEval.ts'));

const MACROS = {
  '\\tg': '\\operatorname{tg}',
  '\\ctg': '\\operatorname{ctg}',
  '\\arctg': '\\operatorname{arctg}',
};

const errors = [];
const warnings = [];
let formulaCount = 0;

// Intercept console.warn to catch KaTeX metric/strict warnings
const origWarn = console.warn;
let activeContext = '';
console.warn = (...args) => {
  const msg = args.map(String).join(' ');
  warnings.push(`[${activeContext}] ${msg}`);
};

function checkControlChars(str, ctx) {
  if (typeof str !== 'string') return;
  if (/[\x00-\x08\x0b\x0c\x0e-\x1f]/.test(str)) {
    errors.push(`[${ctx}] Stray control character (likely single-escaped \\b, \\f, \\r, \\v) in: ${JSON.stringify(str.slice(0, 80))}`);
  }
  if (str.includes('\t')) {
    errors.push(`[${ctx}] Stray TAB character (likely single-escaped \\tg or \\text!) in: ${JSON.stringify(str.slice(0, 80))}`);
  }
}

function checkKatexExpr(expr, ctx) {
  checkControlChars(expr, ctx);
  activeContext = ctx;
  formulaCount++;
  try {
    katex.renderToString(expr, { throwOnError: true, strict: 'warn', macros: MACROS });
  } catch (err) {
    errors.push(`[${ctx}] KaTeX ERROR: ${err.message} | expr=${expr.slice(0, 100)}`);
  }
}

function checkRichText(text, ctx) {
  if (typeof text !== 'string') return;
  checkControlChars(text, ctx);
  // Check balanced $$ and $
  const withoutDisplay = text.replace(/\$\$([\s\S]*?)\$\$/g, (_, m) => {
    checkKatexExpr(m, `${ctx}($$)`);
    return ' ';
  });
  if (withoutDisplay.includes('$$')) {
    errors.push(`[${ctx}] Unbalanced $$ in: ${text.slice(0, 100)}`);
    return;
  }
  const singleDollars = (withoutDisplay.match(/\$/g) || []).length;
  if (singleDollars % 2 !== 0) {
    errors.push(`[${ctx}] Odd number of $ (${singleDollars}) in: ${text.slice(0, 100)}`);
    return;
  }
  for (const m of withoutDisplay.matchAll(/\$([^$]+)\$/g)) {
    checkKatexExpr(m[1], `${ctx}($)`);
  }
  // Check raw LaTeX commands outside math mode
  const plainText = withoutDisplay.replace(/\$[^$]+\$/g, ' ');
  if (/\\(?:frac|dfrac|sqrt|vec|overrightarrow|mathbb|operatorname|implies|iff|det|lambda|varphi|alpha|beta|gamma|pm|le|ge|ne|approx|cdot|times|begin|end|sum|int)\b/.test(plainText)) {
    errors.push(`[${ctx}] Raw LaTeX command outside $...$ in: ${plainText.slice(0, 120)}`);
  }
  // Check unbalanced ** bold markers
  const boldCount = (plainText.match(/\*\*/g) || []).length;
  if (boldCount % 2 !== 0) {
    errors.push(`[${ctx}] Unbalanced ** in: ${plainText.slice(0, 120)}`);
  }
}

// Map moduleId -> valid DOM anchor ids (TheoryBlock ids + formula ids? Let's record blocks separately!)
const blockIdsByMod = new Map();
const formulaIdsByMod = new Map();
const allExampleIds = new Set();
const allQuestionIds = new Set();

for (const mod of COURSE_MODULES) {
  const bSet = new Set();
  const fSet = new Set();
  for (const b of mod.theoryBlocks) {
    if (bSet.has(b.id)) errors.push(`[${mod.id}] Duplicate block id: ${b.id}`);
    bSet.add(b.id);
    for (const f of b.formulas || []) {
      fSet.add(f.id);
    }
  }
  blockIdsByMod.set(mod.id, bSet);
  formulaIdsByMod.set(mod.id, fSet);
}

// Read TheoryLab.tsx to verify all labIds are handled
const theoryLabSrc = fs.readFileSync(path.join(projectDir, 'src/components/labs/TheoryLab.tsx'), 'utf8');
const theoryLab3DSrc = fs.readFileSync(path.join(projectDir, 'src/components/labs/TheoryLab3D.tsx'), 'utf8');

// Audit every module deeply
for (const mod of COURSE_MODULES) {
  const mId = mod.id;
  checkRichText(mod.title, `${mId}.title`);
  checkRichText(mod.subtitle, `${mId}.subtitle`);
  if (mod.intro) checkRichText(mod.intro, `${mId}.intro`);

  // Theory blocks
  for (const b of mod.theoryBlocks) {
    if (/\$/.test(b.title)) {
      errors.push(`[${mId}.${b.id}.title] Contains $ but TheoryView renders title as plain text: ${b.title}`);
    }
    checkRichText(b.title, `${mId}.${b.id}.title`);
    b.paragraphs.forEach((p, idx) => checkRichText(p, `${mId}.${b.id}.p[${idx}]`));
    for (const f of b.formulas || []) {
      if (f.label) {
        if (/\$/.test(f.label)) {
          errors.push(`[${mId}.${b.id}.${f.id}.label] Contains $ rendered as plain text: ${f.label}`);
        }
        checkRichText(f.label, `${mId}.${b.id}.${f.id}.label`);
      }
      checkKatexExpr(f.latex, `${mId}.${b.id}.${f.id}.latex`);
      if (f.note) checkRichText(f.note, `${mId}.${b.id}.${f.id}.note`);
    }
    for (const pr of b.properties || []) {
      if (/\$/.test(pr.marker)) {
        errors.push(`[${mId}.${b.id}.${pr.id}.marker] Contains $ rendered as plain text: ${pr.marker}`);
      }
      checkRichText(pr.marker, `${mId}.${b.id}.${pr.id}.marker`);
      checkRichText(pr.text, `${mId}.${b.id}.${pr.id}.text`);
    }
    if (b.interactiveLabId) {
      if (!theoryLabSrc.includes(`'${b.interactiveLabId}'`) && !theoryLab3DSrc.includes(`'${b.interactiveLabId}'`)) {
        errors.push(`[${mId}.${b.id}] interactiveLabId '${b.interactiveLabId}' not found in TheoryLab/TheoryLab3D!`);
      }
    }
  }

  // Cheat sheet
  for (const cs of mod.cheatSheet) {
    checkRichText(cs.given, `${mId}.${cs.id}.given`);
    checkKatexExpr(cs.formulaLatex, `${mId}.${cs.id}.formulaLatex`);
    checkRichText(cs.tip, `${mId}.${cs.id}.tip`);
    if (!blockIdsByMod.get(mId).has(cs.anchorId)) {
      errors.push(`[${mId}.${cs.id}] CheatSheet anchorId '${cs.anchorId}' is NOT a TheoryBlock id in ${mId}!`);
    }
  }

  // Examples
  if (mod.examples.length < 4) {
    warnings.push(`[${mId}] Only ${mod.examples.length} examples.`);
  }
  const subtopicLevels = new Map();
  for (const ex of mod.examples) {
    if (allExampleIds.has(ex.id)) errors.push(`[${mId}] Duplicate example id: ${ex.id}`);
    allExampleIds.add(ex.id);
    const levels = subtopicLevels.get(ex.subtopicId) || new Set();
    levels.add(ex.level);
    subtopicLevels.set(ex.subtopicId, levels);

    checkRichText(ex.title, `${ex.id}.title`);
    checkRichText(ex.statement, `${ex.id}.statement`);
    // ExamplesView renders finalAnswer via <MathText>, title/subtopicId/subtopicTitle as plain text!
    if (/\$/.test(ex.title)) {
      errors.push(`[${ex.id}.title] Contains $ but ExamplesView renders title as plain text: ${ex.title}`);
    }
    if (/^sub/i.test(ex.subtopicId)) {
      errors.push(`[${ex.id}.subtopicId] Internal slug '${ex.subtopicId}' shown directly in UI!`);
    }
    if (/\$/.test(ex.subtopicTitle)) {
      errors.push(`[${ex.id}.subtopicTitle] Contains $ rendered as plain text: ${ex.subtopicTitle}`);
    }
    checkRichText(ex.finalAnswer, `${ex.id}.finalAnswer`);
    checkRichText(ex.visual.caption, `${ex.id}.visual.caption`);

    const gIds = new Set();
    for (const g of ex.givens) {
      if (gIds.has(g.id)) errors.push(`[${ex.id}] Duplicate given id: ${g.id}`);
      gIds.add(g.id);
      checkKatexExpr(g.symbolLatex, `${ex.id}.${g.id}.symbol`);
      checkKatexExpr(g.valueLatex, `${ex.id}.${g.id}.value`);
    }

    const sIds = new Set();
    for (const st of ex.steps) {
      if (sIds.has(st.id)) errors.push(`[${ex.id}] Duplicate step id: ${st.id}`);
      sIds.add(st.id);
      checkRichText(st.microGoal, `${st.id}.microGoal`);
      checkRichText(st.prompt, `${st.id}.prompt`);
      checkRichText(st.hint, `${st.id}.hint`);
      checkRichText(st.why, `${st.id}.why`);
      checkKatexExpr(st.resultFormula, `${st.id}.resultFormula`);

      if (st.substitutionDisplay) {
        const sdIds = new Set();
        for (const seg of st.substitutionDisplay) {
          if (sdIds.has(seg.id)) errors.push(`[${st.id}] Duplicate subDisplay id: ${seg.id}`);
          sdIds.add(seg.id);
          if (seg.kind === 'math' || seg.kind === 'colored') {
            checkKatexExpr(seg.latex, `${st.id}.sub[${seg.id}]`);
          } else {
            checkRichText(seg.text, `${st.id}.sub[${seg.id}]`);
          }
        }
      }

      const inter = st.interaction;
      if (inter.type === 'choice') {
        const optIds = new Set(inter.options.map((o) => o.id));
        if (optIds.size !== inter.options.length) errors.push(`[${st.id}] Duplicate choice option id`);
        if (!optIds.has(inter.correctId)) errors.push(`[${st.id}] correctId '${inter.correctId}' not in options!`);
        for (const o of inter.options) checkRichText(o.text, `${st.id}.opt[${o.id}]`);
      } else if (inter.type === 'fill') {
        const blankIds = new Set();
        for (const seg of inter.segments) {
          if (seg.kind === 'math') checkKatexExpr(seg.latex, `${st.id}.fill[${seg.id}]`);
          else {
            if (blankIds.has(seg.blankId)) errors.push(`[${st.id}] Duplicate blankId '${seg.blankId}'`);
            blankIds.add(seg.blankId);
            if (!seg.expected || seg.expected.length === 0) errors.push(`[${st.id}] Empty expected for blank '${seg.blankId}'`);
            else if (!isBlankMatch(seg.expected[0], seg.expected)) {
              errors.push(`[${st.id}] Expected value '${seg.expected[0]}' fails self-match!`);
            }
          }
        }
        if (blankIds.size === 0) errors.push(`[${st.id}] Fill step has 0 blanks!`);
      } else if (inter.type === 'numeric') {
        checkRichText(inter.label, `${st.id}.numeric.label`);
        if (!Number.isFinite(inter.expected)) errors.push(`[${st.id}] Non-finite numeric expected!`);
        if (String(inter.expected).length > 8) {
          warnings.push(`[${st.id}] Long repeating float expected=${inter.expected}`);
        }
        if (!isNumericMatch(String(inter.expected), inter.expected, inter.tolerance)) {
          errors.push(`[${st.id}] Numeric expected ${inter.expected} fails self-match!`);
        }
      }
    }
  }
  for (const [subId, lvls] of subtopicLevels.entries()) {
    if (!lvls.has('basic') || !lvls.has('practical')) {
      warnings.push(`[${mId}] Subtopic ${subId} missing basic or practical level: ${[...lvls].join(',')}`);
    }
  }

  // Quiz questions
  for (const q of mod.quiz) {
    auditQuestion(q, mId);
  }
}

function auditQuestion(q, expectedModId) {
  if (allQuestionIds.has(q.id)) errors.push(`[${q.id}] Duplicate question id!`);
  allQuestionIds.add(q.id);
  if (expectedModId && q.moduleId !== expectedModId) {
    errors.push(`[${q.id}] moduleId '${q.moduleId}' !== owning module '${expectedModId}'`);
  }
  checkRichText(q.prompt, `${q.id}.prompt`);
  checkRichText(q.explanation, `${q.id}.explanation`);
  if (/\$/.test(q.theoryLinkLabel)) {
    errors.push(`[${q.id}.theoryLinkLabel] Contains $ rendered as plain text: ${q.theoryLinkLabel}`);
  }
  checkRichText(q.theoryLinkLabel, `${q.id}.theoryLinkLabel`);
  if (q.visual) checkRichText(q.visual.caption, `${q.id}.visual.caption`);

  const targetBlocks = blockIdsByMod.get(q.theoryModuleId);
  if (!targetBlocks) {
    errors.push(`[${q.id}] Invalid theoryModuleId '${q.theoryModuleId}'`);
  } else if (!targetBlocks.has(q.theoryAnchorId)) {
    const isFormulaId = formulaIdsByMod.get(q.theoryModuleId)?.has(q.theoryAnchorId);
    errors.push(`[${q.id}] theoryAnchorId '${q.theoryAnchorId}' is NOT a TheoryBlock id in '${q.theoryModuleId}' (isFormulaId=${Boolean(isFormulaId)})!`);
  }

  if (q.type === 'choice') {
    const oIds = new Set(q.options.map((o) => o.id));
    if (oIds.size !== q.options.length) errors.push(`[${q.id}] Duplicate option id`);
    if (!oIds.has(q.correctId)) errors.push(`[${q.id}] correctId '${q.correctId}' not in options`);
    for (const o of q.options) checkRichText(o.text, `${q.id}.opt[${o.id}]`);
  } else if (q.type === 'numeric') {
    checkRichText(q.inputLabel, `${q.id}.inputLabel`);
    if (q.formatHint) {
      if (/\$/.test(q.formatHint)) {
        errors.push(`[${q.id}.formatHint] Contains $ rendered as plain text: ${q.formatHint}`);
      }
      checkRichText(q.formatHint, `${q.id}.formatHint`);
    }
    if (!Number.isFinite(q.expected)) errors.push(`[${q.id}] Non-finite expected`);
    if (String(q.expected).length > 8) {
      warnings.push(`[${q.id}] Long repeating float expected=${q.expected}`);
    }
    if (!isNumericMatch(String(q.expected), q.expected, q.tolerance)) {
      errors.push(`[${q.id}] Expected ${q.expected} fails self-match!`);
    }
  } else if (q.type === 'matching') {
    const lIds = new Set(q.leftItems.map((x) => x.id));
    const rIds = new Set(q.rightItems.map((x) => x.id));
    for (const x of q.leftItems) checkRichText(x.text, `${q.id}.left[${x.id}]`);
    for (const x of q.rightItems) checkRichText(x.text, `${q.id}.right[${x.id}]`);
    for (const lId of lIds) {
      const rId = q.correctPairs[lId];
      if (!rId || !rIds.has(rId)) errors.push(`[${q.id}] Missing/invalid matching pair for ${lId} -> ${rId}`);
    }
    const usedR = new Set(Object.values(q.correctPairs));
    if (usedR.size !== rIds.size) errors.push(`[${q.id}] Matching pairs not 1-to-1!`);
  } else if (q.type === 'find-error') {
    checkRichText(q.problemText, `${q.id}.problemText`);
    checkRichText(q.correction, `${q.id}.correction`);
    const stIds = new Set(q.solutionSteps.map((s) => s.id));
    if (!stIds.has(q.errorStepId)) errors.push(`[${q.id}] errorStepId '${q.errorStepId}' not in solutionSteps`);
    for (const s of q.solutionSteps) checkRichText(s.text, `${q.id}.step[${s.id}]`);
  }
}

for (const q of FINAL_TEST_QUESTIONS) {
  auditQuestion(q, null);
}

// Check all TSX files for raw $, raw **, and static <MathFormula latex="..." /> expressions!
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
  const content = fs.readFileSync(p, 'utf8');
  const lines = content.split(/\r?\n/);
  const base = path.basename(p);
  lines.forEach((line, idx) => {
    if (/>[^<{]*\$[^<{]*</.test(line)) {
      errors.push(`[${base}:${idx + 1}] Raw $ in JSX text: ${line.trim().slice(0, 100)}`);
    }
    if (line.includes('**') && line.includes('</')) {
      errors.push(`[${base}:${idx + 1}] Raw ** in JSX text: ${line.trim().slice(0, 100)}`);
    }
  });
  for (const m of content.matchAll(/<MathFormula[^>]*\blatex="([^"]+)"/g)) {
    checkKatexExpr(m[1], `${base}:MathFormula`);
  }
  for (const m of content.matchAll(/<MathText[^>]*\btext="([^"]+)"/g)) {
    checkRichText(m[1], `${base}:MathText`);
  }
}

console.warn = origWarn;

console.log('=== DEEP COURSE AUDIT SUMMARY ===');
console.log('Modules:', COURSE_MODULES.length);
console.log('Total TheoryBlocks:', COURSE_MODULES.reduce((a, m) => a + m.theoryBlocks.length, 0));
console.log('Total Examples:', allExampleIds.size);
console.log('Total Module Quiz Qs:', COURSE_MODULES.reduce((a, m) => a + m.quiz.length, 0));
console.log('Final Test Qs:', FINAL_TEST_QUESTIONS.length);
console.log('Total KaTeX expressions verified (strict warn):', formulaCount);
console.log('ERRORS:', errors.length);
for (const e of errors) console.log('  ERROR:', e);
console.log('WARNINGS:', warnings.length);
for (const w of warnings.slice(0, 40)) console.log('  WARN:', w);
if (warnings.length > 40) console.log(`  ... and ${warnings.length - 40} more warnings`);

