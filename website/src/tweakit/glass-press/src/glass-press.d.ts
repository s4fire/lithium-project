export interface GlassPressOptions {
  schemaVersion?: number;
  label?: string;
  width?: number;
  height?: number;
  fontSize?: number;
  thickness?: number;
  refraction?: number;
  tintColor?: string;
  tintAmount?: number;
  labelColor?: string;
  swell?: number;
  squash?: number;
  wobble?: number;
  onPress?: () => void;
}
export interface GlassPressState {
  ready: boolean;
  hovering: boolean;
  pressed: boolean;
  presses: number;
  stretchX: number;
  stretchY: number;
  refraction: "bend" | "blur";
  configuration: Record<string, unknown>;
}
export interface GlassPressController {
  root: HTMLDivElement;
  button: HTMLButtonElement;
  ready: Promise<void>;
  update(options?: Partial<GlassPressOptions>): void;
  reset(): void;
  getState(): GlassPressState;
  destroy(): void;
}
export function mountGlassPress(host: HTMLElement, options?: GlassPressOptions): GlassPressController;
