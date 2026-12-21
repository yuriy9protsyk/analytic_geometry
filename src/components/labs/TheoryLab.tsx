import type { LabId, LabMission } from '../../types/course';
import { TheoryLab2D } from './TheoryLab2D';
import { TheoryLab3D } from './TheoryLab3D';
import { TheoryLabLection1 } from './TheoryLabLection1';
import { TheoryLabLection2 } from './TheoryLabLection2';
import { TheoryLabLection3 } from './TheoryLabLection3';
import { TheoryLabLection4 } from './TheoryLabLection4';
import { TheoryLabLection5 } from './TheoryLabLection5';
import { TheoryLabLection7 } from './TheoryLabLection7';
import { TheoryLabLection8 } from './TheoryLabLection8';
import { TheoryLabLection9 } from './TheoryLabLection9';
import { TheoryLabLection10 } from './TheoryLabLection10';
import { TheoryLabLection11 } from './TheoryLabLection11';
import { TheoryLabLection12 } from './TheoryLabLection12';
import { TheoryLabLection13 } from './TheoryLabLection13';
import { TheoryLabLection14 } from './TheoryLabLection14';

interface TheoryLabProps {
  labId: LabId;
  dark?: boolean;
  mission?: LabMission;
  missionCompleted?: boolean;
  onCompleteMission?: (missionId: string) => void;
}

export function TheoryLab({
  labId,
  dark = false,
  mission,
  missionCompleted = false,
  onCompleteMission,
}: TheoryLabProps) {
  const missionProps = { mission, missionCompleted, onCompleteMission };

  switch (labId) {
    case 'm1-line-forms':
    case 'm1-line-angle-dist':
    case 'm4-circle':
    case 'm4-ellipse':
    case 'm4-hyperbola':
    case 'm4-parabola':
    case 'm4-eccentricity':
      return <TheoryLab2D labId={labId} {...missionProps} />;
    case 'm11-matrix-ops-lab':
    case 'm11-matrix-mult-lab':
      return <TheoryLabLection1 labId={labId} {...missionProps} />;
    case 'm12-det-geom-lab':
    case 'm12-rank-echelon-lab':
      return <TheoryLabLection2 labId={labId} {...missionProps} />;
    case 'm13-cramer-2d-lab':
    case 'm13-gauss-kc-lab':
      return <TheoryLabLection3 labId={labId} {...missionProps} />;
    case 'm14-dot-proj-lab':
    case 'm14-cross-area-lab':
      return <TheoryLabLection4 labId={labId} {...missionProps} />;
    case 'm15-polar-ratio-lab':
    case 'm15-cyl-cone-lab':
      return <TheoryLabLection5 labId={labId} dark={dark} {...missionProps} />;
    case 'm16-plane-pencil-lab':
    case 'm16-plane-norm-dist-lab':
      return <TheoryLabLection7 labId={labId} dark={dark} {...missionProps} />;
    case 'm17-line-plane-lab':
    case 'm17-skew-lines-lab':
      return <TheoryLabLection8 labId={labId} dark={dark} {...missionProps} />;
    case 'm18-conic-ecc-lab':
    case 'm18-tangent-lab':
      return <TheoryLabLection9 labId={labId} {...missionProps} />;
    case 'm6-linear-comb-subspace':
    case 'm6-rotation-translation':
    case 'm6-euclidean-norm':
      return <TheoryLabLection10 labId={labId} {...missionProps} />;
    case 'm7-eigen-2d':
    case 'm7-orth-sym-lab':
      return <TheoryLabLection11 labId={labId} {...missionProps} />;
    case 'm8-quad-form-lab':
    case 'm8-conic-reduction-lab':
      return <TheoryLabLection12 labId={labId} {...missionProps} />;
    case 'm9-17-surfaces-atlas':
    case 'm9-surface-reduction-lab':
      return <TheoryLabLection13 labId={labId} dark={dark} {...missionProps} />;
    case 'm10-central-quadrics-sections':
    case 'm10-paraboloids-sections':
      return <TheoryLabLection14 labId={labId} dark={dark} {...missionProps} />;
    default:
      return <TheoryLab3D labId={labId} dark={dark} {...missionProps} />;
  }
}
