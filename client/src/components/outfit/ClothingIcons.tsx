
import { useEffect, useRef, useState } from "react";
import { cn } from "@/lib/utils";

// Import generated assets (White Base)
import hatImg from "@assets/generated_images/white_dad_hat_flat_lay_photography.png";
import topImg from "@assets/generated_images/white_crew_neck_t-shirt_flat_lay_photography.png";
import layerImg from "@assets/generated_images/white_bomber_jacket_flat_lay_photography.png";
import pantsImgWhite from "@assets/generated_images/white_straight_leg_trousers_flat_lay_photography.png";
import shoesImgWhite from "@assets/generated_images/white_court_sneaker_side_profile_photography.png";

// Import generated assets (Black/Dark Base)
import pantsImgBlack from "@assets/generated_images/black_chinos_trousers_flat_lay_photography.png";
import shoesImgBlack from "@assets/generated_images/black_sneaker_with_white_sole_side_profile_photography.png";

interface ClothingIconProps {
  color: string;
  className?: string;
  fill?: boolean;
}

// Helper to determine brightness
const getBrightness = (hex: string) => {
  const r = parseInt(hex.slice(1, 3), 16);
  const g = parseInt(hex.slice(3, 5), 16);
  const b = parseInt(hex.slice(5, 7), 16);
  return (r + g + b) / 3;
};

const RecolorableImage = ({ 
  src, 
  color, 
  className, 
  scale = 1, 
  category,
  baseColor = "white" // "white" or "black" indicates the source image background/base
}: { 
  src: string, 
  color: string, 
  className?: string, 
  scale?: number, 
  category?: string,
  baseColor?: "white" | "black"
}) => {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const [processedSrc, setProcessedSrc] = useState<string>("");
  const [isWhite, setIsWhite] = useState(false);

  useEffect(() => {
    // Parse target color
    const r = parseInt(color.slice(1, 3), 16);
    const g = parseInt(color.slice(3, 5), 16);
    const b = parseInt(color.slice(5, 7), 16);
    const brightness = (r + g + b) / 3;

    // Check if target is effectively white
    const targetIsWhite = brightness > 245;
    setIsWhite(targetIsWhite);

    // Optimization: If target is white and source is white, just show image directly to avoid "masking" artifacts
    if (targetIsWhite && baseColor === "white") {
      // We still need to strip background though?
      // If we just show the image, it has a white background.
      // We need to at least run the transparency pass.
    }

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
      
      const bgThreshold = 245;

      for (let i = 0; i < data.length; i += 4) {
        const red = data[i];
        const green = data[i + 1];
        const blue = data[i + 2];
        
        const pxBrightness = (red + green + blue) / 3;

        // 1. Background Removal
        if (pxBrightness > bgThreshold) {
          data[i + 3] = 0; // Transparent
          continue;
        }

        // 2. Coloring Logic
        if (targetIsWhite && baseColor === "white") {
             // Do nothing, preserve original white photo exactly
             continue;
        }

        if (baseColor === "black") {
             // TINTING A DARK SOURCE
             // The source is black/dark grey. 
             // We want to tint it to 'color' (which is likely dark too if we picked this asset).
             // Logic: Add the target color to the highlights?
             
             // Since it's a black object on white background (already stripped above),
             // The pixels we are seeing are dark (e.g. 20, 20, 20).
             // If target is Navy (#000080), we want to shift the hue.
             
             // Simple colorize for darks:
             // Preserve Luminance, Force Hue/Sat?
             // Or just Multiply? Black * Color = Black.
             // We need Screen or Lighten?
             
             // Actually, if we selected the "Black" asset, we assume the target color IS black or very dark.
             // We might just want to leave it alone mostly, or tint the highlights.
             
             // For now, if it's the black asset, let's just leave it alone unless we really need to tint it.
             // Assuming the black asset is good for Black/Charcoal/Navy.
             
             // If user wants Navy, and we have Black pants...
             // We can add a little Blue to the midtones.
             if (color !== '#000000' && color !== '#0d0d0d') {
                // Tinting logic for darks
                data[i] = Math.min(255, red + r * 0.2);
                data[i+1] = Math.min(255, green + g * 0.2);
                data[i+2] = Math.min(255, blue + b * 0.2);
             }
        } else {
             // TINTING A WHITE SOURCE (Standard)
             // Multiply: (Source * Target) / 255
             let newR = (red * r) / 255;
             let newG = (green * g) / 255;
             let newB = (blue * b) / 255;

             // Specular highlight preservation
             const specularStrength = 0.15;
             newR += red * specularStrength;
             newG += green * specularStrength;
             newB += blue * specularStrength;

             data[i] = Math.min(255, newR);
             data[i + 1] = Math.min(255, newG);
             data[i + 2] = Math.min(255, newB);
        }
      }
      
      ctx.putImageData(imgData, 0, 0);
      setProcessedSrc(canvas.toDataURL());
    };
  }, [src, color, category, baseColor]);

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

export const PantsIcon = ({ color, className }: ClothingIconProps) => {
  const brightness = getBrightness(color);
  const useBlackAsset = brightness < 60; // Use black texture for very dark colors

  return (
    <div className={className}>
      <RecolorableImage 
        src={useBlackAsset ? pantsImgBlack : pantsImgWhite} 
        color={color} 
        scale={1.4} 
        category="pants" 
        baseColor={useBlackAsset ? "black" : "white"}
      />
    </div>
  );
};

export const ShoesIcon = ({ color, className }: ClothingIconProps) => {
  const brightness = getBrightness(color);
  const useBlackAsset = brightness < 100; // Threshold for switching to black shoe with white sole

  return (
    <div className={className}>
      <RecolorableImage 
        src={useBlackAsset ? shoesImgBlack : shoesImgWhite} 
        color={color} 
        scale={1.1} 
        category="shoes"
        baseColor={useBlackAsset ? "black" : "white"}
      />
    </div>
  );
};
