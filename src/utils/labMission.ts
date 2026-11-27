import type { LabMission } from '../types/course';

export type LabParamValues = Record<string, number | string>;

/**
 * Evaluates a LabMission against the current live slider/mode parameters of an interactive lab.
 * Supports declarative per-parameter `conditions`, custom relational `check`, or both together.
 */
export function evaluateLabMission(mission: LabMission, params: LabParamValues): boolean {
  const hasConditions = Boolean(mission.conditions && Object.keys(mission.conditions).length > 0);
  const hasCheck = typeof mission.check === 'function';
  if (!hasConditions && !hasCheck) {
    return false;
  }

  if (mission.conditions) {
    for (const [key, cond] of Object.entries(mission.conditions)) {
      const val = params[key];
      if (val === undefined) return false;

      if (cond.modeEquals !== undefined) {
        if (String(val) !== cond.modeEquals) return false;
      }

      if (cond.equals !== undefined) {
        if (typeof val !== 'number') return false;
        const tol = cond.tolerance ?? 1e-4;
        if (Math.abs(val - cond.equals) > tol) return false;
      }

      if (cond.min !== undefined) {
        if (typeof val !== 'number' || val < cond.min - 1e-6) return false;
      }

      if (cond.max !== undefined) {
        if (typeof val !== 'number' || val > cond.max + 1e-6) return false;
      }
    }
  }

  if (mission.check) {
    return mission.check(params);
  }

  return true;
}
