"use client";

import { Registration, barcodeUrl } from "@/lib/api";
import Image from "next/image";

interface Props {
  registration: Registration;
}

export function BarcodeDisplay({ registration }: Props) {
  const imgUrl = barcodeUrl(registration.barcode_path);

  return (
    <div className="bg-white border border-gray-200 rounded-xl p-6 space-y-4 max-w-sm mx-auto text-center shadow-sm">
      <div>
        <p className="text-xs text-gray-500 uppercase tracking-wider">Registration Code</p>
        <p className="text-2xl font-mono font-bold text-indigo-700 mt-1">{registration.reg_code}</p>
      </div>
      <div className="bg-gray-50 rounded-lg p-4 flex justify-center">
        <Image
          src={imgUrl}
          alt={`Barcode for ${registration.reg_code}`}
          width={280}
          height={100}
          unoptimized
          className="max-w-full"
        />
      </div>
      <a
        href={imgUrl}
        download={`${registration.reg_code}.png`}
        className="inline-block bg-indigo-600 hover:bg-indigo-700 text-white text-sm font-medium px-5 py-2 rounded-lg transition-colors"
      >
        Download Barcode
      </a>
      <div className="text-left text-sm text-gray-600 space-y-1 border-t pt-4">
        <p><span className="font-medium text-gray-800">Name:</span> {registration.name}</p>
        <p><span className="font-medium text-gray-800">Email:</span> {registration.email}</p>
        {registration.organization && (
          <p><span className="font-medium text-gray-800">Organization:</span> {registration.organization}</p>
        )}
      </div>
    </div>
  );
}
