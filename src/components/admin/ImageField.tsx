"use client";

import { useRef, useState } from "react";
import { img } from "@/lib/site";
import Icon from "../Icon";
import { inputCls } from "./ui";

// Shrinks large photos in the browser before upload, so uploads are fast and stay well under size limits.
async function resize(file: File, max = 1800): Promise<Blob> {
  if (file.type === "image/gif") return file;
  const bitmap = await createImageBitmap(file);
  const scale = Math.min(1, max / Math.max(bitmap.width, bitmap.height));
  const canvas = document.createElement("canvas");
  canvas.width = Math.round(bitmap.width * scale);
  canvas.height = Math.round(bitmap.height * scale);
  canvas.getContext("2d")!.drawImage(bitmap, 0, 0, canvas.width, canvas.height);
  return new Promise((resolve, reject) =>
    canvas.toBlob((b) => (b ? resolve(b) : reject(new Error("Could not process image"))), "image/jpeg", 0.82),
  );
}

export default function ImageField({ name, defaultValue = "", label = "Image", round = false }: { name: string; defaultValue?: string; label?: string; round?: boolean }) {
  const [value, setValue] = useState(defaultValue);
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState("");
  const fileRef = useRef<HTMLInputElement>(null);

  async function upload(file: File) {
    setBusy(true);
    setError("");
    try {
      const blob = await resize(file);
      const fd = new FormData();
      fd.append("file", new File([blob], file.name.replace(/\.\w+$/, "") + ".jpg", { type: blob.type || "image/jpeg" }));
      const res = await fetch("/api/admin/upload", { method: "POST", body: fd });
      const data = await res.json().catch(() => ({}));
      if (!res.ok || !data.ok) throw new Error(data.error || "Upload failed");
      setValue(data.url);
    } catch (e) {
      setError(e instanceof Error ? e.message : "Upload failed");
    } finally {
      setBusy(false);
      if (fileRef.current) fileRef.current.value = "";
    }
  }

  return (
    <div className="text-sm font-medium text-slate-700">
      {label}
      <div className="mt-1.5 flex flex-col gap-3 sm:flex-row sm:items-start">
        <div
          className={`relative grid shrink-0 place-items-center overflow-hidden bg-slate-100 ring-1 ring-slate-200 ${round ? "h-20 w-20 rounded-full" : "h-28 w-full rounded-xl sm:w-44"}`}
        >
          {value ? (
            // eslint-disable-next-line @next/next/no-img-element -- preview of arbitrary URLs
            <img src={img(value)} alt="" className="h-full w-full object-cover" />
          ) : (
            <Icon name="camera" className="h-7 w-7 text-slate-300" />
          )}
          {busy && (
            <div className="absolute inset-0 grid place-items-center bg-white/70">
              <span className="h-6 w-6 animate-spin rounded-full border-2 border-brand-200 border-t-brand-700" />
            </div>
          )}
        </div>
        <div className="flex-1 space-y-2">
          <input type="hidden" name={name} value={value} />
          <button
            type="button"
            onClick={() => fileRef.current?.click()}
            disabled={busy}
            className="inline-flex items-center gap-2 rounded-xl bg-brand-50 px-4 py-2 font-semibold text-brand-700 ring-1 ring-brand-100 hover:bg-brand-100 disabled:opacity-60"
          >
            <Icon name="camera" className="h-4 w-4" /> {busy ? "Uploading..." : value ? "Replace image" : "Upload image"}
          </button>
          <input
            ref={fileRef}
            type="file"
            accept="image/jpeg,image/png,image/webp,image/gif"
            className="hidden"
            onChange={(e) => e.target.files?.[0] && upload(e.target.files[0])}
          />
          <input
            value={value}
            onChange={(e) => setValue(e.target.value)}
            placeholder="...or paste an image URL"
            className={`${inputCls} !mt-0 font-normal`}
          />
          {error && <p className="text-xs text-rose-600">{error}</p>}
        </div>
      </div>
    </div>
  );
}
