import type { VisualSpec } from '../../types/course';
import { Plot2D } from './Plot2D';
import { Plot3D } from './Plot3D';

interface VisualRendererProps {
  visual: VisualSpec;
  step?: number;
  height?: number;
  dark?: boolean;
}

export function VisualRenderer({ visual, step = 99, height = 310, dark = false }: VisualRendererProps) {
  return (
    <figure className="space-y-2">
      {visual.dimension === '2d' ? (
        <Plot2D scene={visual.scene} step={step} height={height} />
      ) : (
        <Plot3D scene={visual.scene} step={step} height={height} dark={dark} />
      )}
      <figcaption className="text-xs text-muted-foreground leading-relaxed px-1">
        {visual.caption}
      </figcaption>
    </figure>
  );
}
