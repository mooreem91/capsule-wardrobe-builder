
import { AppLayout } from "@/components/layout/AppLayout";
import { WARDROBE_DATA, WardrobePiece } from "@/lib/data";
import { Card } from "@/components/ui/card";
import { useMemo, useState } from "react";
import { Button } from "@/components/ui/button";
import { Shuffle } from "lucide-react";

export default function GeneratorPage() {
  const [page, setPage] = useState(1);
  const ITEMS_PER_PAGE = 20;

  const hats = WARDROBE_DATA.filter(i => i.category === 'hat');
  const layers = WARDROBE_DATA.filter(i => i.category === 'layer');
  const tops = WARDROBE_DATA.filter(i => i.category === 'top');
  const pants = WARDROBE_DATA.filter(i => i.category === 'pants');
  const shoes = WARDROBE_DATA.filter(i => i.category === 'shoes');

  // Generator Logic
  const combinations = useMemo(() => {
    const combos: WardrobePiece[][] = [];
    
    // Nested loops to generate all combinations
    // Limit to a reasonable number for the demo if needed, but 192 isn't huge for JS
    for (const h of hats) {
      for (const l of layers) {
        for (const t of tops) {
          for (const p of pants) {
            for (const s of shoes) {
              // Filtering Logic
              
              // 1. Clashing Colors
              // Don't wear navy on navy unless intentional (monochrome) - Prompt says "navy on navy" is bad pairing
              if (l.colorName === 'Navy' && p.colorName === 'Navy') continue;
              if (t.colorName === 'Navy' && p.colorName === 'Navy' && l.name === 'No Layer') continue;

              // Olive on Olive
              if (l.colorName === 'Olive' && p.colorName === 'Olive') continue;
              if (t.colorName === 'Olive' && p.colorName === 'Olive' && l.name === 'No Layer') continue;

              // Same color layer + top (usually looks weird if exact match but not a set)
              if (l.name !== 'No Layer' && l.colorHex === t.colorHex) continue;

              // Saffron should probably not be paired with Wine (too busy?) - User didn't specify, but let's keep it simple
              
              combos.push([h, l, t, p, s]);
            }
          }
        }
      }
    }
    
    // Shuffle the combos for better variety in display
    return combos.sort(() => Math.random() - 0.5);
  }, []);

  const totalPages = Math.ceil(combinations.length / ITEMS_PER_PAGE);
  const currentItems = combinations.slice((page - 1) * ITEMS_PER_PAGE, page * ITEMS_PER_PAGE);

  return (
    <AppLayout>
      <div className="space-y-8">
         <div className="flex justify-between items-end">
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

         <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-6">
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
    <Card className="overflow-hidden border-border/50 hover:border-wardrobe-saffron/50 transition-colors group">
      <div className="flex flex-col h-48">
        {/* Stack Visualization */}
        <div className="h-6 w-full" style={{ backgroundColor: hat.colorHex }} title={hat.name} />
        
        <div className="flex-1 w-full relative" style={{ backgroundColor: layer.colorHex }} title={layer.name}>
           {layer.name !== 'No Layer' && (
             <div className="absolute inset-y-0 left-1/2 -translate-x-1/2 w-1/3 h-[80%] top-[10%] bg-black/10">
                <div className="w-full h-full" style={{ backgroundColor: top.colorHex }} />
             </div>
           )}
           {layer.name === 'No Layer' && (
             <div className="w-full h-full" style={{ backgroundColor: top.colorHex }} />
           )}
        </div>
        
        <div className="h-16 w-full" style={{ backgroundColor: pant.colorHex }} title={pant.name} />
        <div className="h-6 w-full" style={{ backgroundColor: shoe.colorHex }} title={shoe.name} />
      </div>
      
      <div className="p-3 bg-card">
        <div className="text-xs font-medium text-muted-foreground mb-1">
          {layer.name !== 'No Layer' ? layer.name : top.name} + {pant.name}
        </div>
        <div className="flex gap-1 flex-wrap">
          {pieces.filter(p => !p.owned).length > 0 && (
            <span className="text-[10px] px-1.5 py-0.5 rounded bg-wardrobe-saffron/10 text-wardrobe-saffron border border-wardrobe-saffron/20">
              Need {pieces.filter(p => !p.owned).length} items
            </span>
          )}
        </div>
      </div>
    </Card>
  );
}
