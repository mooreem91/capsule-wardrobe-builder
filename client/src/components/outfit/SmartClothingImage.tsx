
import React, { useState, useRef, useEffect } from 'react';
import { cn } from "@/lib/utils";

interface ContentBounds {
  left: number;
  right: number;
  top: number;
  bottom: number;
  width: number;
  height: number;
}

interface SmartClothingImageProps {
  src: string;
  alt?: string;
  className?: string;
  style?: React.CSSProperties;
  enableAutoCrop?: boolean;
  threshold?: number;
}

const getContentBounds = (
  imgElement: HTMLImageElement,
  threshold: number = 250
): Promise<ContentBounds> => {
  return new Promise((resolve) => {
    const canvas = document.createElement('canvas');
    const ctx = canvas.getContext('2d');
    
    if (!ctx) {
      // Fallback if canvas context fails
      resolve({ left: 0, right: 0, top: 0, bottom: 0, width: 100, height: 100 });
      return;
    }

    canvas.width = imgElement.naturalWidth;
    canvas.height = imgElement.naturalHeight;
    
    ctx.drawImage(imgElement, 0, 0);
    const imageData = ctx.getImageData(0, 0, canvas.width, canvas.height);
    const data = imageData.data;
    
    let minX = canvas.width, minY = canvas.height;
    let maxX = 0, maxY = 0;
    
    for (let y = 0; y < canvas.height; y++) {
      for (let x = 0; x < canvas.width; x++) {
        const i = (y * canvas.width + x) * 4;
        const r = data[i], g = data[i + 1], b = data[i + 2];
        
        // If pixel is NOT white (meaning it's part of the item)
        if (r < threshold || g < threshold || b < threshold) {
          if (x < minX) minX = x;
          if (x > maxX) maxX = x;
          if (y < minY) minY = y;
          if (y > maxY) maxY = y;
        }
      }
    }
    
    // Safety check if image is purely white
    if (minX > maxX) {
       resolve({ left: 0, right: 0, top: 0, bottom: 0, width: 100, height: 100 });
       return;
    }

    resolve({
      left: (minX / canvas.width) * 100,
      right: ((canvas.width - maxX) / canvas.width) * 100,
      top: (minY / canvas.height) * 100,
      bottom: ((canvas.height - maxY) / canvas.height) * 100,
      width: ((maxX - minX) / canvas.width) * 100,
      height: ((maxY - minY) / canvas.height) * 100,
    });
  });
};

const removeWhiteBackground = (imgElement: HTMLImageElement, threshold: number = 250): Promise<string> => {
  return new Promise((resolve) => {
    const canvas = document.createElement('canvas');
    const ctx = canvas.getContext('2d');
    if (!ctx) {
      resolve(imgElement.src);
      return;
    }

    canvas.width = imgElement.naturalWidth;
    canvas.height = imgElement.naturalHeight;
    
    ctx.drawImage(imgElement, 0, 0);
    const imageData = ctx.getImageData(0, 0, canvas.width, canvas.height);
    const data = imageData.data;
    
    // Make white pixels transparent
    for (let i = 0; i < data.length; i += 4) {
      const r = data[i];
      const g = data[i + 1];
      const b = data[i + 2];
      
      if (r > threshold && g > threshold && b > threshold) {
        data[i + 3] = 0; // Set alpha to 0
      }
    }
    
    ctx.putImageData(imageData, 0, 0);
    resolve(canvas.toDataURL());
  });
};

export const SmartClothingImage: React.FC<SmartClothingImageProps> = ({
  src,
  alt = "clothing item",
  className,
  style,
  enableAutoCrop = true,
  threshold = 250,
}) => {
  const [processedSrc, setProcessedSrc] = useState<string | null>(null);
  const [bounds, setBounds] = useState<ContentBounds | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  
  useEffect(() => {
    let mounted = true;
    setIsLoading(true);

    const img = new Image();
    img.crossOrigin = 'anonymous';
    img.src = src;
    
    img.onload = async () => {
      if (!mounted) return;

      try {
        // Run both operations in parallel
        const [newSrc, detectedBounds] = await Promise.all([
          removeWhiteBackground(img, threshold),
          enableAutoCrop ? getContentBounds(img, threshold) : Promise.resolve(null)
        ]);

        if (mounted) {
          setProcessedSrc(newSrc);
          setBounds(detectedBounds);
          setIsLoading(false);
        }
      } catch (error) {
        console.error("Error processing image:", error);
        if (mounted) setIsLoading(false);
      }
    };

    img.onerror = () => {
      if (mounted) setIsLoading(false);
    };

    return () => { mounted = false; };
  }, [src, enableAutoCrop, threshold]);
  
  if (isLoading || !processedSrc) {
    return <div className={cn("animate-pulse bg-muted/10 rounded-lg w-full h-full", className)} />;
  }
  
  return (
    <img
      src={processedSrc}
      alt={alt}
      className={cn("transition-opacity duration-300", className)}
      style={{
        objectFit: 'contain',
        objectPosition: 'center',
        ...(bounds && enableAutoCrop && {
          // Crop the view to just the item
          clipPath: `inset(${bounds.top}% ${bounds.right}% ${bounds.bottom}% ${bounds.left}%)`,
          // Scale it up to fill the space since we clipped it
          transform: `scale(${Math.min(100 / (bounds.width || 100) * 1.05, 1.5)})`, 
        }),
        ...style,
      }}
    />
  );
};
