export type ImageFormat = 'webp' | 'avif' | 'jpeg' | 'png';

export interface ImageTransform {
  width?: number;
  height?: number;
  fit?: 'contain' | 'cover' | 'fill' | 'crop';
  format?: ImageFormat;
  quality?: number;
}

export interface ImageProviderOptions {
  baseUrl: string;
  accountHash?: string;
  defaultFormat?: ImageFormat;
  defaultQuality?: number;
}

export interface ImageProvider {
  url(id: string, transform?: ImageTransform): string;
  srcSet(id: string, widths: number[], transform?: Omit<ImageTransform, 'width'>): string;
}

export function createImageProvider(_options: ImageProviderOptions): ImageProvider {
  throw new Error('Not implemented — Phase 2 migration pending');
}
