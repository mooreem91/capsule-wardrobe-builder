
import { AppLayout } from "@/components/layout/AppLayout";
import { WARDROBE_DATA, Priority } from "@/lib/data";
import { CheckCircle2, Circle, ShoppingCart, Clock, Calendar } from "lucide-react";
import { useState } from "react";
import { cn } from "@/lib/utils";

export default function InventoryPage() {
  const categories = ['hat', 'layer', 'top', 'pants', 'shoes'];

  // Group items
  const getItems = (cat: string) => WARDROBE_DATA.filter(i => i.category === cat);

  // Calculate stats
  const ownedItems = WARDROBE_DATA.filter(i => i.owned).length;
  const neededItems = WARDROBE_DATA.filter(i => !i.owned).length;
  const cost = WARDROBE_DATA.filter(i => !i.owned).reduce((acc, curr) => acc + (curr.price || 0), 0);

  return (
    <AppLayout>
      <div className="space-y-12">
        <div className="flex flex-col md:flex-row justify-between items-start md:items-end gap-6 border-b border-border/40 pb-8">
          <div>
            <h1 className="text-3xl font-bold tracking-tight mb-2">Inventory</h1>
            <p className="text-muted-foreground">Manage your current wardrobe and shopping list.</p>
          </div>
          
          <div className="flex gap-6 text-sm">
            <div>
              <div className="text-muted-foreground mb-1">Owned</div>
              <div className="text-2xl font-mono font-medium">{ownedItems}</div>
            </div>
            <div>
              <div className="text-muted-foreground mb-1">Need</div>
              <div className="text-2xl font-mono font-medium text-wardrobe-saffron">{neededItems}</div>
            </div>
            <div>
              <div className="text-muted-foreground mb-1">Est. Cost</div>
              <div className="text-2xl font-mono font-medium">${cost}</div>
            </div>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-12">
           {/* Shopping List Column - Priority */}
           <div className="lg:col-span-1 space-y-8">
              <h2 className="font-medium text-lg flex items-center gap-2 text-foreground">
                <ShoppingCart className="h-5 w-5" />
                Shopping List
              </h2>
              
              <div className="space-y-8">
                {/* NOW */}
                <div className="space-y-3">
                   <div className="flex items-center justify-between">
                     <div className="text-xs font-bold tracking-wider text-muted-foreground uppercase flex items-center gap-2">
                       <span className="w-2 h-2 rounded-full bg-green-500"></span>
                       Now (In Cart)
                     </div>
                     <span className="text-xs font-mono text-muted-foreground">
                       ${WARDROBE_DATA.filter(i => i.priority === 'now').reduce((acc, i) => acc + (i.price || 0), 0)}
                     </span>
                   </div>
                   <div className="space-y-2">
                     {WARDROBE_DATA.filter(i => i.priority === 'now').map(item => (
                       <InventoryItemRow key={item.id} item={item} />
                     ))}
                   </div>
                </div>

                {/* NEXT */}
                <div className="space-y-3">
                   <div className="flex items-center justify-between">
                     <div className="text-xs font-bold tracking-wider text-muted-foreground uppercase flex items-center gap-2">
                       <span className="w-2 h-2 rounded-full bg-yellow-500"></span>
                       Next
                     </div>
                     <span className="text-xs font-mono text-muted-foreground">
                       ${WARDROBE_DATA.filter(i => i.priority === 'next').reduce((acc, i) => acc + (i.price || 0), 0)}
                     </span>
                   </div>
                   <div className="space-y-2">
                     {WARDROBE_DATA.filter(i => i.priority === 'next').map(item => (
                       <InventoryItemRow key={item.id} item={item} />
                     ))}
                   </div>
                </div>

                {/* LATER */}
                <div className="space-y-3">
                   <div className="flex items-center justify-between">
                     <div className="text-xs font-bold tracking-wider text-muted-foreground uppercase flex items-center gap-2">
                       <span className="w-2 h-2 rounded-full bg-border"></span>
                       Later
                     </div>
                     <span className="text-xs font-mono text-muted-foreground">
                       ${WARDROBE_DATA.filter(i => i.priority === 'later').reduce((acc, i) => acc + (i.price || 0), 0)}
                     </span>
                   </div>
                   <div className="space-y-2">
                     {WARDROBE_DATA.filter(i => i.priority === 'later').map(item => (
                       <InventoryItemRow key={item.id} item={item} />
                     ))}
                   </div>
                </div>
              </div>
           </div>

           {/* Full Inventory Columns */}
           <div className="lg:col-span-2 grid grid-cols-1 sm:grid-cols-2 gap-8">
              {categories.map(cat => (
                <div key={cat} className="space-y-4">
                   <h3 className="font-medium capitalize text-foreground border-b border-border/30 pb-2 flex justify-between">
                     {cat}s
                     <span className="text-xs font-normal text-muted-foreground self-center">
                       {getItems(cat).filter(i => i.owned).length}/{getItems(cat).length}
                     </span>
                   </h3>
                   <div className="space-y-2">
                      {getItems(cat).map(item => (
                        <InventoryItemRow key={item.id} item={item} showPriority />
                      ))}
                   </div>
                </div>
              ))}
           </div>
        </div>
      </div>
    </AppLayout>
  );
}

function InventoryItemRow({ item, showPriority }: { item: any, showPriority?: boolean }) {
  const [owned, setOwned] = useState(item.owned);
  
  return (
    <div className={cn(
      "flex items-center justify-between p-3 rounded-lg border transition-all",
      owned 
        ? "bg-card border-border/30 opacity-60 hover:opacity-100" 
        : "bg-card border-wardrobe-saffron/30 shadow-sm"
    )}>
      <div className="flex items-center gap-3">
        <div 
          className="w-3 h-3 rounded-full border border-border" 
          style={{ backgroundColor: item.colorHex }}
        />
        <span className={cn("text-sm", owned ? "line-through text-muted-foreground" : "font-medium")}>
          {item.name}
        </span>
      </div>
      
      <div className="flex items-center gap-3">
        {showPriority && !owned && item.priority && (
           <span className={cn(
             "text-[10px] uppercase tracking-wider font-bold px-1.5 py-0.5 rounded",
             item.priority === 'now' && "bg-green-500/10 text-green-500",
             item.priority === 'next' && "bg-yellow-500/10 text-yellow-500",
             item.priority === 'later' && "bg-border text-muted-foreground",
           )}>
             {item.priority}
           </span>
        )}
        {!owned && item.price && (
          <span className="text-xs font-mono text-muted-foreground">${item.price}</span>
        )}
        <button onClick={() => setOwned(!owned)} className="text-muted-foreground hover:text-foreground transition-colors">
          {owned ? <CheckCircle2 className="h-4 w-4" /> : <Circle className="h-4 w-4" />}
        </button>
      </div>
    </div>
  );
}
