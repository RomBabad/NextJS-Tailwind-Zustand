import type { Metadata } from 'next';

export interface MetadataProps {
  title?: string;
  description?: string;
  noIndex?: boolean;
  canonical?: string;
  openGraph?: Partial<NonNullable<Metadata['openGraph']>>;
}
