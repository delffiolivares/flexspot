"use client";

import { useState } from "react";
import { formatCurrency, formatHour } from "@/lib/reservation";
import { Space } from "@/lib/types";

type OwnerDashboardClientProps = {
  space: Space;
  date: string;
  startHour: number;
  endHour: number;
  total: number;
};

export function OwnerDashboardClient({
  space,
  date,
  startHour,
  endHour,
  total,
}: OwnerDashboardClientProps) {
  const [status, setStatus] = useState<"pendiente" | "aceptada" | "rechazada">("pendiente");

  return (
    <section className="mx-auto w-full max-w-4xl px-6 py-10">
      <h1 className="text-3xl font-bold text-[#5f614b]">Dashboard del dueño</h1>
      <p className="mt-2 text-[#747660]">Gestioná reservas entrantes de tus espacios publicados.</p>

      <article className="mt-8 rounded-xl border border-[#d7d3c1] bg-[#fbfaf7] p-6 shadow-sm">
        <div className="flex items-start justify-between gap-4">
          <div>
            <h2 className="text-xl font-semibold text-[#5f614b]">{space.name}</h2>
            <p className="mt-1 text-sm text-[#747660]">{space.location}</p>
          </div>
          <span className="rounded-full bg-[#ebe7d8] px-3 py-1 text-xs font-semibold text-[#666851]">
            Estado: {status}
          </span>
        </div>

        <div className="mt-6 grid gap-3 rounded-lg bg-[#efede3] p-4 text-sm text-[#6a6c56] md:grid-cols-2">
          <p>Buscador: Emprendedor demo</p>
          <p>Fecha: {date}</p>
          <p>
            Horario: {formatHour(startHour)} - {formatHour(endHour)}
          </p>
          <p>Total: {formatCurrency(total)}</p>
        </div>

        <div className="mt-6 flex flex-wrap gap-3">
          <button
            type="button"
            onClick={() => setStatus("aceptada")}
            className="rounded-lg bg-[#7d7f61] px-4 py-2 text-sm font-medium text-white hover:bg-[#6f7055]"
          >
            Aceptar
          </button>
          <button
            type="button"
            onClick={() => setStatus("rechazada")}
            className="rounded-lg bg-[#8f6b5f] px-4 py-2 text-sm font-medium text-white hover:bg-[#7f5e52]"
          >
            Rechazar
          </button>
        </div>
      </article>
    </section>
  );
}
