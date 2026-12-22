'use client';

import { useRouter } from 'next/navigation';

export function VolverAtras({ label = 'Volver atrás' }: { label?: string }) {
  const router = useRouter();
  const handleBack = () => {
    if (typeof window !== 'undefined' && window.history.length > 1) {
      router.back();
    } else {
      router.push('/precios');
    }
  };
  return (
    <button
      type="button"
      onClick={handleBack}
      className="inline-flex items-center gap-2 rounded-full border border-[#dce9f4] bg-white px-4 py-2 text-[12px] font-bold text-[#0d3168] transition hover:border-[#9fc6ee]"
    >
      {label}
    </button>
  );
}
