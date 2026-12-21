import type { ModuleId, ReviewCapsuleItem, UserProgress } from '../types/course';

const STORAGE_KEY = 'analytic-geometry-trainer-v1';

const ALL_MODULE_IDS: ModuleId[] = [
  'mod0',
  'mod1',
  'mod2',
  'mod3',
  'mod4',
  'mod5',
  'mod11',
  'mod12',
  'mod13',
  'mod14',
  'mod15',
  'mod16',
  'mod17',
  'mod18',
  'mod6',
  'mod7',
  'mod8',
  'mod9',
  'mod10',
];

const MODULE_ID_SET = new Set<string>(ALL_MODULE_IDS);

function isModuleIdString(val: unknown): val is ModuleId {
  return typeof val === 'string' && MODULE_ID_SET.has(val);
}

export function createDefaultProgress(): UserProgress {
  return {
    theme: 'light',
    theoryRead: {
      mod0: false,
      mod1: false,
      mod2: false,
      mod3: false,
      mod4: false,
      mod5: false,
      mod11: false,
      mod12: false,
      mod13: false,
      mod14: false,
      mod15: false,
      mod16: false,
      mod17: false,
      mod18: false,
      mod6: false,
      mod7: false,
      mod8: false,
      mod9: false,
      mod10: false,
    },
    completedExamples: {},
    assistedExamples: {},
    completedLabMissions: {},
    passedEntryChecks: {},
    reviewCapsule: {},
    variantCursor: {},
    quizResults: {},
  };
}

export const DEFAULT_PROGRESS: UserProgress = createDefaultProgress();

function isRecord(value: unknown): value is Record<string, unknown> {
  return typeof value === 'object' && value !== null && !Array.isArray(value);
}

function parseBoolRecord(raw: unknown): Record<string, boolean> {
  const out: Record<string, boolean> = {};
  if (isRecord(raw)) {
    for (const [key, val] of Object.entries(raw)) {
      if (val === true) {
        out[key] = true;
      }
    }
  }
  return out;
}

function parseNumberRecord(raw: unknown): Record<string, number> {
  const out: Record<string, number> = {};
  if (isRecord(raw)) {
    for (const [key, val] of Object.entries(raw)) {
      if (typeof val === 'number' && Number.isFinite(val) && val >= 0) {
        out[key] = Math.floor(val);
      }
    }
  }
  return out;
}

function parseReviewCapsule(raw: unknown): Record<string, ReviewCapsuleItem> {
  const out: Record<string, ReviewCapsuleItem> = {};
  if (isRecord(raw)) {
    for (const [key, val] of Object.entries(raw)) {
      if (
        isRecord(val) &&
        typeof val.questionId === 'string' &&
        typeof val.quizKey === 'string' &&
        isModuleIdString(val.moduleId) &&
        typeof val.addedAtModulesDone === 'number' &&
        typeof val.addedAt === 'number'
      ) {
        out[key] = {
          questionId: val.questionId,
          quizKey: val.quizKey,
          moduleId: val.moduleId,
          addedAtModulesDone: val.addedAtModulesDone,
          addedAt: val.addedAt,
        };
      }
    }
  }
  return out;
}

export function loadProgress(): { progress: UserProgress; error: string | null } {
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) {
      return { progress: createDefaultProgress(), error: null };
    }
    const parsed: unknown = JSON.parse(raw);
    if (!isRecord(parsed)) {
      return { progress: createDefaultProgress(), error: null };
    }

    const theme = parsed.theme === 'dark' ? 'dark' : 'light';
    const rawTheory = isRecord(parsed.theoryRead) ? parsed.theoryRead : {};
    const theoryRead = createDefaultProgress().theoryRead;
    for (const id of ALL_MODULE_IDS) {
      theoryRead[id] = rawTheory[id] === true;
    }

    // Backwards-compatible migration: existing completedExamples without assistedExamples are treated as clean
    const completedExamples = parseBoolRecord(parsed.completedExamples);
    const assistedExamples = parseBoolRecord(parsed.assistedExamples);
    const completedLabMissions = parseBoolRecord(parsed.completedLabMissions);
    const passedEntryChecks = parseBoolRecord(parsed.passedEntryChecks);
    const reviewCapsule = parseReviewCapsule(parsed.reviewCapsule);
    const variantCursor = parseNumberRecord(parsed.variantCursor);

    const quizResults: UserProgress['quizResults'] = {};
    if (isRecord(parsed.quizResults)) {
      for (const [key, val] of Object.entries(parsed.quizResults)) {
        if (isRecord(val) && typeof val.bestScore === 'number' && typeof val.total === 'number') {
          const answeredCorrect: Record<string, boolean> = {};
          if (isRecord(val.answeredCorrect)) {
            for (const [qId, ok] of Object.entries(val.answeredCorrect)) {
              if (typeof ok === 'boolean') {
                answeredCorrect[qId] = ok;
              }
            }
          }
          const wrongIds = Array.isArray(val.wrongIds)
            ? val.wrongIds.filter((item): item is string => typeof item === 'string')
            : [];
          quizResults[key] = {
            bestScore: val.bestScore,
            total: val.total,
            answeredCorrect,
            wrongIds,
          };
        }
      }
    }

    return {
      progress: {
        theme,
        theoryRead,
        completedExamples,
        assistedExamples,
        completedLabMissions,
        passedEntryChecks,
        reviewCapsule,
        variantCursor,
        quizResults,
      },
      error: null,
    };
  } catch (err) {
    const message = err instanceof Error ? err.message : 'Помилка читання збереженого прогресу';
    return { progress: createDefaultProgress(), error: message };
  }
}

export function saveProgress(progress: UserProgress): string | null {
  try {
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(progress));
    return null;
  } catch (err) {
    return err instanceof Error ? err.message : 'Не вдалося зберегти прогрес у браузері';
  }
}

export function clearStoredProgress(): string | null {
  try {
    window.localStorage.removeItem(STORAGE_KEY);
    return null;
  } catch (err) {
    return err instanceof Error ? err.message : 'Не вдалося очистити дані прогресу';
  }
}
