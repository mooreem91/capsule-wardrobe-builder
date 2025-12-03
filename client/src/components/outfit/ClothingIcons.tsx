
import { useEffect, useRef, useState } from "react";
import { cn } from "@/lib/utils";

// Import generated assets
import hatImg from "@assets/generated_images/minimalist_vector_silhouette_of_a_baseball_cap_dad_hat.png";
import topImg from "@assets/generated_images/minimalist_vector_silhouette_of_a_t-shirt.png";
import layerImg from "@assets/generated_images/minimalist_vector_silhouette_of_a_bomber_jacket.png";
import pantsImg from "@assets/generated_images/minimalist_vector_silhouette_of_mens_pants.png";
import shoesImg from "@assets/generated_images/minimalist_vector_silhouette_of_a_sneaker.png";

interface ClothingIconProps {
  color: string;
  className?: string;
  fill?: boolean;
}

// Helper component to process the black-on-white image into a colored-on-transparent one
const RecolorableImage = ({ src, color, className }: { src: string, color: string, className?: string }) => {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const [processedSrc, setProcessedSrc] = useState<string>("");

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d", { willReadFrequently: true });
    if (!ctx) return;

    const img = new Image();
    img.crossOrigin = "Anonymous";
    img.src = src;
    
    img.onload = () => {
      canvas.width = img.width;
      canvas.height = img.height;
      ctx.drawImage(img, 0, 0);
      
      const imgData = ctx.getImageData(0, 0, canvas.width, canvas.height);
      const data = imgData.data;
      
      // Parse the target color hex to RGB
      const r = parseInt(color.slice(1, 3), 16);
      const g = parseInt(color.slice(3, 5), 16);
      const b = parseInt(color.slice(5, 7), 16);

      for (let i = 0; i < data.length; i += 4) {
        const red = data[i];
        const green = data[i + 1];
        const blue = data[i + 2];
        const alpha = data[i + 3];

        // Calculate brightness (simple average)
        const brightness = (red + green + blue) / 3;

        if (brightness > 200) {
          // It's white/light background -> Make Transparent
          data[i + 3] = 0;
        } else {
          // It's dark content -> Color it
          data[i] = r;
          data[i + 1] = g;
          data[i + 2] = b;
          // Keep alpha or boost it if it's semi-transparent
          data[i + 3] = 255; 
        }
      }
      
      ctx.putImageData(imgData, 0, 0);
      setProcessedSrc(canvas.toDataURL());
    };
  }, [src, color]);

  return (
    <>
      <canvas ref={canvasRef} className="hidden" />
      {processedSrc ? (
        <img 
          src={processedSrc} 
          className={cn("w-full h-full object-contain drop-shadow-md transition-all duration-300", className)} 
          alt="clothing item" 
        />
      ) : (
        // Fallback/Loading state (show simple box or nothing)
        <div className="w-full h-full animate-pulse bg-muted/20 rounded-md" />
      )}
    </>
  );
};

export const HatIcon = ({ color, className }: ClothingIconProps) => (
  <div className={className}>
    <RecolorableImage src={hatImg} color={color} />
  </div>
);

export const TopIcon = ({ color, className }: ClothingIconProps) => (
  <div className={className}>
    <RecolorableImage src={topImg} color={color} />
  </div>
);

export const LayerIcon = ({ color, className }: ClothingIconProps) => (
  <div className={className}>
    <RecolorableImage src={layerImg} color={color} />
  </div>
);

export const PantsIcon = ({ color, className }: ClothingIconProps) => (
  <div className={className}>
    <RecolorableImage src={pantsImg} color={color} />
  </div>
);

export const ShoesIcon = ({ color, className }: ClothingIconProps) => (
  <div className={className}>
    <RecolorableImage src={shoesImg} color={color} />
  </div>
);
