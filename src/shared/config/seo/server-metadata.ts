import { DEFAULTS_METADATA } from './constants';
import { MetadataProps } from './interface';

import type { Metadata } from 'next';

export function serverMetadata(
  input: MetadataProps = {},
  prefix: string = ` — ${DEFAULTS_METADATA.siteName}`
): Metadata {
  const currentTitle = input.title ?? DEFAULTS_METADATA.title;

  return {
    title: {
      default: `${currentTitle}${prefix}`,
      template: `%s${prefix}`,
    },
    description: input.description ?? DEFAULTS_METADATA.description,
    robots: input.noIndex ? { index: false, follow: false } : undefined,
    alternates: input.canonical ? { canonical: input.canonical } : undefined,
    openGraph: {
      title: currentTitle,
      description: input.description ?? DEFAULTS_METADATA.description,
      siteName: DEFAULTS_METADATA.siteName,
      type: 'website',
      ...input.openGraph,
    },
  };
}
