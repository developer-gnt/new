/**
 * Utility functions for validating, normalizing, and rendering avatar and profile photo URLs.
 */

export function isValidAvatarUrl(url?: string | null): boolean {
  if (!url || typeof url !== 'string') return false;
  const trimmed = url.trim();
  if (
    !trimmed ||
    trimmed === '/' ||
    trimmed === 'null' ||
    trimmed === 'undefined' ||
    trimmed === '/null' ||
    trimmed === '/undefined'
  ) {
    return false;
  }

  // Disallow mobile device local paths and provider schemes that cannot load on the web
  if (
    trimmed.startsWith('file://') ||
    trimmed.startsWith('content://') ||
    trimmed.startsWith('ph://') ||
    trimmed.startsWith('blob:null') ||
    trimmed.startsWith('[object') ||
    trimmed.includes('undefined') ||
    trimmed.includes('null')
  ) {
    return false;
  }

  // Allow valid web protocols, data URLs, blobs, and server relative paths
  if (
    trimmed.startsWith('http://') ||
    trimmed.startsWith('https://') ||
    trimmed.startsWith('data:image/') ||
    trimmed.startsWith('blob:') ||
    trimmed.startsWith('/uploads/') ||
    trimmed.startsWith('uploads/')
  ) {
    return true;
  }

  // Relative path with image extension
  if (trimmed.startsWith('/') && /\.(jpg|jpeg|png|webp|svg|gif|avif)(\?.*)?$/i.test(trimmed)) {
    return true;
  }

  return false;
}

export function getValidAvatarUrl(url?: string | null): string | null {
  if (!isValidAvatarUrl(url)) return null;
  const trimmed = (url as string).trim();

  // Normalize relative uploads path
  if (trimmed.startsWith('uploads/')) {
    return `/${trimmed}`;
  }

  return trimmed;
}

export function getInitials(name?: string, fallback = 'U'): string {
  if (!name) return fallback;
  const parts = name
    .trim()
    .split(/\s+/)
    .filter(Boolean);
  if (parts.length === 0) return fallback;
  if (parts.length === 1) {
    const single = parts[0];
    return single.length > 0 ? single[0].toUpperCase() : fallback;
  }
  return (parts[0][0] + parts[parts.length - 1][0]).toUpperCase();
}

/**
 * Reads an image file and resizes/compresses it to a compact Data URL
 * suitable for profile avatars and backend persistence.
 */
export function readAndCompressAvatarFile(file: File, maxSize = 512): Promise<string> {
  return new Promise((resolve, reject) => {
    if (!file.type.startsWith('image/')) {
      reject(new Error('Please select a valid image file.'));
      return;
    }
    if (file.size > 10 * 1024 * 1024) {
      reject(new Error('Image size must be under 10 MB.'));
      return;
    }

    const reader = new FileReader();
    reader.onerror = () => reject(new Error('Failed to read image file.'));
    reader.onload = () => {
      const dataUrl = reader.result as string;
      if (!dataUrl) {
        reject(new Error('Empty image data.'));
        return;
      }

      const img = new Image();
      img.onerror = () => resolve(dataUrl);
      img.onload = () => {
        try {
          const scale = Math.min(1, maxSize / Math.max(img.width, img.height));
          const width = Math.max(1, Math.round(img.width * scale));
          const height = Math.max(1, Math.round(img.height * scale));
          const canvas = document.createElement('canvas');
          canvas.width = width;
          canvas.height = height;
          const ctx = canvas.getContext('2d');
          if (!ctx) {
            resolve(dataUrl);
            return;
          }
          ctx.drawImage(img, 0, 0, width, height);
          const outputType = file.type === 'image/png' ? 'image/png' : 'image/jpeg';
          const compressed = canvas.toDataURL(outputType, 0.85);
          resolve(compressed || dataUrl);
        } catch {
          resolve(dataUrl);
        }
      };
      img.src = dataUrl;
    };
    reader.readAsDataURL(file);
  });
}
