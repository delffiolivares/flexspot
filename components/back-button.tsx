"use client";

import { useRouter } from "next/navigation";

type BackButtonProps = {
  label?: string;
};

export function BackButton({ label = "Volver" }: BackButtonProps) {
  const router = useRouter();

  return (
    <button
      type="button"
      onClick={() => router.back()}
      className="inline-flex items-center gap-2 text-sm font-medium text-[#6f7055] hover:text-[#5f614b]"
      aria-label={label}
      title={label}
    >
      <span aria-hidden>←</span>
    </button>
  );
}
