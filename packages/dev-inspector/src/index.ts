export interface InspectorPanel {
  id: string;
  label: string;
  render(): string;
}

export interface DevInspectorOptions {
  enabled?: boolean;
  panels?: InspectorPanel[];
  position?: 'top-right' | 'top-left' | 'bottom-right' | 'bottom-left';
  hotkey?: string;
}

export function createDevInspector(_options?: DevInspectorOptions): {
  mount(container: unknown): void;
  unmount(): void;
  addPanel(panel: InspectorPanel): void;
  removePanel(id: string): void;
} {
  throw new Error('Not implemented — Phase 2 migration pending');
}
