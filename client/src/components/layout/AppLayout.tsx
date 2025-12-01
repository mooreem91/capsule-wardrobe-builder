
import { Link, useLocation } from "wouter";
import { Layers, Archive, LayoutGrid } from "lucide-react";
import { cn } from "@/lib/utils";

export function AppLayout({ children }: { children: React.ReactNode }) {
  const [location] = useLocation();

  const navItems = [
    { path: "/", icon: Layers, label: "Builder" },
    { path: "/generator", icon: LayoutGrid, label: "Generator" },
    { path: "/inventory", icon: Archive, label: "Inventory" },
  ];

  return (
    <div className="min-h-screen bg-background text-foreground font-sans selection:bg-wardrobe-saffron selection:text-white">
      <header className="border-b border-border/40 bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60 sticky top-0 z-50">
        <div className="container mx-auto flex h-16 items-center justify-between px-4">
          <div className="flex items-center gap-2 font-semibold text-lg tracking-tight">
            <div className="h-6 w-6 bg-wardrobe-saffron rounded-sm" />
            <span>Capsule<span className="text-muted-foreground">Builder</span></span>
          </div>
          
          <nav className="hidden md:flex items-center gap-6">
            {navItems.map((item) => (
              <Link key={item.path} href={item.path} className={cn(
                "flex items-center gap-2 text-sm font-medium transition-colors hover:text-foreground",
                location === item.path ? "text-foreground" : "text-muted-foreground"
              )}>
                <item.icon className="h-4 w-4" />
                {item.label}
              </Link>
            ))}
          </nav>

          <div className="md:hidden">
            {/* Mobile Menu Placeholder */}
          </div>
        </div>
      </header>

      <main className="container mx-auto px-4 py-8 pb-24 md:pb-8">
        {children}
      </main>
      
      {/* Mobile Bottom Nav */}
      <nav className="md:hidden fixed bottom-0 left-0 right-0 border-t border-border bg-background z-50 pb-safe">
        <div className="flex justify-around items-center h-16">
          {navItems.map((item) => (
            <Link key={item.path} href={item.path} className={cn(
              "flex flex-col items-center justify-center w-full h-full gap-1 text-[10px] font-medium transition-colors",
              location === item.path ? "text-foreground" : "text-muted-foreground"
            )}>
              <item.icon className="h-5 w-5" />
              {item.label}
            </Link>
          ))}
        </div>
      </nav>
    </div>
  );
}
