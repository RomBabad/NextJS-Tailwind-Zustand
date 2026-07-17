import { DEFAULTS_METADATA } from '@/shared/config/seo/constants';
import { MetadataProps } from '@/shared/config/seo/interface';

export function ClientMetadata({ title, description, canonical, noIndex }: MetadataProps) {
  const currentTitle = title ?? DEFAULTS_METADATA.title;

  return (
    // eslint-disable-next-line @next/next/no-head-element
    <head>
      <title>{`${currentTitle} — ${DEFAULTS_METADATA.siteName}`}</title>
      {description && <meta name="description" content={description} />}
      {canonical && <link rel="canonical" href={canonical} />}
      {noIndex && <meta name="robots" content="noindex,nofollow" />}
    </head>
  );
}
