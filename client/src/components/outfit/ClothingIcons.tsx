
import { cn } from "@/lib/utils";

interface ClothingIconProps {
  color: string;
  className?: string;
  fill?: boolean;
}

export const HatIcon = ({ color, className, fill = true }: ClothingIconProps) => (
  <svg viewBox="0 0 100 60" className={cn("w-full h-full drop-shadow-xl", className)} style={{ filter: "drop-shadow(0 4px 6px rgba(0,0,0,0.3))" }}>
    <path
      d="M20,50 Q50,5 80,50 L95,55 Q95,60 85,60 L15,60 Q5,60 5,55 Z"
      fill={fill ? color : "none"}
      stroke={fill ? "none" : "currentColor"}
      strokeWidth="2"
    />
    {/* Brim detail */}
    <path d="M15,52 Q50,45 85,52" fill="none" stroke="rgba(0,0,0,0.2)" strokeWidth="1" />
  </svg>
);

export const LayerIcon = ({ color, className, fill = true }: ClothingIconProps) => (
  <svg viewBox="0 0 100 100" className={cn("w-full h-full drop-shadow-xl", className)} style={{ filter: "drop-shadow(0 4px 6px rgba(0,0,0,0.3))" }}>
    {/* Jacket Shape */}
    <path
      d="M20,0 L80,0 L95,20 L95,95 L5,95 L5,20 Z"
      fill={fill ? color : "none"}
      stroke={fill ? "none" : "currentColor"}
      strokeWidth="2"
    />
    {/* Collar/Open Front */}
    <path d="M35,0 L50,30 L65,0" fill="rgba(0,0,0,0.1)" />
    <line x1="50" y1="30" x2="50" y2="95" stroke="rgba(0,0,0,0.1)" strokeWidth="1" />
    {/* Sleeves hint */}
    <path d="M5,20 L20,0 M95,20 L80,0" stroke="rgba(0,0,0,0.1)" strokeWidth="1" />
  </svg>
);

export const TopIcon = ({ color, className, fill = true }: ClothingIconProps) => (
  <svg viewBox="0 0 100 90" className={cn("w-full h-full drop-shadow-xl", className)} style={{ filter: "drop-shadow(0 4px 6px rgba(0,0,0,0.3))" }}>
    {/* T-Shirt Shape */}
    <path
      d="M25,0 L75,0 L90,20 L85,25 L75,15 L75,85 L25,85 L25,15 L15,25 L10,20 Z"
      fill={fill ? color : "none"}
      stroke={fill ? "none" : "currentColor"}
      strokeWidth="2"
    />
    {/* Neck */}
    <path d="M40,0 Q50,10 60,0" fill="none" stroke="rgba(0,0,0,0.1)" strokeWidth="1" />
  </svg>
);

export const PantsIcon = ({ color, className, fill = true }: ClothingIconProps) => (
  <svg viewBox="0 0 100 120" className={cn("w-full h-full drop-shadow-xl", className)} style={{ filter: "drop-shadow(0 4px 6px rgba(0,0,0,0.3))" }}>
    {/* Pants Shape */}
    <path
      d="M25,0 L75,0 L80,20 L75,115 L55,115 L50,40 L45,115 L25,115 L20,20 Z"
      fill={fill ? color : "none"}
      stroke={fill ? "none" : "currentColor"}
      strokeWidth="2"
    />
    {/* Waistband */}
    <path d="M25,10 L75,10" stroke="rgba(0,0,0,0.1)" strokeWidth="1" />
  </svg>
);

export const ShoesIcon = ({ color, className, fill = true }: ClothingIconProps) => (
  <svg viewBox="0 0 100 40" className={cn("w-full h-full drop-shadow-xl", className)} style={{ filter: "drop-shadow(0 4px 6px rgba(0,0,0,0.3))" }}>
    {/* Left Shoe */}
    <path
      d="M10,10 Q10,0 30,0 L45,5 L45,30 L10,30 Z"
      fill={fill ? color : "none"}
      transform="translate(0, 5)"
    />
    {/* Right Shoe */}
    <path
      d="M55,5 L70,0 Q90,0 90,10 L90,30 L55,30 Z"
      fill={fill ? color : "none"}
      transform="translate(0, 5)"
    />
  </svg>
);
