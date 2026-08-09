export interface BuildTarget {
  name: string;
  command: string;
  outputs?: string[];
  dependsOn?: string[];
}

export interface BuildResult {
  target: string;
  success: boolean;
  duration: number;
  output?: string;
  error?: string;
}

export interface BuildRunnerOptions {
  targets: BuildTarget[];
  parallel?: boolean;
  cacheDir?: string;
  env?: Record<string, string>;
}

export function runBuild(_options: BuildRunnerOptions): Promise<BuildResult[]> {
  throw new Error('Not implemented — Phase 2 migration pending');
}
