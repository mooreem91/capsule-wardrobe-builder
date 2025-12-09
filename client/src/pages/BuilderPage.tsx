
import { AppLayout } from "@/components/layout/AppLayout";
import { OutfitBuilder } from "@/components/outfit/OutfitBuilder";

export default function Home() {
  return (
    <AppLayout>
      <div className="h-full">
        <OutfitBuilder />
      </div>
    </AppLayout>
  );
}
