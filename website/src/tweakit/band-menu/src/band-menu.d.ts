export interface BandMenuOptions {
  onSelect?: (event: { index: number; label: string }) => void;
  onOpenChange?: (event: { open: boolean }) => void;
  [key: string]: unknown;
}

export interface BandMenuState {
  configuration: Record<string, unknown>;
  open: boolean;
  section: number;
  label: string;
  count: number;
  bandNumbers: string[];
  destroyed: boolean;
}

export interface BandMenuController {
  root: HTMLElement;
  ready: Promise<void>;
  update(next?: BandMenuOptions): void;
  open(): void;
  close(): void;
  select(index: number | string): void;
  back(): void;
  reset(): void;
  getState(): BandMenuState;
  destroy(): void;
}

export function mountBandMenu(host: Element, options?: BandMenuOptions): BandMenuController;
