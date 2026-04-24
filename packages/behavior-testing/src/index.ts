export interface BehaviorContract {
  name: string;
  description: string;
  scope: string;
}

export interface LayoutContract extends BehaviorContract {
  elements: Array<{
    selector: string;
    role?: string;
    required: boolean;
  }>;
}

export interface URLContract extends BehaviorContract {
  path: string;
  expectedStatus: number;
  redirectsTo?: string;
}

export interface BehaviorSuiteOptions {
  baseURL: string;
  contracts: BehaviorContract[];
  timeout?: number;
}

export interface BehaviorResult {
  contract: string;
  passed: boolean;
  error?: string;
  duration: number;
}

export function runBehaviorSuite(
  _options: BehaviorSuiteOptions,
): Promise<BehaviorResult[]> {
  throw new Error('Not implemented — Phase 2 migration pending');
}

export function checkLayoutContract(
  _contract: LayoutContract,
  _page: unknown,
): Promise<BehaviorResult> {
  throw new Error('Not implemented — Phase 2 migration pending');
}

export function checkURLContract(
  _contract: URLContract,
  _page: unknown,
): Promise<BehaviorResult> {
  throw new Error('Not implemented — Phase 2 migration pending');
}
