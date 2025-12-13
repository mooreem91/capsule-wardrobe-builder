
import { useState } from "react";
import { WARDROBE_DATA, WardrobePiece, PRESETS, Preset } from "@/lib/data";
import { HatIcon, LayerIcon, TopIcon, PantsIcon, ShoesIcon } from "./ClothingIcons";
import { Button } from "@/components/ui/button";
import { Shuffle, Check, Search } from "lucide-react";
import { cn } from "@/lib/utils";
import { ScrollArea } from "@/components/ui/scroll-area";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Badge } from "@/components/ui/badge";

// MANNEQUIN PROPORTIONS CONFIGURATION
// Based on "Integration Guide" recommendations for realistic layout
const MANNEQUIN_PROPORTIONS = {
  hat: {
    height: '14%',      
    width: '60%',      
    marginBottom: '8%', // INCREASED GAP: Lifts hat significantly above shirt
    zIndex: 50,
  },
  layer: {
    height: '35%',
    width: '90%',
    marginBottom: '-12%', // Kept overlap for shirt tuck
    zIndex: 40,
  },
  top: {
    height: '35%',
    width: '85%',
    marginBottom: '-12%', // Kept overlap for shirt tuck
    zIndex: 30,
  },
  pants: {
    height: '45%',
    width: '75%',
    marginBottom: '5%', // POSITIVE GAP: Pushes shoes down, creates clear separation
    zIndex: 20,
  },
  shoes: {
    height: '15%',
    width: '75%',
    zIndex: 25, 
  },
};

export function OutfitBuilder() {
  // Selection State
  const [selectedIndices, setSelectedIndices] = useState({
    hat: 0,
    layer: WARDROBE_DATA.filter(i => i.category === 'layer').findIndex(l => l.name === 'No Layer'),
    top: 0,
    pants: 0,
    shoes: 0
  });

  const [activeTab, setActiveTab] = useState("all");

  // Filtered Data Helpers
  const getCategoryItems = (cat: string) => WARDROBE_DATA.filter(i => i.category === cat);
  const hats = getCategoryItems('hat');
  const layers = getCategoryItems('layer');
  const tops = getCategoryItems('top');
  const pants = getCategoryItems('pants');
  const shoes = getCategoryItems('shoes');

  // Current Selection Objects
  const currentHat = hats[selectedIndices.hat];
  const currentLayer = layers[selectedIndices.layer];
  const currentTop = tops[selectedIndices.top];
  const currentPants = pants[selectedIndices.pants];
  const currentShoes = shoes[selectedIndices.shoes];

  const currentOutfit = [currentHat, currentLayer, currentTop, currentPants, currentShoes];
  
  // Stats
  const totalCost = currentOutfit
    .filter(p => !p.owned && p.price)
    .reduce((sum, p) => sum + (p.price || 0), 0);
  
  const itemsNeeded = currentOutfit.filter(p => !p.owned).length;

  // Selection Handler
  const selectItem = (item: WardrobePiece) => {
    const catList = getCategoryItems(item.category);
    const index = catList.findIndex(i => i.id === item.id);
    if (index !== -1) {
      setSelectedIndices(prev => ({ ...prev, [item.category]: index }));
    }
  };

  // Randomize
  const randomize = () => {
    setSelectedIndices({
      hat: Math.floor(Math.random() * hats.length),
      layer: Math.floor(Math.random() * layers.length),
      top: Math.floor(Math.random() * tops.length),
      pants: Math.floor(Math.random() * pants.length),
      shoes: Math.floor(Math.random() * shoes.length)
    });
  };

  // Preset Handler
  const applyPreset = (preset: Preset) => {
    const h = hats.findIndex(i => i.id === preset.pieces.hat);
    const l = layers.findIndex(i => i.id === preset.pieces.layer);
    const t = tops.findIndex(i => i.id === preset.pieces.top);
    const p = pants.findIndex(i => i.id === preset.pieces.pants);
    const s = shoes.findIndex(i => i.id === preset.pieces.shoes);

    setSelectedIndices({
      hat: h !== -1 ? h : 0,
      layer: l !== -1 ? l : layers.findIndex(i => i.name === 'No Layer'),
      top: t !== -1 ? t : 0,
      pants: p !== -1 ? p : 0,
      shoes: s !== -1 ? s : 0,
    });
  };

  // Determine if an item is currently selected
  const isSelected = (item: WardrobePiece) => {
    switch (item.category) {
      case 'hat': return currentHat.id === item.id;
      case 'layer': return currentLayer.id === item.id;
      case 'top': return currentTop.id === item.id;
      case 'pants': return currentPants.id === item.id;
      case 'shoes': return currentShoes.id === item.id;
      default: return false;
    }
  };

  return (
    <div className="flex flex-col lg:flex-row lg:h-[calc(100vh-8rem)] gap-8">
      
      {/* LEFT: The Mirror (Sticky Sidebar) */}
      <aside className="w-full lg:w-[400px] shrink-0 flex flex-col gap-4 lg:h-full">
        <div className="flex flex-col h-full min-h-[400px] relative">
          
          <Button 
            variant="ghost" 
            size="icon" 
            onClick={randomize} 
            className="absolute top-0 right-0 z-20 h-8 w-8 hover:bg-muted/50 text-muted-foreground"
          >
            <Shuffle className="h-4 w-4" />
          </Button>

          {/* Visual Stack / Mannequin */}
          <div className="relative flex-1 bg-white flex items-center justify-center min-h-0 overflow-hidden">
             {/* Mannequin Container - Percentage Based Layout */}
             <div className="flex flex-col items-center w-full h-full max-h-[700px] justify-center relative z-10 py-4 scale-95 origin-center">
                
                {/* Hat */}
                <div 
                  className="relative flex items-end justify-center transition-transform duration-300 hover:scale-105 cursor-pointer"
                  style={{ 
                    height: MANNEQUIN_PROPORTIONS.hat.height,
                    width: MANNEQUIN_PROPORTIONS.hat.width,
                    marginBottom: MANNEQUIN_PROPORTIONS.hat.marginBottom,
                    zIndex: MANNEQUIN_PROPORTIONS.hat.zIndex
                  }}
                  onClick={() => setActiveTab('hat')}
                >
                  <HatIcon id={currentHat.id} className="w-full h-full" />
                </div>
                
                {/* Torso Group (Layer + Top) */}
                <div 
                   className="relative flex items-center justify-center"
                   style={{
                      height: MANNEQUIN_PROPORTIONS.top.height,
                      width: '100%',
                      marginBottom: MANNEQUIN_PROPORTIONS.top.marginBottom,
                      zIndex: MANNEQUIN_PROPORTIONS.top.zIndex
                   }}
                >
                   {/* Base Layer (T-Shirt) - Always rendered */}
                   <div 
                     className="absolute top-0 flex items-center justify-center transition-transform duration-300 hover:scale-105 cursor-pointer"
                     style={{
                        height: '100%',
                        width: MANNEQUIN_PROPORTIONS.top.width,
                        zIndex: 31
                     }}
                     onClick={() => setActiveTab('top')}
                   >
                     <TopIcon id={currentTop.id} className="w-full h-full" />
                   </div>

                   {/* Outer Layer (Jacket) - Optional */}
                   {currentLayer.name !== 'No Layer' && (
                     <div 
                       className="absolute top-0 flex items-center justify-center transition-transform duration-300 hover:scale-105 cursor-pointer"
                       style={{
                          height: '100%',
                          width: MANNEQUIN_PROPORTIONS.layer.width,
                          zIndex: 40 // Higher than shirt
                       }}
                       onClick={() => setActiveTab('layer')}
                     >
                       <LayerIcon id={currentLayer.id} className="w-full h-full" />
                     </div>
                   )}
                </div>

                {/* Pants */}
                <div 
                  className="relative flex items-start justify-center transition-transform duration-300 hover:scale-105 cursor-pointer"
                  style={{ 
                    height: MANNEQUIN_PROPORTIONS.pants.height,
                    width: MANNEQUIN_PROPORTIONS.pants.width,
                    marginBottom: MANNEQUIN_PROPORTIONS.pants.marginBottom,
                    zIndex: MANNEQUIN_PROPORTIONS.pants.zIndex
                  }}
                  onClick={() => setActiveTab('pants')}
                >
                  <PantsIcon id={currentPants.id} className="w-full h-full" />
                </div>

                {/* Shoes */}
                <div 
                  className="relative flex items-start justify-center transition-transform duration-300 hover:scale-105 cursor-pointer"
                  style={{ 
                    height: MANNEQUIN_PROPORTIONS.shoes.height,
                    width: MANNEQUIN_PROPORTIONS.shoes.width,
                    zIndex: MANNEQUIN_PROPORTIONS.shoes.zIndex
                  }}
                  onClick={() => setActiveTab('shoes')}
                >
                  <ShoesIcon id={currentShoes.id} className="w-full h-full" />
                </div>
             </div>
          </div>

          {/* Quick Stats / Footer */}
          <div className="py-4 bg-white border-t border-border/50 space-y-3 shrink-0 relative z-20">
            {itemsNeeded > 0 ? (
              <div className="flex items-center justify-between text-sm">
                 <span className="text-muted-foreground">To Buy ({itemsNeeded})</span>
                 <span className="font-bold text-lg text-wardrobe-saffron">${totalCost}</span>
              </div>
            ) : (
              <div className="flex items-center justify-center gap-2 text-green-500 text-sm font-medium py-1">
                <Check className="h-4 w-4" />
                <span>You own this look</span>
              </div>
            )}
            
            <div className="grid grid-cols-5 gap-1 h-1.5 w-full rounded-full overflow-hidden bg-muted">
               {currentOutfit.map((item, i) => (
                 <div key={i} className={cn("h-full", item.owned ? "bg-green-500/50" : "bg-wardrobe-saffron")} />
               ))}
            </div>
          </div>
        </div>
      </aside>


      {/* RIGHT: The Digital Closet (Main Content) */}
      <main className="flex-1 flex flex-col bg-card border border-border/50 rounded-2xl overflow-hidden shadow-xl lg:h-full min-h-[600px]">
        <Tabs value={activeTab} onValueChange={setActiveTab} className="flex-1 flex flex-col lg:h-full overflow-hidden">
          
          {/* Toolbar */}
          <div className="p-4 border-b border-border/50 flex flex-col sm:flex-row justify-between items-center gap-4 bg-muted/20 shrink-0">
            <TabsList className="bg-background/50 p-1 border border-border/50 overflow-x-auto w-full sm:w-auto justify-start">
              <TabsTrigger value="all">All</TabsTrigger>
              <TabsTrigger value="hat">Hats</TabsTrigger>
              <TabsTrigger value="layer">Layers</TabsTrigger>
              <TabsTrigger value="top">Tops</TabsTrigger>
              <TabsTrigger value="pants">Pants</TabsTrigger>
              <TabsTrigger value="shoes">Shoes</TabsTrigger>
            </TabsList>
            
            <div className="relative w-full sm:w-auto">
              <Search className="absolute left-2.5 top-2.5 h-4 w-4 text-muted-foreground" />
              <input 
                placeholder="Search items..." 
                className="pl-9 h-9 w-full sm:w-64 rounded-md border border-border bg-background px-3 py-1 text-sm shadow-sm transition-colors focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-ring"
              />
            </div>
          </div>

          {/* Presets Quick Bar */}
          <div className="px-4 py-2 border-b border-border/50 bg-background/50 shrink-0 overflow-x-auto">
             <div className="flex gap-2 min-w-max">
                <span className="text-xs font-medium text-muted-foreground py-1.5 mr-2">Presets:</span>
                {PRESETS.map(preset => (
                  <button
                    key={preset.name}
                    onClick={() => applyPreset(preset)}
                    className="px-3 py-1 bg-muted/30 hover:bg-muted border border-border/50 rounded-full text-xs font-medium transition-colors"
                  >
                    {preset.name}
                  </button>
                ))}
             </div>
          </div>

          {/* Scrollable Grid */}
          <div className="flex-1 min-h-0">
            <ScrollArea className="h-full w-full bg-background/50">
               <div className="p-6 pb-24">
                 <TabsContent value="all" className="mt-0 space-y-8">
                    {['hat', 'layer', 'top', 'pants', 'shoes'].map(cat => (
                      <div key={cat}>
                        <div className="flex items-center gap-2 mb-4 sticky top-0 bg-background/95 backdrop-blur z-10 py-2 border-b border-border/40">
                           <h3 className="font-semibold capitalize text-lg">{cat}s</h3>
                        </div>
                        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-3 xl:grid-cols-4 gap-4">
                          {getCategoryItems(cat).map(item => (
                            <ItemCard key={item.id} item={item} selected={isSelected(item)} onClick={() => selectItem(item)} />
                          ))}
                        </div>
                      </div>
                    ))}
                 </TabsContent>
                 
                 {['hat', 'layer', 'top', 'pants', 'shoes'].map(cat => (
                   <TabsContent key={cat} value={cat} className="mt-0">
                      <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-3 xl:grid-cols-4 gap-4">
                        {getCategoryItems(cat).map(item => (
                          <ItemCard key={item.id} item={item} selected={isSelected(item)} onClick={() => selectItem(item)} />
                        ))}
                      </div>
                   </TabsContent>
                 ))}
               </div>
            </ScrollArea>
          </div>
        </Tabs>
      </main>

    </div>
  );
}

// Individual Item Card Component
function ItemCard({ item, selected, onClick }: { item: WardrobePiece, selected: boolean, onClick: () => void }) {
  return (
    <div 
      onClick={onClick}
      className={cn(
        "group relative flex flex-col gap-3 p-3 rounded-xl border transition-all cursor-pointer overflow-hidden",
        selected 
          ? "bg-accent border-wardrobe-saffron/50 shadow-md ring-1 ring-wardrobe-saffron/20" 
          : "bg-card hover:bg-accent/50 border-border/40 hover:border-border hover:shadow-sm"
      )}
    >
      {/* Color Preview Area */}
      <div 
        className="w-full aspect-[4/3] rounded-lg relative overflow-hidden shadow-inner border border-black/5 bg-white"
      >
         {/* Display specific icon for this item type */}
         <div className="absolute inset-0 p-2 flex items-center justify-center">
           {item.category === 'hat' && <HatIcon id={item.id} className="w-full h-full" />}
           {item.category === 'layer' && <LayerIcon id={item.id} className="w-full h-full" />}
           {item.category === 'top' && <TopIcon id={item.id} className="w-full h-full" />}
           {item.category === 'pants' && <PantsIcon id={item.id} className="w-full h-full" />}
           {item.category === 'shoes' && <ShoesIcon id={item.id} className="w-full h-full" />}
         </div>

         {selected && (
           <div className="absolute inset-0 flex items-center justify-center bg-black/10 backdrop-blur-[1px]">
             <Check className="h-6 w-6 text-white drop-shadow-md" />
           </div>
         )}
      </div>

      {/* Details */}
      <div className="flex flex-col gap-0.5">
         <div className="flex justify-between items-start gap-2">
           <span className={cn("font-medium text-sm leading-tight line-clamp-1", selected ? "text-foreground" : "text-foreground/90")}>
             {item.name}
           </span>
         </div>
         
         <div className="flex items-center justify-between mt-1">
            <span className="text-xs text-muted-foreground capitalize">{item.colorName}</span>
            
            {item.owned ? (
              <Badge variant="secondary" className="text-[10px] px-1.5 h-5 bg-green-500/10 text-green-600 hover:bg-green-500/20 border-0">
                Owned
              </Badge>
            ) : (
              <Badge variant="outline" className="text-[10px] px-1.5 h-5 border-wardrobe-saffron/30 text-wardrobe-saffron bg-wardrobe-saffron/5">
                ${item.price}
              </Badge>
            )}
         </div>
      </div>
    </div>
  );
}
