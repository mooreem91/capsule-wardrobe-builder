
import { AppLayout } from "@/components/layout/AppLayout";
import { WARDROBE_DATA } from "@/lib/data";
import { X } from "lucide-react";
import { useState } from "react";
import { HatIcon, LayerIcon, TopIcon, PantsIcon, ShoesIcon } from "@/components/outfit/ClothingIcons";

export default function InventoryPage() {
  const [items, setItems] = useState(WARDROBE_DATA.filter(i => i.name !== 'No Layer'));
  const categories = ['hat', 'layer', 'top', 'pants', 'shoes'];

  const getItems = (cat: string) => items.filter(i => i.category === cat);

  const deleteItem = (id: string) => {
    setItems(prev => prev.filter(i => i.id !== id));
  };

  return (
    <AppLayout>
      <div className="space-y-8">
        <div className="border-b border-border/40 pb-6">
          <h1 className="text-3xl font-bold tracking-tight mb-2">Inventory</h1>
          <p className="text-muted-foreground">Your wardrobe items. Click the X to remove.</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5 gap-8">
          {categories.map(cat => (
            <div key={cat} className="space-y-4">
              <h3 className="font-semibold capitalize text-lg border-b border-border/30 pb-2">
                {cat}s ({getItems(cat).length})
              </h3>
              <div className="space-y-3">
                {getItems(cat).map(item => (
                  <div 
                    key={item.id} 
                    className="group relative flex items-center gap-3 p-3 rounded-lg border border-border/30 bg-card hover:border-border transition-all"
                  >
                    <div className="w-12 h-12 rounded bg-white border border-black/5 flex items-center justify-center overflow-hidden shrink-0">
                      {item.category === 'hat' && <HatIcon id={item.id} className="w-full h-full" />}
                      {item.category === 'layer' && <LayerIcon id={item.id} className="w-full h-full" />}
                      {item.category === 'top' && <TopIcon id={item.id} className="w-full h-full" />}
                      {item.category === 'pants' && <PantsIcon id={item.id} className="w-full h-full" />}
                      {item.category === 'shoes' && <ShoesIcon id={item.id} className="w-full h-full" />}
                    </div>
                    
                    <div className="flex-1 min-w-0">
                      <div className="font-medium text-sm truncate">{item.name}</div>
                      <div className="text-xs text-muted-foreground capitalize">{item.colorName}</div>
                    </div>

                    <button 
                      onClick={() => deleteItem(item.id)}
                      className="opacity-0 group-hover:opacity-100 absolute top-1 right-1 p-1 rounded-full bg-red-500 hover:bg-red-600 text-white transition-all"
                      data-testid={`delete-item-${item.id}`}
                    >
                      <X className="h-3 w-3" />
                    </button>
                  </div>
                ))}
                {getItems(cat).length === 0 && (
                  <div className="text-sm text-muted-foreground italic py-4 text-center">No items</div>
                )}
              </div>
            </div>
          ))}
        </div>
      </div>
    </AppLayout>
  );
}
