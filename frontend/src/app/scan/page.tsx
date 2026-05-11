import { ScannerView } from "@/components/ScannerView";

export const metadata = { title: "Scan Barcode | RegSystem" };

export default function ScanPage() {
  return (
    <div className="max-w-lg mx-auto">
      <h1 className="text-2xl font-bold text-gray-900 mb-6">Scan Barcode</h1>
      <ScannerView />
    </div>
  );
}
