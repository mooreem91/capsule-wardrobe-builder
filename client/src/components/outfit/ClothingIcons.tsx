
import { useEffect, useRef, useState } from "react";
import { cn } from "@/lib/utils";

// Import generated assets
import hatImg from "@assets/generated_images/white_dad_hat_flat_lay_photography.png";
import topImg from "@assets/generated_images/white_crew_neck_t-shirt_flat_lay_photography.png";
import layerImg from "@assets/generated_images/white_bomber_jacket_flat_lay_photography.png";
import pantsImg from "@assets/generated_images/white_straight_leg_trousers_flat_lay_photography.png";
import shoesImg from "@assets/generated_images/white_court_sneaker_side_profile_photography.png";

interface ClothingIconProps {
  color: string;
  className?: string;
  fill?: boolean;
}

// Helper component to process the white-on-white image into a colored-on-transparent one
const RecolorableImage = ({ src, color, className, scale = 1, category }: { src: string, color: string, className?: string, scale?: number, category?: string }) => {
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
      
      // Draw original image
      ctx.drawImage(img, 0, 0);
      
      const imgData = ctx.getImageData(0, 0, canvas.width, canvas.height);
      const data = imgData.data;
      
      // Parse target color
      const r = parseInt(color.slice(1, 3), 16);
      const g = parseInt(color.slice(3, 5), 16);
      const b = parseInt(color.slice(5, 7), 16);

      // Background removal threshold (white background)
      const bgThreshold = 245;
      
      // Determine if the target color is very dark (like black/navy)
      const isTargetDark = (r + g + b) / 3 < 50;

      // Specular intensity: How much original white highlight to preserve?
      // For dark items, we need MORE specular reflection to see texture.
      const specularStrength = isTargetDark ? 0.25 : 0.05; 

      for (let i = 0; i < data.length; i += 4) {
        const red = data[i];
        const green = data[i + 1];
        const blue = data[i + 2];
        
        // Calculate brightness of original pixel
        const brightness = (red + green + blue) / 3;

        if (brightness > bgThreshold) {
          // Make background transparent
          data[i + 3] = 0;
        } else {
          // Improved Blending Logic for Texture Preservation:
          
          // 1. Multiply Base: Tint the fabric
          // (Source * Target) / 255
          let newR = (red * r) / 255;
          let newG = (green * g) / 255;
          let newB = (blue * b) / 255;

          // 2. Specular Highlight Preservation
          // Add a portion of the original brightness back on top.
          // This ensures folds, creases, and lighting highlights remain visible even on black.
          newR += red * specularStrength;
          newG += green * specularStrength;
          newB += blue * specularStrength;
          
          // Special Handling for Shoes (Try to keep soles somewhat lighter if they are very bright in original?)
          // This is a heuristic: if original was PURE white (240-255) and we are coloring it black, 
          // it might be a sole. Let's boost it a bit more.
          if (category === 'shoes' && brightness > 220 && isTargetDark) {
             newR += 40; 
             newG += 40; 
             newB += 40;
          }

          data[i] = Math.min(255, newR);
          data[i + 1] = Math.min(255, newG);
          data[i + 2] = Math.min(255, newB);
        }
      }
      
      ctx.putImageData(imgData, 0, 0);
      setProcessedSrc(canvas.toDataURL());
    };
  }, [src, color, category]);

  return (
    <>
      <canvas ref={canvasRef} className="hidden" />
      {processedSrc ? (
        <img 
          src={processedSrc} 
          className={cn("w-full h-full object-contain drop-shadow-xl transition-all duration-300", className)} 
          style={{ transform: `scale(${scale})` }}
          alt="clothing item" 
        />
      ) : (
        <div className="w-full h-full animate-pulse bg-muted/10 rounded-md" />
      )}
    </>
  );
};

export const HatIcon = ({ color, className }: ClothingIconProps) => (
  <div className={className}>
    <RecolorableImage src={hatImg} color={color} scale={1.1} category="hat" />
  </div>
);

export const TopIcon = ({ color, className }: ClothingIconProps) => (
  <div className={className}>
    <RecolorableImage src={topImg} color={color} scale={1.0} category="top" />
  </div>
);

export const LayerIcon = ({ color, className }: ClothingIconProps) => (
  <div className={className}>
    <RecolorableImage src={layerImg} color={color} scale={1.05} category="layer" />
  </div>
);

export const PantsIcon = ({ color, className }: ClothingIconProps) => (
  <div className={className}>
    {/* Increased scale significantly as requested */}
    <RecolorableImage src={pantsImg} color={color} scale={1.4} category="pants" />
  </div>
);

export const ShoesIcon = ({ color, className }: ClothingIconProps) => (
  <div className={className}>
    <RecolorableImage src={shoesImg} color={color} scale={1.1} category="shoes" />
  </div>
);
