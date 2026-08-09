export type WCAGLevel = 'A' | 'AA' | 'AAA';
export type ImpactLevel = 'minor' | 'moderate' | 'serious' | 'critical';

export interface A11yViolation {
  id: string;
  description: string;
  impact: ImpactLevel;
  nodes: string[];
}

export interface A11yResult {
  url: string;
  violations: A11yViolation[];
  passed: number;
  incomplete: number;
}

export interface A11yOptions {
  level?: WCAGLevel;
  disableRules?: string[];
  runOnly?: string[];
}

export function runA11yCheck(
  _page: unknown,
  _options?: A11yOptions,
): Promise<A11yResult> {
  throw new Error('Not implemented — Phase 2 migration pending');
}

export function assertNoViolations(
  _result: A11yResult,
  _minImpact?: ImpactLevel,
): void {
  throw new Error('Not implemented — Phase 2 migration pending');
}
