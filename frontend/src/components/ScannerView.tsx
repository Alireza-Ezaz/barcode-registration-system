"use client";

import { useEffect, useRef, useState } from "react";
import { BrowserMultiFormatReader } from "@zxing/browser";
import { lookupCode, Registration } from "@/lib/api";
import { BarcodeDisplay } from "./BarcodeDisplay";

type Status = "idle" | "scanning" | "found" | "error";

export function ScannerView() {
  const videoRef = useRef<HTMLVideoElement>(null);
  const readerRef = useRef<BrowserMultiFormatReader | null>(null);
  const controlsRef = useRef<{ stop(): void } | null>(null);

  const [status, setStatus] = useState<Status>("idle");
  const [result, setResult] = useState<Registration | null>(null);
  const [errorMsg, setErrorMsg] = useState<string>("");

  function stopScanner() {
    controlsRef.current?.stop();
    controlsRef.current = null;
  }

  async function startScanner() {
    setStatus("scanning");
    setResult(null);
    setErrorMsg("");

    if (!readerRef.current) {
      readerRef.current = new BrowserMultiFormatReader();
    }

    try {
      const devices = await BrowserMultiFormatReader.listVideoInputDevices();
      if (devices.length === 0) {
        setErrorMsg("No camera found on this device.");
        setStatus("error");
        return;
      }

      const controls = await readerRef.current.decodeFromVideoDevice(
        undefined,
        videoRef.current!,
        async (result, err) => {
          if (!result) return;
          const code = result.getText();
          stopScanner();
          try {
            const reg = await lookupCode(code);
            setResult(reg);
            setStatus("found");
          } catch (e) {
            setErrorMsg(e instanceof Error ? e.message : "Code not found");
            setStatus("error");
          }
        }
      );
      controlsRef.current = controls;
    } catch (e) {
      setErrorMsg(
        e instanceof Error ? e.message : "Camera access denied or unavailable."
      );
      setStatus("error");
    }
  }

  function reset() {
    stopScanner();
    setStatus("idle");
    setResult(null);
    setErrorMsg("");
  }

  useEffect(() => {
    return () => stopScanner();
  }, []);

  return (
    <div className="space-y-6">
      {status === "idle" && (
        <div className="text-center space-y-4">
          <p className="text-gray-600">Point your camera at a barcode to look up a registrant.</p>
          <button
            onClick={startScanner}
            className="bg-indigo-600 hover:bg-indigo-700 text-white font-medium px-6 py-2.5 rounded-lg transition-colors"
          >
            Start Scanner
          </button>
        </div>
      )}

      {status === "scanning" && (
        <div className="space-y-3">
          <div className="relative rounded-xl overflow-hidden bg-black aspect-video max-w-lg mx-auto">
            <video ref={videoRef} className="w-full h-full object-cover" />
            <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
              <div className="border-2 border-indigo-400 rounded-lg w-56 h-24 opacity-70" />
            </div>
          </div>
          <div className="text-center">
            <button onClick={reset} className="text-sm text-gray-500 hover:text-gray-700 underline">
              Cancel
            </button>
          </div>
        </div>
      )}

      {status === "found" && result && (
        <div className="space-y-4">
          <div className="text-center">
            <p className="text-green-600 font-medium">Barcode scanned successfully!</p>
          </div>
          <BarcodeDisplay registration={result} />
          <div className="text-center">
            <button
              onClick={reset}
              className="text-sm text-indigo-600 hover:underline"
            >
              Scan another
            </button>
          </div>
        </div>
      )}

      {status === "error" && (
        <div className="text-center space-y-4">
          <div className="bg-red-50 border border-red-200 text-red-700 rounded-lg px-4 py-3 text-sm inline-block">
            {errorMsg}
          </div>
          <div>
            <button
              onClick={reset}
              className="text-sm text-indigo-600 hover:underline"
            >
              Try again
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
