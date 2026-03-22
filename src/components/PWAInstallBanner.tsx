"use client";

import { useEffect, useState } from "react";
import { useRegisterSW } from "virtual:pwa-register/react";

const STORAGE_KEY = "pwa-install-banner-dismissed";

const PWAInstallBanner = () => {
  const [isDismissed, setIsDismissed] = useState(false);
  const [deferredPrompt, setDeferredPrompt] = useState<any>(null);
  const {
    offlineReady,
    needRefresh,
    updateServiceWorker,
    supported,
    needPrompt,
    promptInstall,
  } = useRegisterSW({
    registerType: 'prompt',
    immediate: true,
    onRegistered: (r) => {
      if (r) {
        console.log("Service worker registered", r);
      }
    },
  });

  useEffect(() => {
    const dismissed = localStorage.getItem(STORAGE_KEY) === "true";
    setIsDismissed(dismissed);

    const handleBeforeInstallPrompt = (event: Event) => {
      event.preventDefault();
      setDeferredPrompt(event);
    };

    window.addEventListener("beforeinstallprompt", handleBeforeInstallPrompt);
    return () => {
      window.removeEventListener("beforeinstallprompt", handleBeforeInstallPrompt);
    };
  }, []);

  const dismiss = () => {
    localStorage.setItem(STORAGE_KEY, "true");
    setIsDismissed(true);
  };

  if (!supported) return null;

  const showInstall = !isDismissed && (needPrompt || deferredPrompt || promptInstall);
  const showUpdate = needRefresh;

  if (!showInstall && !showUpdate && !offlineReady) return null;

  return (
    <div className="fixed bottom-4 left-1/2 z-50 w-[clamp(280px,90vw,700px)] -translate-x-1/2 rounded-xl border border-amber-300/40 bg-[#1a0e00] p-3 text-white shadow-xl">
      {showInstall && (
        <div className="flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <p className="font-semibold text-sm">ইবাদতের সাথী অ্যাপ হিসেবে ইনস্টল করুন</p>
            <p className="text-xs text-amber-100">আপনার ডিভাইসে দ্রুত খুলতে </p>
          </div>
          <div className="flex gap-2">
            <button
              onClick={async () => {
                if (promptInstall) {
                  promptInstall();
                } else if (deferredPrompt) {
                  await deferredPrompt.prompt();
                  const choice = await deferredPrompt.userChoice;
                  if (choice?.outcome === "accepted") {
                    setDeferredPrompt(null);
                  }
                }
              }}
              className="rounded-md bg-yellow-400 px-3 py-1 text-xs font-semibold text-[#1a0e00] hover:bg-yellow-300"
            >
              ইনস্টল করুন
            </button>
            <button
              onClick={dismiss}
              className="rounded-md border border-amber-200/50 px-2 py-1 text-xs text-amber-100 hover:bg-white/10"
              aria-label="Dismiss install banner"
            >
              ×
            </button>
          </div>
        </div>
      )}

      {showUpdate && (
        <div className="flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <p className="font-semibold text-sm">নতুন আপডেট পাওয়া গেছে!</p>
            <p className="text-xs text-amber-100">সর্বশেষ ফিচার এবং বাগ ফিক্সে আপডেট করুন।</p>
          </div>
          <button
            onClick={() => updateServiceWorker?.()}
            className="rounded-md bg-yellow-400 px-3 py-1 text-xs font-semibold text-[#1a0e00] hover:bg-yellow-300"
          >
            আপডেট করুন
          </button>
        </div>
      )}

      {offlineReady && (
        <p className="mt-2 text-xs text-amber-100">অফলাইন মোড প্রস্তুত। পরবর্তীতে ইন্টারনেট ছাড়াই ব্যবহার করুন।</p>
      )}
    </div>
  );
};

export default PWAInstallBanner;
