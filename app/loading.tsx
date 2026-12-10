import ShopSavyLoader from "@/components/ShopSavyLoader";

export default function Loading() {
  return (
    <div className="min-h-screen flex items-center justify-center bg-slate-50">
      <ShopSavyLoader label="Loading ShopSavy..." />
    </div>
  );
}
