"use client";

import { useGlobal } from "../context/GlobalContext";

export default function Toast() {
  const { toast, hideToast } = useGlobal();

  if (!toast.open) return null;

  const border =
    toast.type === "success"
      ? "border-green-500"
      : toast.type === "error"
      ? "border-red-500"
      : "border-blue-500";

  return (
    <div className="fixed bottom-6 right-6 z-50">
      <div className={`border ${border} bg-black/90 text-white px-4 py-3 rounded-md shadow-lg min-w-[260px]`}>
        <div className="flex items-start justify-between gap-4">
          <p className="text-sm">{toast.message}</p>
          <button onClick={hideToast} className="text-white/70 hover:text-white">
            ✕
          </button>
        </div>
      </div>
    </div>
  );
}
