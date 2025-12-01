
import { AppLayout } from "@/components/layout/AppLayout";
import { OutfitBuilder } from "@/components/outfit/OutfitBuilder";

export default function Home() {
  return (
    <AppLayout>
      <div className="space-y-8">
        <div className="text-center space-y-2 mb-12">
          <h1 className="text-3xl md:text-4xl font-bold tracking-tight">Capsule Wardrobe</h1>
          <p className="text-muted-foreground max-w-md mx-auto">
            Build, visualize, and plan your daily fits. Minimalist tools for a deliberate style.
          </p>
        </div>
        <OutfitBuilder />
      </div>
    </AppLayout>
  );
}
