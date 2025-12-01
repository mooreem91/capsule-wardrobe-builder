
import { useState, useEffect } from "react";
import { WARDROBE_DATA, WardrobePiece, PRESETS } from "@/lib/data";
import { ColorBlock } from "./ColorBlock";
import { Button } from "@/components/ui/button";
import { ChevronLeft, ChevronRight, Shuffle, Save, RotateCcw } from "lucide-react";
import { Card } from "@/components/ui/card";
import { motion, AnimatePresence } from "framer-motion";
import { cn } from "@/lib/utils";

export function OutfitBuilder() {
  // State for selected indices of each category
  const [hats, setHats] = useState(WARDROBE_DATA.filter(i => i.category === 'hat'));
  const [layers, setLayers] = useState(WARDROBE_DATA.filter(i => i.category === 'layer'));
  const [tops, setTops] = useState(WARDROBE_DATA.filter(i => i.category === 'top'));
  const [pants, setPants] = useState(WARDROBE_DATA.filter(i => i.category === 'pants'));
  const [shoes, setShoes] = useState(WARDROBE_DATA.filter(i => i.category === 'shoes'));

  const [selectedHat, setSelectedHat] = useState(0);
  const [selectedLayer, setSelectedLayer] = useState(0); // Index in the layers array
  const [selectedTop, setSelectedTop] = useState(0);
  const [selectedPants, setSelectedPants] = useState(0);
  const [selectedShoes, setSelectedShoes] = useState(0);

  // Helper to cycle
  const cycle = (current: number, max: number, direction: 'next' | 'prev') => {
    if (direction === 'next') return (current + 1) % max;
    return (current - 1 + max) % max;
  };

  const randomize = () => {
    setSelectedHat(Math.floor(Math.random() * hats.length));
    // Bias towards 'No Layer' slightly? No, purely random is fun.
    setSelectedLayer(Math.floor(Math.random() * layers.length));
    setSelectedTop(Math.floor(Math.random() * tops.length));
    setSelectedPants(Math.floor(Math.random() * pants.length));
    setSelectedShoes(Math.floor(Math.random() * shoes.length));
  };
  
  // Initial Defaults
  useEffect(() => {
    setSelectedHat(0);
    setSelectedLayer(layers.findIndex(l => l.name === 'No Layer'));
    setSelectedTop(0);
    setSelectedPants(0);
    setSelectedShoes(0);
  }, []);

  const currentHat = hats[selectedHat];
  const currentLayer = layers[selectedLayer];
  const currentTop = tops[selectedTop];
  const currentPants = pants[selectedPants];
  const currentShoes = shoes[selectedShoes];

  // Helper to get status
  const getStatus = (piece: WardrobePiece) => {
    if (piece.owned) return 'owned';
    if (piece.inCart) return 'in-cart';
    return 'needed';
  };

  // Should we show the subColor (peeking top)?
  const showPeekingTop = currentLayer.name !== 'No Layer';

  return (
    <div className="flex flex-col lg:flex-row gap-12 max-w-6xl mx-auto items-start">
      {/* Builder Stack */}
      <div className="flex-1 w-full max-w-xl mx-auto">
        <div className="bg-card border border-border/50 rounded-xl p-8 shadow-2xl shadow-black/40">
          <div className="flex justify-between items-center mb-8">
            <h2 className="text-xl font-medium tracking-tight">Outfit Stack</h2>
            <div className="flex gap-2">
              <Button variant="outline" size="icon" onClick={randomize} title="Randomize">
                <Shuffle className="h-4 w-4" />
              </Button>
              {/* <Button variant="outline" size="icon" title="Save Preset">
                <Save className="h-4 w-4" />
              </Button> */}
            </div>
          </div>

          <div className="space-y-6">
            {/* Hat Control */}
            <ControlRow 
              onPrev={() => setSelectedHat(cycle(selectedHat, hats.length, 'prev'))}
              onNext={() => setSelectedHat(cycle(selectedHat, hats.length, 'next'))}
            >
              <ColorBlock 
                color={currentHat.colorHex} 
                name={currentHat.name} 
                heightClass="h-10" 
                label="Headwear"
                status={getStatus(currentHat)}
              />
            </ControlRow>

            {/* Layer Control */}
            <ControlRow 
              onPrev={() => setSelectedLayer(cycle(selectedLayer, layers.length, 'prev'))}
              onNext={() => setSelectedLayer(cycle(selectedLayer, layers.length, 'next'))}
            >
              <ColorBlock 
                color={currentLayer.colorHex} 
                name={currentLayer.name} 
                heightClass="h-20" 
                label="Layer"
                subColor={showPeekingTop ? currentTop.colorHex : undefined}
                status={getStatus(currentLayer)}
              />
            </ControlRow>

            {/* Top Control */}
            <ControlRow 
              onPrev={() => setSelectedTop(cycle(selectedTop, tops.length, 'prev'))}
              onNext={() => setSelectedTop(cycle(selectedTop, tops.length, 'next'))}
            >
              <ColorBlock 
                color={currentTop.colorHex} 
                name={currentTop.name} 
                heightClass="h-24" 
                label="Top"
                status={getStatus(currentTop)}
              />
            </ControlRow>

            {/* Pants Control */}
            <ControlRow 
              onPrev={() => setSelectedPants(cycle(selectedPants, pants.length, 'prev'))}
              onNext={() => setSelectedPants(cycle(selectedPants, pants.length, 'next'))}
            >
              <ColorBlock 
                color={currentPants.colorHex} 
                name={currentPants.name} 
                heightClass="h-32" 
                label="Bottom"
                status={getStatus(currentPants)}
              />
            </ControlRow>

            {/* Shoes Control */}
            <ControlRow 
              onPrev={() => setSelectedShoes(cycle(selectedShoes, shoes.length, 'prev'))}
              onNext={() => setSelectedShoes(cycle(selectedShoes, shoes.length, 'next'))}
            >
              <ColorBlock 
                color={currentShoes.colorHex} 
                name={currentShoes.name} 
                heightClass="h-12" 
                label="Footwear"
                status={getStatus(currentShoes)}
              />
            </ControlRow>
          </div>
          
          {/* Summary Footer */}
          <div className="mt-8 pt-6 border-t border-border/50 flex justify-between items-end text-sm text-muted-foreground">
             <div className="flex flex-col gap-1">
               <span>Total Est. Price (New Items)</span>
               <span className="text-foreground font-semibold text-lg">
                 ${[currentHat, currentLayer, currentTop, currentPants, currentShoes]
                    .filter(p => !p.owned && p.price)
                    .reduce((sum, p) => sum + (p.price || 0), 0)
                  }
               </span>
             </div>
             <div className="text-right">
                <div className="flex gap-2 mb-1 justify-end">
                  {[currentHat, currentLayer, currentTop, currentPants, currentShoes].map((p, i) => (
                    !p.owned && (
                      <span key={i} className={cn(
                        "inline-flex items-center px-2 py-0.5 rounded text-[10px] font-bold border",
                        p.inCart 
                          ? "bg-yellow-500/10 text-yellow-500 border-yellow-500/20" 
                          : "bg-wardrobe-saffron/10 text-wardrobe-saffron border-wardrobe-saffron/20"
                      )}>
                        {p.inCart ? 'CART' : 'NEED'} {p.category.toUpperCase()}
                      </span>
                    )
                  ))}
                </div>
             </div>
          </div>
        </div>
      </div>

      {/* Presets Panel */}
      <div className="w-full lg:w-80 space-y-6">
        <div className="flex items-center justify-between">
           <h3 className="font-medium text-lg">Quick Formulas</h3>
        </div>
        <div className="grid grid-cols-1 gap-3">
          {PRESETS.map((preset) => (
            <button
              key={preset.name}
              onClick={() => {
                // Logic to load preset
                const h = hats.findIndex(i => i.id === preset.pieces.hat);
                if (h !== -1) setSelectedHat(h);
                
                const l = layers.findIndex(i => i.id === preset.pieces.layer);
                if (l !== -1) setSelectedLayer(l);
                else setSelectedLayer(layers.findIndex(i => i.name === 'No Layer'));

                const t = tops.findIndex(i => i.id === preset.pieces.top);
                if (t !== -1) setSelectedTop(t);

                const p = pants.findIndex(i => i.id === preset.pieces.pants);
                if (p !== -1) setSelectedPants(p);

                const s = shoes.findIndex(i => i.id === preset.pieces.shoes);
                if (s !== -1) setSelectedShoes(s);
              }}
              className="group flex items-center gap-3 p-3 bg-card/50 hover:bg-card border border-border/40 hover:border-border rounded-lg transition-all text-left"
            >
              <div className="flex -space-x-2">
                {preset.pieces.hat && <div className="w-6 h-6 rounded-full border border-background" style={{ backgroundColor: WARDROBE_DATA.find(i => i.id === preset.pieces.hat)?.colorHex }} />}
                {preset.pieces.layer && <div className="w-6 h-6 rounded-full border border-background" style={{ backgroundColor: WARDROBE_DATA.find(i => i.id === preset.pieces.layer)?.colorHex }} />}
                <div className="w-6 h-6 rounded-full border border-background" style={{ backgroundColor: WARDROBE_DATA.find(i => i.id === preset.pieces.top)?.colorHex }} />
                <div className="w-6 h-6 rounded-full border border-background" style={{ backgroundColor: WARDROBE_DATA.find(i => i.id === preset.pieces.pants)?.colorHex }} />
              </div>
              <span className="text-sm font-medium group-hover:text-wardrobe-saffron transition-colors">{preset.name}</span>
            </button>
          ))}
        </div>

        <div className="p-4 bg-wardrobe-charcoal/10 rounded-lg border border-dashed border-border">
          <p className="text-xs text-muted-foreground leading-relaxed">
            <strong className="text-foreground">Pro Tip:</strong> Use the arrow keys next to each layer to cycle through your options. Some pairings are automatically flagged in the Generator view.
          </p>
        </div>
      </div>
    </div>
  );
}

function ControlRow({ children, onPrev, onNext }: { children: React.ReactNode, onPrev: () => void, onNext: () => void }) {
  return (
    <div className="flex items-center gap-4">
      <Button variant="ghost" size="icon" onClick={onPrev} className="h-8 w-8 rounded-full shrink-0 opacity-50 hover:opacity-100">
        <ChevronLeft className="h-4 w-4" />
      </Button>
      <div className="flex-1 min-w-0">
        {children}
      </div>
      <Button variant="ghost" size="icon" onClick={onNext} className="h-8 w-8 rounded-full shrink-0 opacity-50 hover:opacity-100">
        <ChevronRight className="h-4 w-4" />
      </Button>
    </div>
  );
}
