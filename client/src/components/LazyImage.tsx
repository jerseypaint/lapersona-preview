import { useEffect, useRef, useState } from "react";
import { cn } from "@/lib/utils";

interface LazyImageProps extends React.ImgHTMLAttributes<HTMLImageElement> {
  src: string;
  alt: string;
  placeholder?: string;
  className?: string;
  wrapperClassName?: string;
  threshold?: number;
  rootMargin?: string;
  fadeIn?: boolean;
  aspectRatio?: string;
  srcSet?: string;
  sizes?: string;
  onLoad?: () => void;
  onError?: () => void;
  priority?: boolean;
}

export function LazyImage({
  src,
  alt,
  placeholder,
  className,
  wrapperClassName,
  threshold = 0.01,
  rootMargin = "50px",
  fadeIn = true,
  aspectRatio,
  srcSet,
  sizes,
  onLoad,
  onError,
  priority = false,
  ...props
}: LazyImageProps) {
  const [isLoaded, setIsLoaded] = useState(false);
  const [isInView, setIsInView] = useState(false);
  const [error, setError] = useState(false);
  const imgRef = useRef<HTMLImageElement>(null);
  const observerRef = useRef<IntersectionObserver | null>(null);

  // Generate WebP srcset if not provided
  const webpSrcSet = srcSet || generateSrcSet(src);
  
  // Preload priority images
  useEffect(() => {
    if (priority && !isLoaded) {
      const link = document.createElement("link");
      link.rel = "preload";
      link.as = "image";
      link.href = src;
      if (webpSrcSet) link.setAttribute("imagesrcset", webpSrcSet);
      if (sizes) link.setAttribute("imagesizes", sizes);
      document.head.appendChild(link);
    }
  }, [priority, src, webpSrcSet, sizes, isLoaded]);

  useEffect(() => {
    const element = imgRef.current;
    if (!element || priority) {
      setIsInView(true);
      return;
    }

    // Check if IntersectionObserver is supported
    if (!("IntersectionObserver" in window)) {
      setIsInView(true);
      return;
    }

    observerRef.current = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setIsInView(true);
            observerRef.current?.disconnect();
          }
        });
      },
      {
        threshold,
        rootMargin,
      }
    );

    observerRef.current.observe(element);

    return () => {
      observerRef.current?.disconnect();
    };
  }, [threshold, rootMargin, priority]);

  const handleLoad = () => {
    setIsLoaded(true);
    setError(false);
    onLoad?.();
  };

  const handleError = () => {
    setError(true);
    setIsLoaded(true);
    onError?.();
  };

  // Generate blur placeholder
  const blurDataUrl = placeholder || generateBlurPlaceholder();

  return (
    <div
      className={cn(
        "relative overflow-hidden",
        aspectRatio && `aspect-[${aspectRatio}]`,
        wrapperClassName
      )}
    >
      {/* Blur placeholder */}
      {!isLoaded && placeholder && (
        <div
          className="absolute inset-0 bg-gray-200 dark:bg-gray-800"
          style={{
            backgroundImage: `url(${blurDataUrl})`,
            backgroundSize: "cover",
            backgroundPosition: "center",
            filter: "blur(20px)",
            transform: "scale(1.1)",
          }}
        />
      )}

      {/* Skeleton loader */}
      {!isLoaded && !placeholder && (
        <div className="absolute inset-0 bg-gray-200 dark:bg-gray-800 animate-pulse" />
      )}

      {/* Main image */}
      <picture>
        {isInView && webpSrcSet && (
          <source
            type="image/webp"
            srcSet={webpSrcSet}
            sizes={sizes}
          />
        )}
        <img
          ref={imgRef}
          src={isInView ? src : undefined}
          alt={alt}
          className={cn(
            "w-full h-full object-cover",
            fadeIn && "transition-opacity duration-500",
            isLoaded ? "opacity-100" : "opacity-0",
            className
          )}
          onLoad={handleLoad}
          onError={handleError}
          loading={priority ? "eager" : "lazy"}
          decoding="async"
          {...props}
        />
      </picture>

      {/* Error state */}
      {error && (
        <div className="absolute inset-0 flex items-center justify-center bg-gray-100 dark:bg-gray-900">
          <div className="text-center text-gray-500 dark:text-gray-400">
            <svg
              className="w-12 h-12 mx-auto mb-2"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z"
              />
            </svg>
            <p className="text-sm">Failed to load image</p>
          </div>
        </div>
      )}
    </div>
  );
}

// Helper function to generate srcset for responsive images
function generateSrcSet(src: string): string {
  // Skip if it's an external URL or placeholder
  if (src.startsWith("http") || src.includes("placeholder")) {
    return "";
  }

  const sizes = [320, 640, 768, 1024, 1280, 1536];
  const srcSetArray = sizes.map((size) => {
    // This assumes your image server supports size parameters
    const url = src.replace(/(\.\w+)$/, `_${size}w$1`);
    return `${url} ${size}w`;
  });

  return srcSetArray.join(", ");
}

// Helper function to generate blur placeholder
function generateBlurPlaceholder(): string {
  // Generate a simple SVG blur placeholder
  const svg = `
    <svg width="20" height="20" xmlns="http://www.w3.org/2000/svg">
      <rect width="20" height="20" fill="#e5e7eb"/>
    </svg>
  `;
  return `data:image/svg+xml;base64,${btoa(svg)}`;
}

// Export a preload function for critical images
export function preloadImage(src: string, srcSet?: string): void {
  const link = document.createElement("link");
  link.rel = "preload";
  link.as = "image";
  link.href = src;
  if (srcSet) {
    link.setAttribute("imagesrcset", srcSet);
  }
  document.head.appendChild(link);
}

// Export intersection observer hook for custom use cases
export function useIntersectionObserver(
  elementRef: React.RefObject<Element>,
  {
    threshold = 0,
    root = null,
    rootMargin = "0px",
    freezeOnceVisible = false,
  }: IntersectionObserverInit & { freezeOnceVisible?: boolean } = {}
): IntersectionObserverEntry | undefined {
  const [entry, setEntry] = useState<IntersectionObserverEntry>();

  const frozen = entry?.isIntersecting && freezeOnceVisible;

  const updateEntry = ([entry]: IntersectionObserverEntry[]): void => {
    setEntry(entry);
  };

  useEffect(() => {
    const node = elementRef?.current;
    const hasIOSupport = !!window.IntersectionObserver;

    if (!hasIOSupport || frozen || !node) return;

    const observerParams = { threshold, root, rootMargin };
    const observer = new IntersectionObserver(updateEntry, observerParams);

    observer.observe(node);

    return () => observer.disconnect();
  }, [elementRef, threshold, root, rootMargin, frozen]);

  return entry;
}