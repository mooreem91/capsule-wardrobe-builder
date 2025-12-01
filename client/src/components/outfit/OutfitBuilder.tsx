
import { useState, useEffect } from "react";
import { WARDROBE_DATA, WardrobePiece, PRESETS, Preset } from "@/lib/data";
import { HatIcon, LayerIcon, TopIcon, PantsIcon, ShoesIcon } from "./ClothingIcons";
import { Button } from "@/components/ui/button";
import { Shuffle, Save, ShoppingBag, Check, AlertCircle, X } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import { cn } from "@/lib/utils";
import { ScrollArea } from "@/components/ui/scroll-area";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";

export function OutfitBuilder() {
  // Selection State
  const [selectedIndices, setSelectedIndices] = useState({
    hat: 0,
    layer: WARDROBE_DATA.filter(i => i.category === 'layer').findIndex(l => l.name === 'No Layer'),
    top: 0,
    pants: 0,
    shoes: 0
  });

  // Filtered Data
  const hats = WARDROBE_DATA.filter(i => i.category === 'hat');
  const layers = WARDROBE_DATA.filter(i => i.category === 'layer');
  const tops = WARDROBE_DATA.filter(i => i.category === 'top');
  const pants = WARDROBE_DATA.filter(i => i.category === 'pants');
  const shoes = WARDROBE_DATA.filter(i => i.category === 'shoes');

  // Active Category for "Picker" view
  const [activeCategory, setActiveCategory] = useState<'hat' | 'layer' | 'top' | 'pants' | 'shoes' | null>('layer');

  // Randomize Function
  const randomize = () => {
    setSelectedIndices({
      hat: Math.floor(Math.random() * hats.length),
      layer: Math.floor(Math.random() * layers.length),
      top: Math.floor(Math.random() * tops.length),
      pants: Math.floor(Math.random() * pants.length),
      shoes: Math.floor(Math.random() * shoes.length)
    });
  };

  // Current Selection Objects
  const currentHat = hats[selectedIndices.hat];
  const currentLayer = layers[selectedIndices.layer];
  const currentTop = tops[selectedIndices.top];
  const currentPants = pants[selectedIndices.pants];
  const currentShoes = shoes[selectedIndices.shoes];

  const currentOutfit = [currentHat, currentLayer, currentTop, currentPants, currentShoes];
  const totalCost = currentOutfit
    .filter(p => !p.owned && p.price)
    .reduce((sum, p) => sum + (p.price || 0), 0);

  const itemsNeeded = currentOutfit.filter(p => !p.owned).length;

  // Helper to get data for active category
  const getActiveCategoryData = () => {
    switch (activeCategory) {
      case 'hat': return { items: hats, current: selectedIndices.hat, set: (i: number) => setSelectedIndices(p => ({...p, hat: i})) };
      case 'layer': return { items: layers, current: selectedIndices.layer, set: (i: number) => setSelectedIndices(p => ({...p, layer: i})) };
      case 'top': return { items: tops, current: selectedIndices.top, set: (i: number) => setSelectedIndices(p => ({...p, top: i})) };
      case 'pants': return { items: pants, current: selectedIndices.pants, set: (i: number) => setSelectedIndices(p => ({...p, pants: i})) };
      case 'shoes': return { items: shoes, current: selectedIndices.shoes, set: (i: number) => setSelectedIndices(p => ({...p, shoes: i})) };
      default: return null;
    }
  };

  const activeData = getActiveCategoryData();

  return (
    <div className="flex flex-col lg:flex-row h-[calc(100vh-8rem)] gap-6">
      {/* LEFT: Visual Mannequin (Interactive) */}
      <div className="flex-1 bg-card/30 border border-border/50 rounded-3xl relative overflow-hidden backdrop-blur-sm flex items-center justify-center p-8 lg:p-12 transition-all duration-500">
        {/* Background Ambient Light */}
        <div 
          className="absolute inset-0 opacity-20 transition-colors duration-700 blur-3xl"
          style={{ 
            background: `radial-gradient(circle at center, ${currentLayer.colorHex !== 'transparent' ? currentLayer.colorHex : currentTop.colorHex} 0%, transparent 70%)` 
          }} 
        />

        <div className="relative z-10 flex flex-col items-center w-full max-w-[280px] gap-1">
          {/* HAT */}
          <div 
            onClick={() => setActiveCategory('hat')}
            className={cn(
              "w-24 h-16 cursor-pointer transition-transform hover:scale-105 active:scale-95",
              activeCategory === 'hat' && "ring-2 ring-wardrobe-saffron ring-offset-2 ring-offset-background rounded-lg"
            )}
          >
            <HatIcon color={currentHat.colorHex} />
          </div>

          {/* TORSO (Layer + Top) */}
          <div className="relative w-full h-48 flex justify-center -mt-2">
            {/* Top (Underneath) */}
            <div 
              onClick={() => setActiveCategory('top')}
              className={cn(
                "absolute top-2 w-32 h-40 z-0 cursor-pointer transition-transform hover:scale-105",
                activeCategory === 'top' && "ring-2 ring-wardrobe-saffron ring-offset-2 ring-offset-background rounded-lg z-20"
              )}
            >
              <TopIcon color={currentTop.colorHex} />
            </div>

            {/* Layer (Over) */}
            {currentLayer.name !== 'No Layer' && (
              <div 
                onClick={() => setActiveCategory('layer')}
                className={cn(
                  "absolute top-0 w-40 h-48 z-10 cursor-pointer transition-transform hover:scale-105",
                  activeCategory === 'layer' && "ring-2 ring-wardrobe-saffron ring-offset-2 ring-offset-background rounded-lg z-20"
                )}
              >
                <LayerIcon color={currentLayer.colorHex} />
              </div>
            )}
            
            {/* Hit area for layer if it's 'No Layer' so you can still select it */}
            {currentLayer.name === 'No Layer' && (
               <button 
                 onClick={() => setActiveCategory('layer')}
                 className={cn(
                   "absolute -right-12 top-10 p-2 text-xs text-muted-foreground border border-dashed border-border rounded-md hover:text-foreground hover:border-foreground transition-colors",
                   activeCategory === 'layer' && "text-wardrobe-saffron border-wardrobe-saffron"
                 )}
               >
                 + Add Layer
               </button>
            )}
          </div>

          {/* PANTS */}
          <div 
            onClick={() => setActiveCategory('pants')}
            className={cn(
              "w-36 h-48 -mt-4 z-0 cursor-pointer transition-transform hover:scale-105",
              activeCategory === 'pants' && "ring-2 ring-wardrobe-saffron ring-offset-2 ring-offset-background rounded-lg"
            )}
          >
            <PantsIcon color={currentPants.colorHex} />
          </div>

          {/* SHOES */}
          <div 
            onClick={() => setActiveCategory('shoes')}
            className={cn(
              "w-40 h-16 -mt-2 cursor-pointer transition-transform hover:scale-105",
              activeCategory === 'shoes' && "ring-2 ring-wardrobe-saffron ring-offset-2 ring-offset-background rounded-lg"
            )}
          >
            <ShoesIcon color={currentShoes.colorHex} />
          </div>
        </div>
        
        {/* Floating Stats */}
        <div className="absolute bottom-6 left-6 right-6 flex justify-between items-end">
           <div className="text-xs font-mono text-muted-foreground space-y-1">
             {itemsNeeded > 0 && (
               <div className="flex items-center gap-2 text-wardrobe-saffron">
                 <ShoppingBag className="h-3 w-3" />
                 <span>{itemsNeeded} items to buy</span>
               </div>
             )}
             {totalCost > 0 && (
               <div className="text-lg font-bold text-foreground">${totalCost}</div>
             )}
           </div>
           
           <Button variant="outline" size="icon" onClick={randomize} className="rounded-full h-12 w-12 bg-background/50 backdrop-blur hover:bg-background">
             <Shuffle className="h-5 w-5" />
           </Button>
        </div>
      </div>

      {/* RIGHT: Selection & Inventory Panel */}
      <div className="w-full lg:w-[400px] flex flex-col gap-4">
        <div className="bg-card border border-border/50 rounded-xl flex-1 flex flex-col overflow-hidden shadow-xl">
          <div className="p-4 border-b border-border/50 flex items-center justify-between bg-muted/20">
            <h3 className="font-semibold tracking-tight flex items-center gap-2">
              <span className="w-2 h-2 rounded-full bg-wardrobe-saffron" />
              {activeCategory ? activeCategory.charAt(0).toUpperCase() + activeCategory.slice(1) : "Select Item"}
            </h3>
            <div className="flex gap-1">
               {['hat', 'layer', 'top', 'pants', 'shoes'].map(c => (
                 <button 
                   key={c}
                   onClick={() => setActiveCategory(c as any)}
                   className={cn(
                     "w-2 h-2 rounded-full transition-all",
                     activeCategory === c ? "bg-foreground scale-125" : "bg-border hover:bg-muted-foreground"
                   )}
                   title={c}
                 />
               ))}
            </div>
          </div>

          <ScrollArea className="flex-1 p-4">
            {activeData ? (
              <div className="grid grid-cols-1 gap-3">
                {activeData.items.map((item, idx) => {
                  const isSelected = activeData.current === idx;
                  return (
                    <motion.div
                      key={item.id}
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ delay: idx * 0.05 }}
                      onClick={() => activeData.set(idx)}
                      className={cn(
                        "group cursor-pointer rounded-lg border p-3 flex items-center gap-4 transition-all relative overflow-hidden",
                        isSelected 
                          ? "bg-accent border-wardrobe-saffron/50 shadow-sm" 
                          : "bg-card/50 border-border/40 hover:bg-accent/50 hover:border-border"
                      )}
                    >
                      {/* Color Swatch */}
                      <div 
                        className="w-10 h-10 rounded-md shadow-inner border border-black/10 shrink-0"
                        style={{ backgroundColor: item.colorHex }} 
                      />
                      
                      <div className="flex-1 min-w-0">
                        <div className="flex items-center gap-2">
                           <span className={cn("font-medium text-sm truncate", isSelected ? "text-foreground" : "text-muted-foreground group-hover:text-foreground")}>
                             {item.name}
                           </span>
                           {item.owned ? (
                             <Check className="h-3 w-3 text-green-500/70" />
                           ) : (
                             <span className="text-[10px] px-1.5 py-0.5 bg-wardrobe-saffron/10 text-wardrobe-saffron rounded border border-wardrobe-saffron/20 font-mono">
                               ${item.price}
                             </span>
                           )}
                        </div>
                        <div className="text-xs text-muted-foreground/60 truncate mt-0.5">
                          {item.colorName} • {item.priority ? item.priority.toUpperCase() : 'OWNED'}
                        </div>
                      </div>

                      {isSelected && (
                        <motion.div 
                          layoutId="active-check"
                          className="w-1 h-full absolute left-0 top-0 bg-wardrobe-saffron" 
                        />
                      )}
                    </motion.div>
                  );
                })}
              </div>
            ) : (
              <div className="h-full flex items-center justify-center text-muted-foreground">
                Select a piece on the mannequin to change it.
              </div>
            )}
          </ScrollArea>
        </div>

        {/* Presets Quick Access */}
        <div className="bg-card border border-border/50 rounded-xl p-4 shrink-0">
           <h4 className="text-xs font-bold text-muted-foreground uppercase tracking-wider mb-3">Quick Formulas</h4>
           <div className="flex gap-2 overflow-x-auto pb-2 scrollbar-hide">
              {PRESETS.map(preset => (
                <button
                  key={preset.name}
                  onClick={() => applyPreset(preset, hats, layers, tops, pants, shoes, setSelectedIndices)}
                  className="shrink-0 px-3 py-2 bg-muted/30 hover:bg-muted border border-border/50 rounded-md text-xs font-medium transition-colors whitespace-nowrap"
                >
                  {preset.name}
                </button>
              ))}
           </div>
        </div>
      </div>
    </div>
  );
}

// Helper to apply preset
function applyPreset(
  preset: Preset, 
  hats: WardrobePiece[], 
  layers: WardrobePiece[], 
  tops: WardrobePiece[], 
  pants: WardrobePiece[], 
  shoes: WardrobePiece[],
  setIndices: any
) {
  const h = hats.findIndex(i => i.id === preset.pieces.hat);
  const l = layers.findIndex(i => i.id === preset.pieces.layer);
  const t = tops.findIndex(i => i.id === preset.pieces.top);
  const p = pants.findIndex(i => i.id === preset.pieces.pants);
  const s = shoes.findIndex(i => i.id === preset.pieces.shoes);

  setIndices({
    hat: h !== -1 ? h : 0,
    layer: l !== -1 ? l : layers.findIndex(i => i.name === 'No Layer'),
    top: t !== -1 ? t : 0,
    pants: p !== -1 ? p : 0,
    shoes: s !== -1 ? s : 0,
  });
}
