import { getRegistration } from "@/lib/api";
import { BarcodeDisplay } from "@/components/BarcodeDisplay";
import Link from "next/link";
import { notFound } from "next/navigation";

interface Props {
  params: Promise<{ id: string }>;
}

export default async function PersonDetailPage({ params }: Props) {
  const { id } = await params;
  let registration;
  try {
    registration = await getRegistration(Number(id));
  } catch {
    notFound();
  }

  return (
    <div className="max-w-lg mx-auto space-y-6">
      <div className="flex items-center gap-3">
        <Link href="/people" className="text-sm text-gray-500 hover:text-gray-700">
          ← Back to People
        </Link>
      </div>
      <h1 className="text-2xl font-bold text-gray-900">Person Detail</h1>

      <BarcodeDisplay registration={registration} />

      <div className="bg-white border border-gray-200 rounded-xl p-6 shadow-sm space-y-3 text-sm">
        <h2 className="font-semibold text-gray-800">Full Information</h2>
        <Row label="ID" value={String(registration.id)} />
        <Row label="Code" value={registration.reg_code} mono />
        <Row label="Name" value={registration.name} />
        <Row label="Email" value={registration.email} />
        <Row label="Phone" value={registration.phone ?? "—"} />
        <Row label="Organization" value={registration.organization ?? "—"} />
        {registration.notes && <Row label="Notes" value={registration.notes} />}
        <Row label="Registered" value={new Date(registration.created_at).toLocaleString()} />
      </div>
    </div>
  );
}

function Row({ label, value, mono }: { label: string; value: string; mono?: boolean }) {
  return (
    <div className="flex gap-4">
      <span className="w-28 flex-shrink-0 text-gray-500">{label}</span>
      <span className={`text-gray-900 break-all ${mono ? "font-mono text-indigo-700" : ""}`}>
        {value}
      </span>
    </div>
  );
}
