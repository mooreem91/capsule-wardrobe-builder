
import { cn } from "@/lib/utils";

interface ClothingIconProps {
  color: string;
  className?: string;
  fill?: boolean;
}

// Shared SVG Wrapper for consistent sizing and styling
const IconWrapper = ({ children, className, color, fill }: { children: React.ReactNode } & ClothingIconProps) => (
  <svg 
    viewBox="0 0 24 24" 
    className={cn("w-full h-full transition-all duration-300", className)}
    style={{ 
      filter: "drop-shadow(0 4px 8px rgba(0,0,0,0.15))" 
    }}
    fill={fill ? color : "none"}
    stroke={fill ? "none" : "currentColor"}
    strokeWidth={fill ? "0" : "1.5"}
    strokeLinecap="round"
    strokeLinejoin="round"
  >
    {children}
  </svg>
);

export const HatIcon = (props: ClothingIconProps) => (
  <IconWrapper {...props}>
    {/* Modern Dad Hat / Cap */}
    <path d="M2 14a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2v-2a2 2 0 0 0-2-2H4a2 2 0 0 0-2 2v2z" />
    <path d="M6.5 10a5.5 5.5 0 0 1 11 0V12H6.5V10z" opacity="0.9" />
    <path d="M12 4.5v1" stroke="rgba(0,0,0,0.2)" strokeWidth="2" />
  </IconWrapper>
);

export const TopIcon = (props: ClothingIconProps) => (
  <IconWrapper {...props}>
    {/* Clean T-Shirt */}
    <path d="M20.38 3.46L16 2a4 4 0 0 1-8 0L3.62 3.46a2 2 0 0 0-1.34 2.23l.58 3.47a1 1 0 0 0 .99.84H6v10c0 1.1.9 2 2 2h8a2 2 0 0 0 2-2V10h2.15a1 1 0 0 0 .99-.84l.58-3.47a2 2 0 0 0-1.34-2.23z" />
    {/* Neck detail */}
    <path d="M9 3a3 3 0 0 0 6 0" fill="none" stroke="rgba(0,0,0,0.1)" strokeWidth="1" />
  </IconWrapper>
);

export const LayerIcon = (props: ClothingIconProps) => (
  <IconWrapper {...props}>
    {/* Bomber / Overshirt */}
    <path d="M3 7V5c0-1.1.9-2 2-2h4a1 1 0 0 1 1 1v14a1 1 0 0 1-1 1H5a2 2 0 0 1-2-2v-6" />
    <path d="M21 7V5c0-1.1-.9-2-2-2h-4a1 1 0 0 0-1 1v14a1 1 0 0 0 1 1h4a2 2 0 0 0 2-2v-6" />
    {/* Sleeves */}
    <path d="M3 7l-2 4" strokeWidth="0" />
    <path d="M21 7l2 4" strokeWidth="0" />
    <path d="M5 3L2 8v10a2 2 0 0 0 2 2h2V5H5z" />
    <path d="M19 3l3 5v10a2 2 0 0 1-2 2h-2V5h3z" />
  </IconWrapper>
);

export const PantsIcon = (props: ClothingIconProps) => (
  <IconWrapper {...props}>
    {/* Chino Silhouette */}
    <path d="M17 2H7a2 2 0 0 0-2 2v19a1 1 0 0 0 1 1h4a1 1 0 0 0 1-1v-8h2v8a1 1 0 0 0 1 1h4a1 1 0 0 0 1-1V4a2 2 0 0 0-2-2z" />
    <path d="M8 2v3" stroke="rgba(0,0,0,0.1)" strokeWidth="1" />
    <path d="M16 2v3" stroke="rgba(0,0,0,0.1)" strokeWidth="1" />
  </IconWrapper>
);

export const ShoesIcon = (props: ClothingIconProps) => (
  <IconWrapper {...props}>
    {/* Modern Low Top Sneaker Profile (Side View mostly or Angled) */}
    {/* We need two shoes for the mannequin view usually */}
    <g transform="translate(0.5, 4) scale(0.9)">
       {/* Left Shoe */}
       <path d="M2 10c0-4 3-6 7-6h2c3 0 4 3 4 6v4H2v-4z" />
       <path d="M2 14h13v2H2z" fill="#e5e5e5" />
       
       {/* Right Shoe */}
       <path d="M13 10c0-4 3-6 7-6h2c3 0 4 3 4 6v4H13v-4z" />
       <path d="M13 14h13v2H13z" fill="#e5e5e5" />
    </g>
  </IconWrapper>
);
