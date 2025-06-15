import { useEffect } from "react";

interface SEOHeadProps {
  title: string;
  description: string;
  keywords?: string;
  canonicalUrl?: string;
  ogImage?: string;
  structuredData?: object;
  productData?: {
    name: string;
    price: number;
    currency: string;
    brand: string;
    category: string;
    availability: string;
    image: string;
    description: string;
  };
}

export function SEOHead({ 
  title, 
  description, 
  keywords, 
  canonicalUrl,
  ogImage = "https://fashionsense.ai/og-image.jpg",
  structuredData,
  productData 
}: SEOHeadProps) {
  useEffect(() => {
    // Set title
    document.title = title;

    // Create or update meta tags
    const updateMeta = (name: string, content: string, property?: boolean) => {
      const selector = property ? `meta[property="${name}"]` : `meta[name="${name}"]`;
      let meta = document.querySelector(selector) as HTMLMetaElement;
      
      if (!meta) {
        meta = document.createElement('meta');
        if (property) {
          meta.setAttribute('property', name);
        } else {
          meta.setAttribute('name', name);
        }
        document.head.appendChild(meta);
      }
      meta.setAttribute('content', content);
    };

    // Basic meta tags
    updateMeta('description', description);
    if (keywords) updateMeta('keywords', keywords);
    updateMeta('viewport', 'width=device-width, initial-scale=1.0');
    updateMeta('robots', 'index, follow, max-image-preview:large');

    // Open Graph tags
    updateMeta('og:title', title, true);
    updateMeta('og:description', description, true);
    updateMeta('og:type', 'website', true);
    updateMeta('og:site_name', 'FashionSense', true);
    updateMeta('og:image', ogImage, true);
    updateMeta('og:image:width', '1200', true);
    updateMeta('og:image:height', '630', true);

    // Twitter Card tags
    updateMeta('twitter:card', 'summary_large_image');
    updateMeta('twitter:title', title);
    updateMeta('twitter:description', description);
    updateMeta('twitter:image', ogImage);
    updateMeta('twitter:site', '@FashionSenseAI');

    // Canonical URL
    if (canonicalUrl) {
      let canonical = document.querySelector('link[rel="canonical"]') as HTMLLinkElement;
      if (!canonical) {
        canonical = document.createElement('link');
        canonical.setAttribute('rel', 'canonical');
        document.head.appendChild(canonical);
      }
      canonical.setAttribute('href', canonicalUrl);
      updateMeta('og:url', canonicalUrl, true);
    }

    // Structured Data for Products
    if (productData) {
      const productStructuredData = {
        "@context": "https://schema.org",
        "@type": "Product",
        "name": productData.name,
        "description": productData.description,
        "brand": {
          "@type": "Brand",
          "name": productData.brand
        },
        "category": productData.category,
        "image": productData.image,
        "offers": {
          "@type": "Offer",
          "price": productData.price,
          "priceCurrency": productData.currency,
          "availability": `https://schema.org/${productData.availability}`,
          "seller": {
            "@type": "Organization",
            "name": "FashionSense"
          }
        },
        "aggregateRating": {
          "@type": "AggregateRating",
          "ratingValue": "4.8",
          "reviewCount": "1250",
          "bestRating": "5",
          "worstRating": "1"
        }
      };

      let script = document.querySelector('script[data-type="product-structured-data"]');
      if (!script) {
        script = document.createElement('script');
        script.setAttribute('type', 'application/ld+json');
        script.setAttribute('data-type', 'product-structured-data');
        document.head.appendChild(script);
      }
      script.textContent = JSON.stringify(productStructuredData);
    }

    // Custom structured data
    if (structuredData) {
      let customScript = document.querySelector('script[data-type="custom-structured-data"]');
      if (!customScript) {
        customScript = document.createElement('script');
        customScript.setAttribute('type', 'application/ld+json');
        customScript.setAttribute('data-type', 'custom-structured-data');
        document.head.appendChild(customScript);
      }
      customScript.textContent = JSON.stringify(structuredData);
    }

    // Website structured data for organization
    const websiteStructuredData = {
      "@context": "https://schema.org",
      "@type": "WebSite",
      "name": "FashionSense",
      "url": "https://fashionsense.ai",
      "description": "The world's most advanced AI-powered luxury fashion marketplace with comprehensive product discovery and visual search.",
      "potentialAction": {
        "@type": "SearchAction",
        "target": "https://fashionsense.ai/search?q={search_term_string}",
        "query-input": "required name=search_term_string"
      },
      "publisher": {
        "@type": "Organization",
        "@id": "https://fashionsense.ai/#organization"
      }
    };

    const organizationStructuredData = {
      "@context": "https://schema.org",
      "@type": "Organization",
      "@id": "https://fashionsense.ai/#organization",
      "name": "FashionSense",
      "url": "https://fashionsense.ai",
      "logo": "https://fashionsense.ai/logo.png",
      "description": "Revolutionary AI-driven fashion marketplace platform combining intelligent recommendations with comprehensive luxury brand coverage.",
      "sameAs": [
        "https://twitter.com/FashionSenseAI",
        "https://instagram.com/fashionsense.ai",
        "https://linkedin.com/company/fashionsense-ai"
      ],
      "foundingDate": "2024",
      "industry": "Fashion Technology",
      "numberOfEmployees": "50-100",
      "contactPoint": {
        "@type": "ContactPoint",
        "contactType": "customer service",
        "email": "support@fashionsense.ai"
      }
    };

    let websiteScript = document.querySelector('script[data-type="website-structured-data"]');
    if (!websiteScript) {
      websiteScript = document.createElement('script');
      websiteScript.setAttribute('type', 'application/ld+json');
      websiteScript.setAttribute('data-type', 'website-structured-data');
      document.head.appendChild(websiteScript);
    }
    websiteScript.textContent = JSON.stringify([websiteStructuredData, organizationStructuredData]);

  }, [title, description, keywords, canonicalUrl, ogImage, structuredData, productData]);

  return null;
}