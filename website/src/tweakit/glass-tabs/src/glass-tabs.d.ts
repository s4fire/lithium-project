export interface GlassTabsOptions {
  tabCount?: number;
  tab1?: string;
  tab2?: string;
  tab3?: string;
  tab4?: string;
  tab5?: string;
  tab6?: string;
  tabWidth?: number;
  height?: number;
  fontSize?: number;
  thickness?: number;
  refraction?: number;
  magnify?: number;
  labelColor?: string;
  speed?: number;
  stretch?: number;
  onChange?: (index: number, name: string) => void;
  [key: string]: unknown;
}

export interface GlassTabsState {
  ready: boolean;
  selected: number;
  selectedLabel: string;
  tabCount: number;
  moving: boolean;
  stretch: number;
  peakStretch: number;
  lensX: number;
  refraction: "bend" | "blur";
  configuration: Record<string, unknown>;
}

export interface GlassTabsController {
  root: HTMLElement;
  readonly button: HTMLButtonElement | undefined;
  ready: Promise<void>;
  update(patch?: GlassTabsOptions): void;
  select(index: number): boolean;
  reset(): void;
  getState(): GlassTabsState;
  destroy(): void;
}

export function mountGlassTabs(host: Element, options?: GlassTabsOptions): GlassTabsController;
