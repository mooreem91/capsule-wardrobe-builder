
import { AppLayout } from "@/components/layout/AppLayout";
import { WARDROBE_DATA, WardrobePiece } from "@/lib/data";
import { Card } from "@/components/ui/card";
import { useMemo, useState } from "react";
import { Button } from "@/components/ui/button";
import { Shuffle } from "lucide-react";
import { HatIcon, LayerIcon, TopIcon, PantsIcon, ShoesIcon } from "@/components/outfit/ClothingIcons";
import { cn } from "@/lib/utils";

export default function GeneratorPage() {
  const [page, setPage] = useState(1);
  const ITEMS_PER_PAGE = 12; // Reduced for larger cards

  const hats = WARDROBE_DATA.filter(i => i.category === 'hat');
  const layers = WARDROBE_DATA.filter(i => i.category === 'layer');
  const tops = WARDROBE_DATA.filter(i => i.category === 'top');
  const pants = WARDROBE_DATA.filter(i => i.category === 'pants');
  const shoes = WARDROBE_DATA.filter(i => i.category === 'shoes');

  // Generator Logic
  const combinations = useMemo(() => {
    const combos: WardrobePiece[][] = [];
    
    // Nested loops to generate all combinations
    for (const h of hats) {
      for (const l of layers) {
        for (const t of tops) {
          for (const p of pants) {
            for (const s of shoes) {
              // Filtering Logic
              
              // 1. Clashing Colors
              if (l.colorName === 'Navy' && p.colorName === 'Navy') continue;
              if (t.colorName === 'Navy' && p.colorName === 'Navy' && l.name === 'No Layer') continue;

              // Olive on Olive
              if (l.colorName === 'Olive' && p.colorName === 'Olive') continue;
              if (t.colorName === 'Olive' && p.colorName === 'Olive' && l.name === 'No Layer') continue;

              // Same color layer + top
              if (l.name !== 'No Layer' && l.colorHex === t.colorHex) continue;

              combos.push([h, l, t, p, s]);
            }
          }
        }
      }
    }
    
    // Shuffle
    return combos.sort(() => Math.random() - 0.5);
  }, []);

  const totalPages = Math.ceil(combinations.length / ITEMS_PER_PAGE);
  const currentItems = combinations.slice((page - 1) * ITEMS_PER_PAGE, page * ITEMS_PER_PAGE);

  return (
    <AppLayout>
      <div className="space-y-8">
         <div className="flex flex-col md:flex-row justify-between items-start md:items-end gap-4">
            <div>
              <h1 className="text-3xl font-bold tracking-tight mb-2">Outfit Generator</h1>
              <p className="text-muted-foreground">
                Generated <span className="text-foreground font-mono font-bold">{combinations.length}</span> viable combinations based on your rules.
              </p>
            </div>
            <Button variant="outline" onClick={() => window.location.reload()}>
              <Shuffle className="mr-2 h-4 w-4" /> Remix
            </Button>
         </div>

         <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
           {currentItems.map((combo, idx) => (
             <OutfitCard key={idx} pieces={combo} />
           ))}
         </div>

         {/* Simple Pagination */}
         <div className="flex justify-center gap-4 mt-12">
           <Button 
             variant="outline" 
             disabled={page === 1} 
             onClick={() => setPage(p => p - 1)}
           >
             Previous
           </Button>
           <span className="flex items-center font-mono text-sm text-muted-foreground">
             Page {page} of {totalPages}
           </span>
           <Button 
             variant="outline" 
             disabled={page === totalPages} 
             onClick={() => setPage(p => p + 1)}
           >
             Next
           </Button>
         </div>
      </div>
    </AppLayout>
  );
}

function OutfitCard({ pieces }: { pieces: WardrobePiece[] }) {
  const [hat, layer, top, pant, shoe] = pieces;
  
  return (
    <Card className="overflow-hidden border-border/50 hover:border-wardrobe-saffron/50 transition-all duration-300 hover:shadow-lg group bg-card/50 hover:bg-card flex flex-col h-full">
      {/* Visual Stack Mini */}
      <div className="relative flex-1 min-h-[220px] flex items-center justify-center bg-gradient-to-b from-muted/10 to-muted/30 p-4">
        <div className="flex flex-col items-center w-full max-w-[140px] scale-75 origin-center gap-0.5">
           {/* Hat */}
           <div className="w-20 h-12">
             <HatIcon color={hat.colorHex} />
           </div>
           
           {/* Torso */}
           <div className="relative w-full h-40 flex justify-center -mt-2">
              <div className="absolute top-2 w-24 h-32 z-0">
                <TopIcon color={top.colorHex} />
              </div>
              {layer.name !== 'No Layer' && (
                <div className="absolute top-0 w-32 h-40 z-10">
                  <LayerIcon color={layer.colorHex} />
                </div>
              )}
           </div>
           
           {/* Pants */}
           <div className="w-28 h-40 -mt-4 z-0">
             <PantsIcon color={pant.colorHex} />
           </div>
           
           {/* Shoes */}
           <div className="w-32 h-12 -mt-2">
             <ShoesIcon color={shoe.colorHex} />
           </div>
        </div>
      </div>
      
      <div className="p-4 border-t border-border/50">
        <div className="text-sm font-medium text-foreground mb-2">
          {layer.name !== 'No Layer' ? layer.name : top.name}
          <span className="text-muted-foreground font-normal"> + </span>
          {pant.name}
        </div>
        
        <div className="flex gap-2 flex-wrap">
          {pieces.filter(p => !p.owned).length > 0 ? (
             pieces.filter(p => !p.owned).map((p, i) => (
               <span key={i} className="text-[10px] font-bold px-1.5 py-0.5 rounded bg-wardrobe-saffron/10 text-wardrobe-saffron border border-wardrobe-saffron/20 uppercase">
                 NEED {p.category}
               </span>
             ))
          ) : (
            <span className="text-[10px] font-bold px-1.5 py-0.5 rounded bg-green-500/10 text-green-500 border border-green-500/20 uppercase flex items-center gap-1">
              Full Fit Owned
            </span>
          )}
        </div>
      </div>
    </Card>
  );
}
