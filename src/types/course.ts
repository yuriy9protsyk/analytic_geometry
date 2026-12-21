export type ModuleId = 'mod0' | 'mod1' | 'mod2' | 'mod3' | 'mod4' | 'mod5' | 'mod6' | 'mod7' | 'mod8' | 'mod9' | 'mod10' | 'mod11' | 'mod12' | 'mod13' | 'mod14' | 'mod15' | 'mod16' | 'mod17' | 'mod18';

export type NavSection = 'dashboard' | ModuleId | 'final-test' | 'review-capsule';

export type ModuleTab = 'theory' | 'examples' | 'quiz';

export type SubColor = 'blue' | 'emerald' | 'amber' | 'rose' | 'violet' | 'teal';

export type LabId =
  | 'm0-triple-product'
  | 'm1-line-forms'
  | 'm1-line-angle-dist'
  | 'm2-plane-normal-intercepts'
  | 'm2-two-planes'
  | 'm3-line-3d-planes'
  | 'm3-line-plane-angle'
  | 'm4-circle'
  | 'm4-ellipse'
  | 'm4-hyperbola'
  | 'm4-parabola'
  | 'm4-eccentricity'
  | 'm5-cylinders'
  | 'm5-revolution-cone-sphere'
  | 'm5-quadrics'
  | 'm6-linear-comb-subspace'
  | 'm6-rotation-translation'
  | 'm6-euclidean-norm'
  | 'm7-eigen-2d'
  | 'm7-orth-sym-lab'
  | 'm8-quad-form-lab'
  | 'm8-conic-reduction-lab'
  | 'm9-17-surfaces-atlas'
  | 'm9-surface-reduction-lab'
  | 'm10-central-quadrics-sections'
  | 'm10-paraboloids-sections'
  | 'm11-matrix-ops-lab'
  | 'm11-matrix-mult-lab'
  | 'm12-det-geom-lab'
  | 'm12-rank-echelon-lab'
  | 'm13-cramer-2d-lab'
  | 'm13-gauss-kc-lab'
  | 'm14-dot-proj-lab'
  | 'm14-cross-area-lab'
  | 'm15-polar-ratio-lab'
  | 'm15-cyl-cone-lab'
  | 'm16-plane-pencil-lab'
  | 'm16-plane-norm-dist-lab'
  | 'm17-line-plane-lab'
  | 'm17-skew-lines-lab'
  | 'm18-conic-ecc-lab'
  | 'm18-tangent-lab';

export type Visual2DScene =
  | {
      kind: '2d-line-normal';
      x0: number;
      y0: number;
      A: number;
      B: number;
      C: number;
      showNormalAtStep?: number;
      showLineAtStep?: number;
    }
  | {
      kind: '2d-line-two-points';
      x1: number;
      y1: number;
      x2: number;
      y2: number;
      aIntercept: number;
      bIntercept: number;
    }
  | {
      kind: '2d-two-lines';
      k1: number;
      b1: number;
      k2: number;
      b2: number;
      label1: string;
      label2: string;
      highlightPoint?: [number, number];
      showPerp?: boolean;
      angleLabel?: string;
    }
  | {
      kind: '2d-point-to-line';
      A: number;
      B: number;
      C: number;
      x0: number;
      y0: number;
      pointLabel: string;
      extraPoints?: { x: number; y: number; label: string }[];
      showTriangle?: boolean;
    }
  | {
      kind: '2d-circle';
      a: number;
      b: number;
      R: number;
      testPoint?: { x: number; y: number; label: string };
    }
  | {
      kind: '2d-ellipse';
      a: number;
      b: number;
      showDirectrices?: boolean;
    }
  | {
      kind: '2d-hyperbola';
      a: number;
      b: number;
      showConjugate?: boolean;
      showDirectrices?: boolean;
    }
  | {
      kind: '2d-parabola';
      p: number;
      highlightPoint?: { x: number; y: number; label: string };
    }
  | {
      kind: '2d-linear-basis';
      e1: [number, number];
      e2: [number, number];
      c1: number;
      c2: number;
      showParallelogram?: boolean;
      highlightFirstQuadrant?: boolean;
      targetLabel?: string;
    }
  | {
      kind: '2d-coord-transform';
      phiDeg: number;
      shiftA: number;
      shiftB: number;
      pointPrime: [number, number];
      showTriangle?: boolean;
    }
  | {
      kind: '2d-euclidean-vectors';
      x: [number, number];
      y: [number, number];
      normType?: 'l2' | 'linf';
      showSum?: boolean;
    }
  | {
      kind: '2d-linear-transform';
      matrix: [[number, number], [number, number]];
      testVec: [number, number];
      eigenVectors?: { vec: [number, number]; lambda: number; label: string }[];
      showUnitCircleImage?: boolean;
    }
  | {
      kind: '2d-conic-transform';
      curveType:
        | 'ellipse'
        | 'hyperbola'
        | 'parabola'
        | 'pair-intersecting'
        | 'pair-parallel'
        | 'point'
        | 'single-line';
      phiDeg: number;
      originInPrime: [number, number];
      a?: number;
      b?: number;
      p?: number;
      showIntermediateAxes?: boolean;
      showCanonicalAxes?: boolean;
      showFeatures?: boolean;
    };

export type Visual3DScene =
  | {
      kind: '3d-parallelepiped';
      a: [number, number, number];
      b: [number, number, number];
      c: [number, number, number];
      mode: 'parallelepiped' | 'pyramid' | 'coplanar';
      origin?: [number, number, number];
    }
  | {
      kind: '3d-plane-normal';
      A: number;
      B: number;
      C: number;
      D: number;
      point?: [number, number, number];
      pointLabel?: string;
      threePoints?: { pos: [number, number, number]; label: string }[];
      showIntercepts?: boolean;
    }
  | {
      kind: '3d-two-planes';
      p1: [number, number, number, number];
      p2: [number, number, number, number];
      showNormals?: boolean;
      parallelDistance?: { from: [number, number, number]; to: [number, number, number] };
    }
  | {
      kind: '3d-point-to-plane';
      A: number;
      B: number;
      C: number;
      D: number;
      point: [number, number, number];
      pointLabel: string;
    }
  | {
      kind: '3d-line';
      p0: [number, number, number];
      s: [number, number, number];
      p1?: [number, number, number];
      secondLine?: { p0: [number, number, number]; s: [number, number, number] };
      intersectingPlanes?: [[number, number, number, number], [number, number, number, number]];
    }
  | {
      kind: '3d-line-and-plane';
      plane: [number, number, number, number];
      lineP0: [number, number, number];
      lineS: [number, number, number];
      intersectionPoint?: [number, number, number];
    }
  | {
      kind: '3d-surface';
      surfaceType:
        | 'cyl-circular'
        | 'cyl-elliptic'
        | 'cyl-hyperbolic'
        | 'cyl-parabolic'
        | 'cone'
        | 'sphere'
        | 'ellipsoid'
        | 'hyperboloid-1'
        | 'hyperboloid-2'
        | 'paraboloid-elliptic'
        | 'paraboloid-hyperbolic'
        | 'pair-intersecting-planes'
        | 'pair-parallel-planes'
        | 'single-plane'
        | 'line-oz'
        | 'single-point';
      a?: number;
      b?: number;
      c?: number;
      p?: number;
      q?: number;
      R?: number;
      center?: [number, number, number];
      sliceZ?: number;
      showSlices?: boolean;
    }
  | {
      kind: '3d-quadric-transform';
      surfaceType:
        | 'cyl-parabolic'
        | 'ellipsoid'
        | 'hyperboloid-1'
        | 'cyl-elliptic'
        | 'paraboloid-elliptic'
        | 'pair-parallel-planes';
      Q: [[number, number, number], [number, number, number], [number, number, number]];
      origin: [number, number, number];
      a?: number;
      b?: number;
      c?: number;
      p?: number;
      showRotatedAxes?: boolean;
      showCanonicalAxes?: boolean;
    }
  | {
      kind: '3d-quadric-sections';
      surfaceType:
        | 'ellipsoid'
        | 'hyperboloid-1'
        | 'hyperboloid-2'
        | 'cone'
        | 'paraboloid-elliptic'
        | 'paraboloid-hyperbolic';
      a: number;
      b: number;
      c?: number;
      sliceZ?: number;
      showSlicePlane?: boolean;
    };

export type VisualSpec =
  | { dimension: '2d'; caption: string; scene: Visual2DScene }
  | { dimension: '3d'; caption: string; scene: Visual3DScene };

export interface TheoryFormula {
  id: string;
  label?: string;
  latex: string;
  note?: string;
}

export interface TheoryProperty {
  id: string;
  marker: string;
  text: string;
  highlight?: boolean;
}

export interface TheoryProof {
  title?: string;
  paragraphs: string[];
  formulas?: TheoryFormula[];
}

export interface LabMissionCondition {
  min?: number;
  max?: number;
  equals?: number;
  tolerance?: number;
  modeEquals?: string;
}

export interface LabMission {
  id: string;
  title: string;
  description: string;
  conditions?: Record<string, LabMissionCondition>;
  check?: (params: Record<string, number | string>) => boolean;
  successMessage?: string;
}

export interface TheoryBlock {
  id: string;
  number?: string;
  title: string;
  paragraphs: string[];
  formulas?: TheoryFormula[];
  properties?: TheoryProperty[];
  proof?: TheoryProof;
  interactiveLabId?: LabId;
  mission?: LabMission;
}

export interface CheatSheetItem {
  id: string;
  given: string;
  formulaLatex: string;
  tip: string;
  anchorId: string;
}

export interface GivenParam {
  id: string;
  symbolLatex: string;
  valueLatex: string;
  color: SubColor;
  label?: string;
}

export type SubstitutionSegment =
  | { id: string; kind: 'math'; latex: string }
  | { id: string; kind: 'text'; text: string }
  | { id: string; kind: 'colored'; latex: string; color: SubColor };

export type FillTemplateSegment =
  | { id: string; kind: 'math'; latex: string }
  | {
      id: string;
      kind: 'blank';
      blankId: string;
      placeholder: string;
      expected: string[];
      color?: SubColor;
      width?: 'sm' | 'md' | 'lg';
    };

export type StepInteraction =
  | {
      type: 'choice';
      options: { id: string; text: string }[];
      correctId: string;
    }
  | {
      type: 'fill';
      segments: FillTemplateSegment[];
    }
  | {
      type: 'numeric';
      label: string;
      expected: number;
      tolerance?: number;
      placeholder?: string;
      suffix?: string;
    };

export interface Step0Plan {
  prompt: string;
  options: { id: string; text: string }[];
  correctId: string;
  hint?: string;
  explanation: string;
}

export interface PredictVisualPrompt {
  prompt: string;
  options: { id: string; text: string }[];
  correctId: string;
  explanation?: string;
}

export interface ExampleStep {
  id: string;
  microGoal: string;
  prompt: string;
  interaction: StepInteraction;
  hint: string;
  why: string;
  substitutionDisplay?: SubstitutionSegment[];
  resultFormula: string;
  visualStep: number;
  predictVisual?: PredictVisualPrompt;
}

export interface InteractiveExample {
  id: string;
  subtopicId: string;
  subtopicTitle: string;
  level: 'basic' | 'practical';
  title: string;
  statement: string;
  givens: GivenParam[];
  step0Plan?: Step0Plan;
  steps: ExampleStep[];
  finalAnswer: string;
  visual: VisualSpec;
}

export interface QuizQuestionBase {
  id: string;
  moduleId: ModuleId;
  prompt: string;
  visual?: VisualSpec;
  explanation: string;
  theoryModuleId: ModuleId;
  theoryAnchorId: string;
  theoryLinkLabel: string;
}

export interface NumericCheckpoint {
  label: string;
  placeholder?: string;
  expected: string[];
  numericExpected?: number;
  tolerance?: number;
  allowCollinear?: boolean;
  methodErrorHint?: string;
}

export interface QuizChoiceVariant {
  variantId: string;
  prompt: string;
  options: { id: string; text: string }[];
  correctId: string;
  explanation: string;
  visual?: VisualSpec;
}

export interface QuizNumericVariant {
  variantId: string;
  prompt: string;
  inputLabel?: string;
  expected: number;
  tolerance?: number;
  placeholder?: string;
  formatHint?: string;
  checkpoint?: NumericCheckpoint;
  explanation: string;
  visual?: VisualSpec;
}

export interface QuizMatchingVariant {
  variantId: string;
  prompt: string;
  leftItems: { id: string; text: string }[];
  rightItems: { id: string; text: string }[];
  correctPairs: Record<string, string>;
  explanation: string;
  visual?: VisualSpec;
}

export interface QuizFindErrorVariant {
  variantId: string;
  prompt: string;
  problemText: string;
  solutionSteps: { id: string; stepNum: string; text: string }[];
  errorStepId: string;
  correction: string;
  explanation: string;
  visual?: VisualSpec;
}

export interface QuizChoiceQuestion extends QuizQuestionBase {
  type: 'choice';
  options: { id: string; text: string }[];
  correctId: string;
  variants?: QuizChoiceVariant[];
}

export interface QuizNumericQuestion extends QuizQuestionBase {
  type: 'numeric';
  inputLabel: string;
  expected: number;
  tolerance?: number;
  placeholder?: string;
  formatHint?: string;
  checkpoint?: NumericCheckpoint;
  variants?: QuizNumericVariant[];
}

export interface QuizMatchingQuestion extends QuizQuestionBase {
  type: 'matching';
  leftItems: { id: string; text: string }[];
  rightItems: { id: string; text: string }[];
  correctPairs: Record<string, string>;
  variants?: QuizMatchingVariant[];
}

export interface QuizFindErrorQuestion extends QuizQuestionBase {
  type: 'find-error';
  problemText: string;
  solutionSteps: { id: string; stepNum: string; text: string }[];
  errorStepId: string;
  correction: string;
  variants?: QuizFindErrorVariant[];
}

export type QuizQuestion =
  | QuizChoiceQuestion
  | QuizNumericQuestion
  | QuizMatchingQuestion
  | QuizFindErrorQuestion;

export interface EntryCheckQuestion {
  id: string;
  prompt: string;
  options: { id: string; text: string }[];
  correctId: string;
  explanation: string;
  recommendedModuleId?: ModuleId;
}

export interface CourseModule {
  id: ModuleId;
  code: string;
  shortTitle: string;
  title: string;
  subtitle: string;
  intro?: string;
  prerequisites?: ModuleId[];
  entryCheck?: EntryCheckQuestion[];
  theoryBlocks: TheoryBlock[];
  cheatSheet: CheatSheetItem[];
  examples: InteractiveExample[];
  quiz: QuizQuestion[];
}

export interface QuizProgressRecord {
  bestScore: number;
  total: number;
  answeredCorrect: Record<string, boolean>;
  wrongIds: string[];
}

export interface ReviewCapsuleItem {
  questionId: string;
  quizKey: string;
  moduleId: ModuleId;
  addedAtModulesDone: number;
  addedAt: number;
}

export interface UserProgress {
  theme: 'light' | 'dark';
  theoryRead: Record<ModuleId, boolean>;
  completedExamples: Record<string, boolean>;
  assistedExamples: Record<string, boolean>;
  completedLabMissions: Record<string, boolean>;
  passedEntryChecks: Record<string, boolean>;
  reviewCapsule: Record<string, ReviewCapsuleItem>;
  variantCursor: Record<string, number>;
  quizResults: Record<string, QuizProgressRecord>;
}
