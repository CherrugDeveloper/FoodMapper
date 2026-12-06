export interface ImageMetadata {
  foodId: string;
  foodName: string;
  imageUrl: string;
  photographer: string;
  photographerLink: string;
  unsplashLink: string;
  downloadEndpoint: string;
  attribution: string;
}

export interface FoodImagesMetadata {
  generatedAt: string;
  totalImages: number;
  downloadEndpoint: string;
  foods: Record<string, ImageMetadata>;
}

// Cached metadata - populated once and reused
let cachedMetadata: FoodImagesMetadata | null = null;
let metadataLoadingPromise: Promise<void> | null = null;

// Load metadata from JSON file - client-side only, loads once
export const loadImageMetadata = async (): Promise<FoodImagesMetadata> => {
  if (cachedMetadata) {
    return cachedMetadata;
  }

  // Prevent multiple simultaneous loads
  if (metadataLoadingPromise) {
    await metadataLoadingPromise;
    return cachedMetadata || {
      generatedAt: '',
      totalImages: 0,
      downloadEndpoint: '',
      foods: {}
    };
  }

  metadataLoadingPromise = (async () => {
    if (typeof window === 'undefined') {
      cachedMetadata = {
        generatedAt: '',
        totalImages: 0,
        downloadEndpoint: '',
        foods: {}
      };
      return;
    }

    try {
      const response = await fetch('/food-images-metadata.json');
      if (response.ok) {
        cachedMetadata = await response.json();
      } else {
        cachedMetadata = {
          generatedAt: '',
          totalImages: 0,
          downloadEndpoint: '',
          foods: {}
        };
      }
    } catch {
      cachedMetadata = {
        generatedAt: '',
        totalImages: 0,
        downloadEndpoint: '',
        foods: {}
      };
    }
  })();

  await metadataLoadingPromise;
  metadataLoadingPromise = null;
  
  return cachedMetadata || {
    generatedAt: '',
    totalImages: 0,
    downloadEndpoint: '',
    foods: {}
  };
};

// Get metadata for a specific food ID (synchronous version)
// Returns the attribution string directly - use after calling ensureMetadataLoaded()
export const getImageAttribution = (foodId: string): string => {
  if (!cachedMetadata) {
    return '';
  }
  const meta = cachedMetadata.foods[foodId];
  return meta?.attribution || '';
};

// Initialize metadata loading (call once in a top-level component)
let metadataInitialized = false;
export const ensureMetadataLoaded = async (): Promise<void> => {
  if (metadataInitialized) return;
  await loadImageMetadata();
  metadataInitialized = true;
};

// Get metadata for a specific food ID
export const getImageMetadata = async (foodId: string): Promise<ImageMetadata | null> => {
  await ensureMetadataLoaded();
  return cachedMetadata?.foods[foodId] || null;
};

// Format attribution for display (returns HTML string)
export const formatAttribution = (metadata: ImageMetadata | null): string => {
  if (!metadata) return '';
  return metadata.attribution;
};