
import { motion } from "framer-motion";
import { cn } from "@/lib/utils";
import { Check, ShoppingCart } from "lucide-react";

interface ColorBlockProps {
  color: string;
  name: string;
  heightClass: string; // Tailwind class for height (e.g., h-12)
  subColor?: string; // For layers peeking through
  isSelected?: boolean;
  onClick?: () => void;
  label?: string;
  texture?: boolean;
  status?: 'owned' | 'in-cart' | 'needed';
}

export function ColorBlock({ 
  color, 
  name, 
  heightClass, 
  subColor, 
  isSelected, 
  onClick,
  label,
  texture = true,
  status
}: ColorBlockProps) {
  // Determine if color is light to add border
  const isLight = ['#fafafa', '#ffffff', '#e5e5e5'].includes(color.toLowerCase());
  const isSubLight = subColor && ['#fafafa', '#ffffff', '#e5e5e5'].includes(subColor.toLowerCase());

  return (
    <motion.div 
      className="group relative flex items-center gap-4 w-full"
      initial={{ opacity: 0, x: -10 }}
      animate={{ opacity: 1, x: 0 }}
      transition={{ duration: 0.3 }}
    >
      {/* Label Side */}
      <div className="w-24 text-right flex flex-col items-end justify-center shrink-0">
        <span className="text-xs font-medium text-muted-foreground uppercase tracking-wider">{label}</span>
        {status && status !== 'owned' && (
          <span className={cn(
            "text-[10px] font-mono mt-0.5 px-1 rounded-sm",
            status === 'in-cart' ? "text-yellow-500 bg-yellow-500/10" : "text-wardrobe-saffron bg-wardrobe-saffron/10"
          )}>
            {status === 'in-cart' ? 'IN CART' : 'NEED'}
          </span>
        )}
      </div>

      {/* The Block */}
      <div 
        className={cn(
          "relative flex-1 rounded-md shadow-sm overflow-hidden transition-all duration-300 hover:shadow-md cursor-pointer group-hover:ring-1 ring-white/10",
          heightClass,
          isLight ? "border border-border" : "border border-transparent"
        )}
        style={{ backgroundColor: color }}
        onClick={onClick}
      >
        {/* Texture Overlay */}
        {texture && (
          <div className="absolute inset-0 opacity-10 bg-[url('https://grainy-gradients.vercel.app/noise.svg')] pointer-events-none mix-blend-overlay" />
        )}

        {/* Peeking Layer Logic */}
        {subColor && (
          <div className="absolute inset-y-0 left-1/2 -translate-x-1/2 w-1/3 flex flex-col justify-center items-center">
             {/* The "V" or inner block showing the top underneath */}
             <div 
               className={cn(
                 "w-full h-[80%] rounded-sm shadow-inner",
                 isSubLight ? "border border-black/5" : ""
               )}
               style={{ backgroundColor: subColor }}
             />
          </div>
        )}

        {/* Status Indicator Dot */}
        <div className="absolute right-3 top-1/2 -translate-y-1/2 opacity-0 group-hover:opacity-100 transition-opacity flex gap-2">
           {status === 'owned' && <div className="h-2 w-2 rounded-full bg-green-500 shadow-sm" title="Owned" />}
           {status === 'in-cart' && <div className="h-2 w-2 rounded-full bg-yellow-500 shadow-sm" title="In Cart" />}
           {status === 'needed' && <div className="h-2 w-2 rounded-full border border-wardrobe-saffron shadow-sm" title="Need" />}
        </div>

        {/* Name Label Overlay */}
        <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity bg-black/10 backdrop-blur-[2px]">
          <span className="text-white text-xs font-medium drop-shadow-md bg-black/60 px-3 py-1.5 rounded-full border border-white/10">
            {name}
          </span>
        </div>
      </div>
    </motion.div>
  );
}
