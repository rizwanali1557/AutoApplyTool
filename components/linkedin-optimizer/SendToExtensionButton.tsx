"use client";

import { useEffect, useState } from "react";
import { Puzzle, X } from "lucide-react";
import type { OptimizeLinkedInResponse } from "@/types/linkedin";

const BRIDGE_EVENT = "CAREERSHIELD_SEND_TO_EXTENSION";
const ACK_EVENT = "careershield-extension-ack";

interface Props {
  result: OptimizeLinkedInResponse;
  onSent?: () => void;
}

export default function SendToExtensionButton({ result, onSent }: Props) {
  const [extensionReady, setExtensionReady] = useState(false);
  const [showModal, setShowModal] = useState(false);
  const [sent, setSent] = useState(false);

  useEffect(() => {
    const ready =
      document.documentElement.getAttribute("data-careershield-extension") ===
      "1";
    setExtensionReady(ready);

    const onAck = () => {
      setSent(true);
      onSent?.();
      setTimeout(() => setSent(false), 3000);
    };
    window.addEventListener(ACK_EVENT, onAck);
    return () => window.removeEventListener(ACK_EVENT, onAck);
  }, [onSent]);

  const send = () => {
    if (!extensionReady) {
      setShowModal(true);
      return;
    }

    window.postMessage(
      { type: BRIDGE_EVENT, payload: result },
      window.location.origin
    );

    setTimeout(() => {
      if (!sent) setSent(true);
    }, 400);
  };

  return (
    <>
      <button
        type="button"
        onClick={send}
        className="flex flex-1 items-center justify-center gap-2 rounded-xl border border-accent-violet/30 bg-accent-violet/10 px-4 py-3 text-sm font-semibold text-accent-violet transition-all hover:bg-accent-violet/20"
      >
        <Puzzle className="h-4 w-4" />
        {sent ? "Sent to extension!" : "Send to Extension"}
      </button>

      {showModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 p-4 backdrop-blur-sm">
          <div className="relative max-w-sm rounded-2xl border border-white/10 bg-deck p-6 shadow-2xl">
            <button
              type="button"
              onClick={() => setShowModal(false)}
              className="absolute right-3 top-3 text-white/40 hover:text-white"
            >
              <X className="h-5 w-5" />
            </button>
            <Puzzle className="mb-3 h-8 w-8 text-accent-violet" />
            <h4 className="font-display text-lg font-semibold text-white">
              Extension required
            </h4>
            <p className="mt-2 text-sm text-white/50">
              Install the CareerShield Auto Apply extension to fill this directly
              into LinkedIn.
            </p>
            <a
              href="#"
              className="mt-4 inline-block text-sm text-accent-violet hover:underline"
              onClick={(e) => e.preventDefault()}
            >
              Install extension (coming to Chrome Web Store)
            </a>
          </div>
        </div>
      )}
    </>
  );
}
