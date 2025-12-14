
import { cn } from "@/lib/utils";
import { SmartClothingImage } from "./SmartClothingImage";

// HATS
import realtreeHat from "@assets/generated_images/realtree_camo_dad_hat_front_view_ghost_mannequin.png";
import khakiHat from "@assets/generated_images/khaki_dad_hat_flat_lay_photography.png";
import navyHat from "@assets/generated_images/navy_blue_dad_hat_flat_lay_photography.png";
import blackHat from "@assets/generated_images/black_dad_hat_flat_lay_photography.png";
import whiteHat from "@assets/generated_images/white_dad_hat_flat_lay_photography.png";

// LAYERS
import charcoalOvershirt from "@assets/generated_images/charcoal_flat_overshirt.png";
import oliveChore from "@assets/generated_images/olive_flat_chore_coat.png";
import navyBomber from "@assets/generated_images/navy_flat_bomber.png";
import blackBomber from "@assets/generated_images/black_flat_bomber.png";
import saffronHoodie from "@assets/generated_images/saffron_flat_hoodie.png";
import greyCrewneck from "@assets/generated_images/grey_flat_crewneck.png";
import forestSweater from "@assets/generated_images/forest_flat_sweater.png";
import wineCrewneck from "@assets/generated_images/wine_flat_crewneck.png";

// TOPS
import sageTee from "@assets/generated_images/sage_green_flat_t-shirt.png";
import navyButtonDown from "@assets/generated_images/navy_button_down_shirt_flat_lay_photography.png";
import tanStriped from "@assets/generated_images/tan_striped_button_up_shirt_flat_lay_photography.png";
import whiteTee from "@assets/generated_images/white_flat_t-shirt.png";
import blackTee from "@assets/generated_images/black_flat_t-shirt.png";
import saffronTee from "@assets/generated_images/saffron_flat_t-shirt.png";
import terracottaTee from "@assets/generated_images/terracotta_flat_t-shirt.png";
import oliveTee from "@assets/generated_images/olive_flat_t-shirt.png";

// PANTS
import blackDrawstring from "@assets/generated_images/black_drawstring_pants_flat_lay.png";
import blackChinos from "@assets/generated_images/black_chinos_flat_lay.png";
import denimJeans from "@assets/generated_images/medium_wash_denim_jeans_flat_lay.png";

// SHOES
import nikeSB from "@assets/generated_images/black_and_white_nike_sb_sneakers_side_view.png";
import airForces from "@assets/generated_images/white_nike_air_force_1_sneaker_side_profile_photography.png";
import blazerLow from "@assets/generated_images/white_nike_blazer_low_with_black_swoosh_side_profile.png";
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
  'h6': navyHat, 

  // Layers
  'l1': charcoalOvershirt,
  'l2': oliveChore,
  'l3': navyBomber,
  'l4': blackBomber,
  'l5': saffronHoodie,
  'l6': greyCrewneck,
  'l7': forestSweater,
  'l8': wineCrewneck,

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
  id?: string;
  className?: string;
}

export const HatIcon = ({ id, className }: ClothingIconProps) => (
  <div className={className}>
    {id && ASSETS[id] ? (
      <SmartClothingImage src={ASSETS[id]} className="w-full h-full" enableAutoCrop={true} />
    ) : (
      <div className="w-full h-full bg-muted/20 rounded-full" />
    )}
  </div>
);

export const TopIcon = ({ id, className }: ClothingIconProps) => (
  <div className={className}>
    {id && ASSETS[id] ? (
      <SmartClothingImage src={ASSETS[id]} className="w-full h-full" enableAutoCrop={true} />
    ) : (
      <div className="w-full h-full bg-muted/20 rounded-md" />
    )}
  </div>
);

export const LayerIcon = ({ id, className }: ClothingIconProps) => (
  <div className={className}>
    {id && ASSETS[id] ? (
      <SmartClothingImage src={ASSETS[id]} className="w-full h-full" enableAutoCrop={true} />
    ) : null}
  </div>
);

export const PantsIcon = ({ id, className }: ClothingIconProps) => (
  <div className={className}>
    {id && ASSETS[id] ? (
      <SmartClothingImage src={ASSETS[id]} className="w-full h-full" enableAutoCrop={true} />
    ) : (
      <div className="w-full h-full bg-muted/20 rounded-md" />
    )}
  </div>
);

export const ShoesIcon = ({ id, className }: ClothingIconProps) => (
  <div className={className}>
    {id && ASSETS[id] ? (
      <SmartClothingImage src={ASSETS[id]} className="w-full h-full" enableAutoCrop={true} />
    ) : (
      <div className="w-full h-full bg-muted/20 rounded-md" />
    )}
  </div>
);
