export const generateMetadata = (
  title: string,
  description: string,
  url?: string,
  image?: string
) => {
  return {
    title,
    description,
    openGraph: {
      title,
      description,
      url,
      images: image ? [{ url: image }] : [],
    },
    twitter: {
      card: 'summary_large_image',
      title,
      description,
      images: image ? [image] : [],
    },
  };
};

export const generateSchemaMicrodata = (
  type: 'Organization' | 'LocalBusiness' | 'Product',
  data: Record<string, any>
) => {
  return {
    '@context': 'https://schema.org',
    '@type': type,
    ...data,
  };
};
