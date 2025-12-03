
import { cn } from "@/lib/utils";

// HATS
import realtreeHat from "@assets/generated_images/realtree_camo_dad_hat_flat_lay_photography.png";
import khakiHat from "@assets/generated_images/khaki_dad_hat_flat_lay_photography.png";
import navyHat from "@assets/generated_images/navy_blue_dad_hat_flat_lay_photography.png";
import blackHat from "@assets/generated_images/black_dad_hat_flat_lay_photography.png";
import whiteHat from "@assets/generated_images/white_dad_hat_flat_lay_photography.png";

// LAYERS
import charcoalOvershirt from "@assets/generated_images/charcoal_overshirt_flat_lay_photography.png";
import oliveChore from "@assets/generated_images/olive_chore_coat_flat_lay_photography.png";
import navyBomber from "@assets/generated_images/navy_bomber_jacket_flat_lay_photography.png";
import blackBomber from "@assets/generated_images/black_bomber_jacket_flat_lay_photography.png";
import saffronHoodie from "@assets/generated_images/saffron_yellow_hoodie_flat_lay_photography.png";
import greyCrewneck from "@assets/generated_images/grey_crewneck_sweatshirt_flat_lay_photography.png";
import forestSweater from "@assets/generated_images/forest_green_sweater_flat_lay_photography.png";
import wineCrewneck from "@assets/generated_images/wine_red_crewneck_sweatshirt_flat_lay_photography.png";

// TOPS
import sageTee from "@assets/generated_images/sage_green_t-shirt_flat_lay_photography.png";
import navyButtonDown from "@assets/generated_images/navy_button_down_shirt_flat_lay_photography.png";
import tanStriped from "@assets/generated_images/tan_striped_button_up_shirt_flat_lay_photography.png";
import whiteTee from "@assets/generated_images/white_crew_neck_t-shirt_flat_lay_photography.png";
import blackTee from "@assets/generated_images/black_t-shirt_flat_lay_photography.png";
import saffronTee from "@assets/generated_images/saffron_yellow_t-shirt_flat_lay_photography.png";
import terracottaTee from "@assets/generated_images/terracotta_t-shirt_flat_lay_photography.png";
import oliveTee from "@assets/generated_images/olive_green_t-shirt_flat_lay_photography.png";

// PANTS
import blackDrawstring from "@assets/generated_images/black_drawstring_pants_flat_lay_photography.png";
import blackChinos from "@assets/generated_images/black_chinos_trousers_flat_lay_photography.png";
import denimJeans from "@assets/generated_images/medium_wash_denim_jeans_flat_lay_photography.png";

// SHOES
import nikeSB from "@assets/generated_images/black_and_white_nike_sb_sneaker_side_profile_photography.png";
import airForces from "@assets/generated_images/white_nike_air_force_1_sneaker_side_profile_photography.png";
import blazerLow from "@assets/generated_images/white_nike_blazer_low_sneaker_side_profile_photography.png";
import clubC from "@assets/generated_images/white_and_grey_reebok_club_c_sneaker_side_profile_photography.png";
import courtShot from "@assets/generated_images/white_nike_court_shot_sneaker_side_profile_photography.png";
import loafers from "@assets/generated_images/black_leather_loafer_side_profile_photography.png";

// Asset Mapping
const ASSETS: Record<string, string> = {
  // Hats
  'h1': realtreeHat,
  'h2': khakiHat,
  'h3': navyHat,
  'h4': blackHat,
  'h5': whiteHat,
  'h6': navyHat, // Reuse navy for Braves hat for now

  // Layers
  'l1': charcoalOvershirt,
  'l2': oliveChore,
  'l3': navyBomber,
  'l4': blackBomber,
  'l5': saffronHoodie,
  'l6': greyCrewneck,
  'l7': forestSweater,
  'l8': wineCrewneck,
  // 'l9' is No Layer (handled separately)

  // Tops
  't1': sageTee,
  't2': navyButtonDown,
  't3': tanStriped,
  't4': whiteTee,
  't5': blackTee,
  't6': saffronTee,
  't7': terracottaTee,
  't8': oliveTee,

  // Pants
  'p1': blackDrawstring,
  'p2': blackChinos,
  'p3': denimJeans,

  // Shoes
  's1': nikeSB,
  's2': airForces,
  's3': blazerLow,
  's4': clubC,
  's5': courtShot,
  's6': loafers,
};

interface ClothingIconProps {
  id?: string; // Changed from color to id for specific asset lookup
  className?: string;
  scale?: number;
}

const StaticAssetImage = ({ src, className, scale = 1 }: { src: string, className?: string, scale?: number }) => {
  return (
    <img 
      src={src} 
      className={cn("w-full h-full object-contain drop-shadow-xl transition-all duration-300", className)} 
      style={{ transform: `scale(${scale})` }}
      alt="clothing item" 
    />
  );
};

export const HatIcon = ({ id, className }: ClothingIconProps) => (
  <div className={className}>
    {id && ASSETS[id] ? (
      <StaticAssetImage src={ASSETS[id]} scale={1.2} />
    ) : (
      <div className="w-full h-full bg-muted/20 rounded-full" />
    )}
  </div>
);

export const TopIcon = ({ id, className }: ClothingIconProps) => (
  <div className={className}>
    {id && ASSETS[id] ? (
      <StaticAssetImage src={ASSETS[id]} scale={1.0} />
    ) : (
      <div className="w-full h-full bg-muted/20 rounded-md" />
    )}
  </div>
);

export const LayerIcon = ({ id, className }: ClothingIconProps) => (
  <div className={className}>
    {id && ASSETS[id] ? (
      <StaticAssetImage src={ASSETS[id]} scale={1.1} />
    ) : null}
  </div>
);

export const PantsIcon = ({ id, className }: ClothingIconProps) => (
  <div className={className}>
    {id && ASSETS[id] ? (
      <StaticAssetImage src={ASSETS[id]} scale={1.4} />
    ) : (
      <div className="w-full h-full bg-muted/20 rounded-md" />
    )}
  </div>
);

export const ShoesIcon = ({ id, className }: ClothingIconProps) => (
  <div className={className}>
    {id && ASSETS[id] ? (
      <StaticAssetImage src={ASSETS[id]} scale={1.1} />
    ) : (
      <div className="w-full h-full bg-muted/20 rounded-md" />
    )}
  </div>
);
