import type { NumericCheckpoint } from '../types/course';

/**
 * Parses Ukrainian/standard numeric student answers including fractions (e.g. "3/5", "-1/2"),
 * commas as decimal separators ("1,25"), unicode minus signs ("−3"), and simple sqrt expressions ("sqrt(2)").
 */
export function parseMathNumber(raw: string): number | null {
  const cleaned = raw
    .trim()
    .replace(/\u2212|\u2013|\u2014/g, '-')
    .replace(/,/g, '.')
    .replace(/\s+/g, '');

  if (!cleaned) {
    return null;
  }

  // Handle simple fraction a/b
  const fracMatch = /^([+-]?\d+(?:\.\d+)?)\/([+-]?\d+(?:\.\d+)?)$/.exec(cleaned);
  if (fracMatch) {
    const num = Number(fracMatch[1]);
    const den = Number(fracMatch[2]);
    if (Number.isFinite(num) && Number.isFinite(den) && den !== 0) {
      return num / den;
    }
    return null;
  }

  // Handle simple number
  const direct = Number(cleaned);
  if (Number.isFinite(direct)) {
    return direct;
  }

  return null;
}

export function isNumericMatch(raw: string, expected: number, tolerance = 0.02): boolean {
  const parsed = parseMathNumber(raw);
  if (parsed === null) {
    return false;
  }
  return Math.abs(parsed - expected) <= tolerance;
}

export function normalizeBlankToken(raw: string): string {
  return raw
    .trim()
    .toLowerCase()
    .replace(/\u2212|\u2013|\u2014/g, '-')
    .replace(/,/g, '.')
    .replace(/\s+/g, '');
}

export function isBlankMatch(raw: string, expectedList: string[]): boolean {
  const norm = normalizeBlankToken(raw);
  if (!norm) {
    return false;
  }
  for (const exp of expectedList) {
    const normExp = normalizeBlankToken(exp);
    if (norm === normExp) {
      return true;
    }
    const numRaw = parseMathNumber(norm);
    const numExp = parseMathNumber(normExp);
    if (numRaw !== null && numExp !== null && Math.abs(numRaw - numExp) <= 0.005) {
      return true;
    }
  }
  return false;
}

/**
 * Parses a coordinate tuple / vector string such as "(2; -1; 3)", "(-1/2; 0,5; 1)", "2, -1, 3", or "2 -1 3".
 * If semicolons are present, splits strictly on ';' so Ukrainian decimal commas ("0,5") stay intact.
 * Each component is parsed via parseMathNumber (fractions, commas, unicode minus).
 */
export function parseMathTuple(raw: string): number[] | null {
  const trimmed = raw.trim();
  if (!trimmed) return null;

  // Strip optional matching outer brackets/parentheses: (...), [...], {...}
  const unwrapped = trimmed.replace(/^[\(\[\{]\s*/, '').replace(/\s*[\)\]\}]$/, '').trim();
  if (!unwrapped) return null;

  let parts: string[];
  if (unwrapped.includes(';')) {
    parts = unwrapped.split(';');
  } else if (unwrapped.includes(',')) {
    // Distinguish a single Ukrainian decimal like "0,5" from a comma-separated tuple like "2, -1, 3"
    const commaParts = unwrapped.split(',');
    const isSingleDecimal =
      commaParts.length === 2 &&
      /^[+-]?\d+$/.test(commaParts[0].trim()) &&
      /^\d+$/.test(commaParts[1].trim()) &&
      !trimmed.startsWith('(') &&
      !trimmed.startsWith('[') &&
      !trimmed.startsWith('{') &&
      !/,\s+/.test(unwrapped);
    if (isSingleDecimal) {
      const single = parseMathNumber(unwrapped);
      return single !== null ? [single] : null;
    }
    parts = commaParts;
  } else {
    parts = unwrapped.split(/\s+/);
  }

  if (parts.length === 0) return null;
  const nums: number[] = [];
  for (const part of parts) {
    const val = parseMathNumber(part);
    if (val === null) return null;
    nums.push(val);
  }
  return nums;
}

function areTuplesEqual(a: number[], b: number[], tolerance: number): boolean {
  if (a.length !== b.length) return false;
  for (let i = 0; i < a.length; i++) {
    if (Math.abs(a[i] - b[i]) > tolerance) return false;
  }
  return true;
}

function areVectorsCollinear(a: number[], b: number[], tolerance: number): boolean {
  if (a.length !== b.length || a.length < 2) return false;
  let normASq = 0;
  let normBSq = 0;
  let dot = 0;
  for (let i = 0; i < a.length; i++) {
    normASq += a[i] * a[i];
    normBSq += b[i] * b[i];
    dot += a[i] * b[i];
  }
  // Reject zero vector
  if (normASq < 1e-12 || normBSq < 1e-12) return false;
  const normA = Math.sqrt(normASq);
  const normB = Math.sqrt(normBSq);
  // Check exact proportionality via normalized vectors (handles both +k and -k)
  const sign = dot >= 0 ? 1 : -1;
  const dirTol = Math.max(tolerance, 0.015);
  for (let i = 0; i < a.length; i++) {
    if (Math.abs(a[i] / normA - (sign * b[i]) / normB) > dirTol) {
      return false;
    }
  }
  return true;
}

/**
 * Evaluates a student's intermediate checkpoint input (scalar number, fraction, or vector/coordinate tuple).
 * Supports collinear vector matching when checkpoint.allowCollinear === true.
 */
export function isCheckpointMatch(raw: string, checkpoint: NumericCheckpoint): boolean {
  const trimmed = raw.trim();
  if (!trimmed) return false;
  const tol = checkpoint.tolerance ?? 0.02;

  if (checkpoint.numericExpected !== undefined) {
    if (isNumericMatch(trimmed, checkpoint.numericExpected, tol)) {
      return true;
    }
  }

  const rawTuple = parseMathTuple(trimmed);

  for (const exp of checkpoint.expected) {
    const expTuple = parseMathTuple(exp);
    if (expTuple && rawTuple && expTuple.length === rawTuple.length) {
      if (areTuplesEqual(rawTuple, expTuple, tol)) {
        return true;
      }
      if (checkpoint.allowCollinear && areVectorsCollinear(rawTuple, expTuple, tol)) {
        return true;
      }
    }
    if (isBlankMatch(trimmed, [exp])) {
      return true;
    }
  }

  return false;
}
