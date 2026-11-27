import { useEffect } from 'react';
import { CheckCircle2, Target } from 'lucide-react';
import type { LabMission } from '../../types/course';
import { evaluateLabMission, type LabParamValues } from '../../utils/labMission';
import { MathText } from '../MathText';

interface LabMissionBannerProps {
  mission?: LabMission;
  params: LabParamValues;
  completed?: boolean;
  onComplete?: (missionId: string) => void;
}

export function LabMissionBanner({
  mission,
  params,
  completed = false,
  onComplete,
}: LabMissionBannerProps) {
  const isSatisfiedNow = mission ? evaluateLabMission(mission, params) : false;

  useEffect(() => {
    if (mission && isSatisfiedNow && !completed && onComplete) {
      onComplete(mission.id);
    }
  }, [completed, isSatisfiedNow, mission, onComplete]);

  if (!mission) {
    return null;
  }

  const done = completed || isSatisfiedNow;

  return (
    <div
      className={`rounded-xl border px-3.5 py-2.5 text-xs flex items-start gap-2.5 transition-colors ${
        done
          ? 'border-emerald-400/70 bg-emerald-50/80 dark:border-emerald-700 dark:bg-emerald-950/40 text-emerald-900 dark:text-emerald-200'
          : 'border-amber-300/80 bg-amber-50/75 dark:border-amber-700/70 dark:bg-amber-950/30 text-foreground'
      }`}
    >
      {done ? (
        <CheckCircle2 className="h-4 w-4 text-emerald-600 dark:text-emerald-400 shrink-0 mt-0.5" />
      ) : (
        <Target className="h-4 w-4 text-amber-600 dark:text-amber-400 shrink-0 mt-0.5" />
      )}
      <div className="space-y-0.5 min-w-0">
        <div className="font-bold flex flex-wrap items-center gap-2">
          <span>Місія лабораторії: {mission.title}</span>
          {done && (
            <span className="rounded-full bg-emerald-600 px-2 py-0.5 text-[10px] font-semibold text-white">
              Виконано ✓
            </span>
          )}
        </div>
        <div className="leading-relaxed text-pretty opacity-90">
          <MathText
            text={
              done && mission.successMessage
                ? mission.successMessage
                : mission.description
            }
          />
        </div>
      </div>
    </div>
  );
}
