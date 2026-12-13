import type { Metadata } from 'next';
import { siteConfig } from '@/config/site';

interface SEOProps {
  title?: string;
  description?: string;
  image?: string;
  url?: string;
}

export function generateSEO({
  title,
  description,
  image,
  url,
}: SEOProps = {}): Metadata {
  const pageTitle = title ? `${title} | ${siteConfig.name}` : siteConfig.title;
  const pageDescription = description || siteConfig.description;
  const pageImage = image || siteConfig.ogImage;
  const pageUrl = url || siteConfig.url;

  return {
    metadataBase: new URL(pageUrl),
    title: pageTitle,
    description: pageDescription,
    openGraph: {
      type: 'website',
      locale: 'en_US',
      url: pageUrl,
      siteName: siteConfig.name,
      title: pageTitle,
      description: pageDescription,
      images: [
        {
          url: pageImage,
          width: 1200,
          height: 630,
          alt: `${siteConfig.name} - ${siteConfig.title}`,
        },
      ],
    },
    twitter: {
      card: 'summary_large_image',
      title: pageTitle,
      description: pageDescription,
      images: [pageImage],
    },
    robots: {
      index: true,
      follow: true,
      googleBot: {
        index: true,
        follow: true,
        'max-video-preview': -1,
        'max-image-preview': 'large',
        'max-snippet': -1,
      },
    },
  };
}

export function generatePersonJsonLd() {
  return {
    '@context': 'https://schema.org',
    '@type': 'Person',
    name: siteConfig.name,
    url: siteConfig.url,
    jobTitle: siteConfig.title,
    description: siteConfig.description,
    image: new URL(siteConfig.ogImage, siteConfig.url).toString(),
    sameAs: [siteConfig.github, siteConfig.linkedin],
    knowsAbout: [
      'Full-Stack Development',
      'Frontend Development',
      'Backend Development',
      'React',
      'Node.js',
      'Python',
      'Artificial Intelligence',
      'Large Language Models',
      'PostgreSQL',
    ],
  };
}
