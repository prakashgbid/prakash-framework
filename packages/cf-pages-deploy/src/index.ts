export interface CFPagesConfig {
  projectName: string;
  productionBranch: string;
  buildCommand: string;
  buildOutputDirectory: string;
  environmentVariables?: Record<string, string>;
  compatibilityDate?: string;
}

export interface DeployResult {
  id: string;
  url: string;
  environment: 'preview' | 'production';
  status: 'success' | 'failure' | 'building';
  createdAt: string;
}

export function generateWranglerConfig(_config: CFPagesConfig): string {
  throw new Error('Not implemented — Phase 3 migration pending');
}

export function deployToPages(
  _config: CFPagesConfig,
  _apiToken: string,
): Promise<DeployResult> {
  throw new Error('Not implemented — Phase 3 migration pending');
}
