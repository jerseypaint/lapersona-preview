import { useEffect } from 'react';

interface SEOHeadProps {
  title?: string;
  description?: string;
  keywords?: string;
  canonical?: string;
  ogImage?: string;
  ogType?: string;
  twitterCard?: 'summary' | 'summary_large_image';
  structuredData?: object;
}

export function SEOHead({
  title = "FashionSense - Discover Luxury Fashion & Designer Brands",
  description = "Discover the world's best luxury fashion brands and designer pieces. Compare prices across top retailers, get AI-powered style recommendations, and find your perfect look.",
  keywords = "luxury fashion, designer brands, fashion marketplace, style recommendations, Gucci, Prada, Chanel, Louis Vuitton, fashion search, designer clothes, luxury shopping",
  canonical,
  ogImage = "/og-image.jpg",
  ogType = "website",
  twitterCard = "summary_large_image",
  structuredData
}: SEOHeadProps) {
  
  useEffect(() => {
    // Set title
    document.title = title;
    
    // Set meta tags
    const setMeta = (name: string, content: string, property?: boolean) => {
      const attr = property ? 'property' : 'name';
      let meta = document.querySelector(`meta[${attr}="${name}"]`) as HTMLMetaElement;
      if (!meta) {
        meta = document.createElement('meta');
        meta.setAttribute(attr, name);
        document.head.appendChild(meta);
      }
      meta.content = content;
    };

    // Set link tags
    const setLink = (rel: string, href: string) => {
      let link = document.querySelector(`link[rel="${rel}"]`) as HTMLLinkElement;
      if (!link) {
        link = document.createElement('link');
        link.rel = rel;
        document.head.appendChild(link);
      }
      link.href = href;
    };

    // Basic meta tags
    setMeta('description', description);
    setMeta('keywords', keywords);
    setMeta('robots', 'index, follow, max-image-preview:large, max-snippet:-1, max-video-preview:-1');
    setMeta('viewport', 'width=device-width, initial-scale=1');
    
    // Open Graph tags
    setMeta('og:title', title, true);
    setMeta('og:description', description, true);
    setMeta('og:type', ogType, true);
    setMeta('og:image', ogImage, true);
    setMeta('og:site_name', 'FashionSense', true);
    
    // Twitter tags
    setMeta('twitter:card', twitterCard);
    setMeta('twitter:title', title);
    setMeta('twitter:description', description);
    setMeta('twitter:image', ogImage);
    
    // Canonical URL
    if (canonical) {
      setLink('canonical', canonical);
    }
    
    // Structured data
    if (structuredData) {
      let script = document.querySelector('script[type="application/ld+json"]');
      if (!script) {
        script = document.createElement('script');
        script.type = 'application/ld+json';
        document.head.appendChild(script);
      }
      script.textContent = JSON.stringify(structuredData);
    }
    
  }, [title, description, keywords, canonical, ogImage, ogType, twitterCard, structuredData]);

  return null;
}

// SEO-optimized structured data generators
export const generateProductStructuredData = (product: any) => ({
  "@context": "https://schema.org/",
  "@type": "Product",
  "name": product.name,
  "description": product.description,
  "brand": {
    "@type": "Brand",
    "name": product.brand?.name
  },
  "category": product.category?.name,
  "image": product.images?.[0],
  "offers": product.retailers?.map((retailer: any) => ({
    "@type": "Offer",
    "price": retailer.price,
    "priceCurrency": "USD",
    "availability": "https://schema.org/InStock",
    "seller": {
      "@type": "Organization",
      "name": retailer.retailer?.name
    },
    "url": retailer.url
  })) || [],
  "aggregateRating": product.rating ? {
    "@type": "AggregateRating",
    "ratingValue": product.rating,
    "reviewCount": product.reviewCount || 1
  } : undefined
});

export const generateBreadcrumbStructuredData = (items: Array<{name: string, url: string}>) => ({
  "@context": "https://schema.org/",
  "@type": "BreadcrumbList",
  "itemListElement": items.map((item, index) => ({
    "@type": "ListItem",
    "position": index + 1,
    "name": item.name,
    "item": item.url
  }))
});

export const generateOrganizationStructuredData = () => ({
  "@context": "https://schema.org/",
  "@type": "Organization",
  "name": "FashionSense",
  "description": "The world's premier luxury fashion marketplace and style discovery platform",
  "url": "https://fashionsense.com",
  "logo": "https://fashionsense.com/logo.png",
  "sameAs": [
    "https://twitter.com/fashionsense",
    "https://instagram.com/fashionsense",
    "https://facebook.com/fashionsense"
  ],
  "contactPoint": {
    "@type": "ContactPoint",
    "contactType": "Customer Service",
    "email": "support@fashionsense.com"
  }
});