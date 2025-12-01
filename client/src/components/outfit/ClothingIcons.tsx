
import { cn } from "@/lib/utils";

interface ClothingIconProps {
  color: string;
  className?: string;
  fill?: boolean;
}

export const HatIcon = ({ color, className, fill = true }: ClothingIconProps) => (
  <svg viewBox="0 0 100 60" className={cn("w-full h-full drop-shadow-xl", className)} style={{ filter: "drop-shadow(0 4px 6px rgba(0,0,0,0.3))" }}>
    {/* Dad Hat Dome */}
    <path
      d="M30,35 C30,15 35,5 50,5 C65,5 70,15 70,35"
      fill={fill ? color : "none"}
      stroke={fill ? "none" : "currentColor"}
      strokeWidth="2"
    />
    {/* Brim */}
    <path 
      d="M20,35 Q50,55 80,35"
      fill="none"
      stroke={fill ? color : "currentColor"}
      strokeWidth="6"
      strokeLinecap="round"
    />
    {/* Button on top */}
    <circle cx="50" cy="5" r="2" fill={fill ? "rgba(0,0,0,0.2)" : "currentColor"} />
  </svg>
);

export const LayerIcon = ({ color, className, fill = true }: ClothingIconProps) => (
  <svg viewBox="0 0 100 100" className={cn("w-full h-full drop-shadow-xl", className)} style={{ filter: "drop-shadow(0 4px 6px rgba(0,0,0,0.3))" }}>
    <defs>
      <filter id="fabric-shadow">
        <feDropShadow dx="0" dy="1" stdDeviation="1" floodOpacity="0.3"/>
      </filter>
    </defs>
    {/* Collar Back */}
    <path d="M35,5 Q50,12 65,5 L65,15 L35,15 Z" fill={fill ? color : "none"} filter="brightness(0.8)" />
    
    {/* Left Panel */}
    <path
      d="M35,5 L15,15 L15,90 L45,90 L45,35 L35,5 Z"
      fill={fill ? color : "none"}
      stroke={fill ? "none" : "currentColor"}
      strokeWidth="1"
    />
    {/* Right Panel */}
    <path
      d="M65,5 L85,15 L85,90 L55,90 L55,35 L65,5 Z"
      fill={fill ? color : "none"}
      stroke={fill ? "none" : "currentColor"}
      strokeWidth="1"
    />
    {/* Sleeves */}
    <path d="M15,15 L5,35 L15,40 L25,20" fill={fill ? color : "none"} />
    <path d="M85,15 L95,35 L85,40 L75,20" fill={fill ? color : "none"} />
    
    {/* Collar/Lapel Detail */}
    <path d="M35,5 L45,35 L35,15" fill="rgba(0,0,0,0.2)" />
    <path d="M65,5 L55,35 L65,15" fill="rgba(0,0,0,0.2)" />
  </svg>
);

export const TopIcon = ({ color, className, fill = true }: ClothingIconProps) => (
  <svg viewBox="0 0 100 90" className={cn("w-full h-full drop-shadow-xl", className)} style={{ filter: "drop-shadow(0 4px 6px rgba(0,0,0,0.3))" }}>
    {/* T-Shirt Body */}
    <path
      d="M30,5 Q50,15 70,5 L85,15 L80,25 L70,20 L70,85 L30,85 L30,20 L20,25 L15,15 Z"
      fill={fill ? color : "none"}
      stroke={fill ? "none" : "currentColor"}
      strokeWidth="1"
    />
    {/* Neckline */}
    <path d="M30,5 Q50,15 70,5" fill="none" stroke="rgba(0,0,0,0.1)" strokeWidth="2" />
    {/* Sleeve Creases */}
    <path d="M20,25 L30,20" stroke="rgba(0,0,0,0.1)" strokeWidth="1" />
    <path d="M80,25 L70,20" stroke="rgba(0,0,0,0.1)" strokeWidth="1" />
  </svg>
);

export const PantsIcon = ({ color, className, fill = true }: ClothingIconProps) => (
  <svg viewBox="0 0 100 120" className={cn("w-full h-full drop-shadow-xl", className)} style={{ filter: "drop-shadow(0 4px 6px rgba(0,0,0,0.3))" }}>
    {/* Waistband */}
    <path d="M30,5 L70,5 L72,15 L28,15 Z" fill={fill ? color : "none"} stroke="rgba(0,0,0,0.1)" strokeWidth="1" />
    
    {/* Legs */}
    <path
      d="M28,15 L72,15 L75,35 L70,115 L52,115 L52,45 L48,45 L48,115 L30,115 L25,35 Z"
      fill={fill ? color : "none"}
      stroke={fill ? "none" : "currentColor"}
      strokeWidth="1"
    />
    {/* Fly/Seam Details */}
    <path d="M50,15 L50,45" stroke="rgba(0,0,0,0.1)" strokeWidth="1" />
    <path d="M30,15 Q30,25 28,35" stroke="rgba(0,0,0,0.1)" strokeWidth="0.5" />
    <path d="M70,15 Q70,25 72,35" stroke="rgba(0,0,0,0.1)" strokeWidth="0.5" />
  </svg>
);

export const ShoesIcon = ({ color, className, fill = true }: ClothingIconProps) => (
  <svg viewBox="0 0 100 50" className={cn("w-full h-full drop-shadow-xl", className)} style={{ filter: "drop-shadow(0 4px 6px rgba(0,0,0,0.3))" }}>
    {/* Left Shoe (Sneaker Profile) */}
    <path
      d="M10,25 Q10,15 25,15 L35,15 Q45,15 45,25 L45,35 L10,35 Z"
      fill={fill ? color : "none"}
    />
    {/* Sole L */}
    <path d="M10,35 L45,35 L45,40 Q10,40 10,35 Z" fill="#e5e5e5" />
    
    {/* Right Shoe */}
    <path
      d="M55,25 Q55,15 70,15 L80,15 Q90,15 90,25 L90,35 L55,35 Z"
      fill={fill ? color : "none"}
    />
    {/* Sole R */}
    <path d="M55,35 L90,35 L90,40 Q55,40 55,35 Z" fill="#e5e5e5" />

    {/* Laces Detail */}
    <path d="M25,15 L35,25 M70,15 L80,25" stroke="rgba(255,255,255,0.5)" strokeWidth="2" />
  </svg>
);
