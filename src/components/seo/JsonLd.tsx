import { generatePersonJsonLd } from '@/lib/seo';

interface JsonLdProps {
  data?: Record<string, unknown>;
}

export function JsonLd({ data }: JsonLdProps) {
  const jsonLd = data || generatePersonJsonLd();

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
    />
  );
}
