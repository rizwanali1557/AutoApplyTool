"use client";

import { RefreshCw, Radio, WifiOff } from "lucide-react";

interface Props {
  extensionReady: boolean;
  liveSync: boolean;
  onToggleLive: () => void;
  onSyncNow: () => void;
  syncing: boolean;
  lastSync: Date | null;
  syncMessage: string | null;
}

export default function LiveSyncBar({
  extensionReady,
  liveSync,
  onToggleLive,
  onSyncNow,
  syncing,
  lastSync,
  syncMessage,
}: Props) {
  return (
    <div className="mb-6 rounded-2xl border border-white/10 bg-white/[0.04] p-4 backdrop-blur-xl">
      <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <div className="flex items-start gap-3">
          <div
            className={`mt-0.5 flex h-9 w-9 shrink-0 items-center justify-center rounded-xl ${
              extensionReady
                ? "bg-accent-teal/15 text-accent-teal"
                : "bg-white/5 text-white/30"
            }`}
          >
            {extensionReady ? (
              <Radio className={`h-4 w-4 ${liveSync ? "animate-pulse" : ""}`} />
            ) : (
              <WifiOff className="h-4 w-4" />
            )}
          </div>
          <div>
            <p className="text-sm font-medium text-white">
              {extensionReady ? "Live sync ready" : "Extension not detected"}
            </p>
            <p className="text-xs text-white/45">
              {extensionReady
                ? liveSync
                  ? "Auto-imports applications from CareerShield Auto Apply every 30s"
                  : "Turn on live sync to auto-import from the extension"
                : "Load the Auto Apply extension in Chrome, then refresh this page"}
            </p>
            {lastSync && (
              <p className="mt-1 text-[10px] text-accent-teal">
                Last synced {lastSync.toLocaleTimeString()}
                {syncMessage ? ` · ${syncMessage}` : ""}
              </p>
            )}
          </div>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <button
            type="button"
            disabled={!extensionReady}
            onClick={onToggleLive}
            className={`rounded-full border px-3 py-1.5 text-xs font-semibold transition-all disabled:opacity-40 ${
              liveSync && extensionReady
                ? "border-accent-teal/50 bg-accent-teal/10 text-accent-teal"
                : "border-white/10 text-white/50"
            }`}
          >
            {liveSync ? "Live ON" : "Live OFF"}
          </button>
          <button
            type="button"
            disabled={!extensionReady || syncing}
            onClick={onSyncNow}
            className="inline-flex items-center gap-1.5 rounded-xl border border-white/10 bg-white/5 px-3 py-1.5 text-xs font-medium text-white hover:bg-white/10 disabled:opacity-40"
          >
            <RefreshCw
              className={`h-3.5 w-3.5 ${syncing ? "animate-spin" : ""}`}
            />
            Sync now
          </button>
        </div>
      </div>
    </div>
  );
}
