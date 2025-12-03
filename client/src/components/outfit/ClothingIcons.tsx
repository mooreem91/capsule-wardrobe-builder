
import { useEffect, useRef, useState } from "react";
import { cn } from "@/lib/utils";

// Import generated assets
import hatImg from "@assets/generated_images/solid_black_flat_vector_silhouette_of_a_dad_hat.png";
import topImg from "@assets/generated_images/solid_black_flat_vector_silhouette_of_a_standard_crew_neck_t-shirt.png";
import layerImg from "@assets/generated_images/solid_black_flat_vector_silhouette_of_a_bomber_jacket.png";
import pantsImg from "@assets/generated_images/solid_black_flat_vector_silhouette_of_straight_leg_trousers.png";
import shoesImg from "@assets/generated_images/solid_black_flat_vector_silhouette_of_a_casual_court_sneaker.png";

interface ClothingIconProps {
  color: string;
  className?: string;
  fill?: boolean;
}

// Helper component to process the black-on-white image into a colored-on-transparent one
const RecolorableImage = ({ src, color, className, scale = 1 }: { src: string, color: string, className?: string, scale?: number }) => {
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

      // Detect if it's a "light" color (like white/grey)
      // If so, we need to darken the shading pixels slightly so details remain visible
      const isTargetLight = (r + g + b) / 3 > 200;

      for (let i = 0; i < data.length; i += 4) {
        const red = data[i];
        const green = data[i + 1];
        const blue = data[i + 2];
        const alpha = data[i + 3];

        // Calculate brightness of the original pixel (0 = black, 255 = white)
        const brightness = (red + green + blue) / 3;

        if (brightness > 240) {
          // It's white background -> Make Transparent
          data[i + 3] = 0;
        } else {
          // It's the icon content
          // We want to preserve the "shading" (anti-aliasing and internal details)
          // Original Black (0) -> Target Color
          // Original Grey/White -> Target Color but lighter/transparent?
          
          // Invert brightness for alpha map logic: 0 (black) is solid, 255 (white) is transparent
          // But our input is black icon on white.
          // So Black (0) = Full Color. 
          // Grey (128) = Lighter version of color OR Semi-transparent?
          
          // Simple Multiply approach:
          // NewR = TargetR + (Brightness/255 * (255 - TargetR)) -> Tint towards white for highlights
          // This preserves highlights if the original had them.
          // But our original is flat black silhouette mostly.
          
          if (isTargetLight) {
             // If target is white, we need the shadows to be grey/dark
             // Original Black -> Target White? No that washes it out.
             // Original Black -> Target White
             // Original Grey -> Darker Grey (Stroke)
             
             // Map original brightness to opacity?
             // Let's stick to simple coloring for flat icons, but handle the edges.
             data[i] = r;
             data[i + 1] = g;
             data[i + 2] = b;
             // Use original alpha if it exists, otherwise use inverted brightness as alpha mask for smoothing edges
             if (alpha === 255) {
                data[i + 3] = 255 - (brightness > 240 ? 255 : 0); // Hard cutoff if jpeg artifacts
                // Better:
                data[i+3] = 255;
             }
          } else {
             data[i] = r;
             data[i + 1] = g;
             data[i + 2] = b;
          }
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
          className={cn("w-full h-full object-contain drop-shadow-sm transition-all duration-300", className)} 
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
    <RecolorableImage src={hatImg} color={color} scale={1.2} />
  </div>
);

export const TopIcon = ({ color, className }: ClothingIconProps) => (
  <div className={className}>
    <RecolorableImage src={topImg} color={color} />
  </div>
);

export const LayerIcon = ({ color, className }: ClothingIconProps) => (
  <div className={className}>
    <RecolorableImage src={layerImg} color={color} scale={1.1} />
  </div>
);

export const PantsIcon = ({ color, className }: ClothingIconProps) => (
  <div className={className}>
    <RecolorableImage src={pantsImg} color={color} scale={1.0} />
  </div>
);

export const ShoesIcon = ({ color, className }: ClothingIconProps) => (
  <div className={className}>
    <RecolorableImage src={shoesImg} color={color} scale={1.1} />
  </div>
);
