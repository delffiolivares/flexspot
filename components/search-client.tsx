"use client";

import { useMemo, useState } from "react";
import { BackButton } from "@/components/back-button";
import { SpaceCard } from "@/components/space-card";
import { spaces } from "@/lib/mockData";
import { formatCurrency, getTodayIsoDate } from "@/lib/reservation";

export function SearchClient() {
  const [date, setDate] = useState(getTodayIsoDate());
  const [maxPrice, setMaxPrice] = useState(4500);

  const filteredSpaces = useMemo(
    () => spaces.filter((space) => space.pricePerHour <= maxPrice),
    [maxPrice]
  );

  return (
    <section className="mx-auto w-full max-w-6xl px-6 py-10">
      <BackButton label="Volver" />
      <h1 className="text-3xl font-bold text-[#5f614b]">Buscar espacios</h1>
      <p className="mt-2 text-[#70725e]">
        Encontrá un lugar por hora o por día para tu proximo proyecto.
      </p>

      <div className="mt-8 grid gap-4 rounded-xl border border-[#d7d3c1] bg-[#fbfaf7] p-5 shadow-sm md:grid-cols-2">
        <label className="flex flex-col gap-2 text-sm font-medium text-[#666851]">
          Fecha
          <input
            type="date"
            value={date}
            min={getTodayIsoDate()}
            onChange={(event) => setDate(event.target.value)}
            className="rounded-md border border-[#cfcab4] bg-white px-3 py-2 outline-none ring-[#d6d2bf] focus:ring"
          />
        </label>
        <label className="flex flex-col gap-2 text-sm font-medium text-[#666851]">
          Precio maximo por hora: {formatCurrency(maxPrice)}
          <input
            type="range"
            min={1200}
            max={4500}
            step={100}
            value={maxPrice}
            onChange={(event) => setMaxPrice(Number(event.target.value))}
            className="accent-[#7d7f61]"
          />
        </label>
      </div>

      <div className="mt-8 grid gap-4 md:grid-cols-2">
        {filteredSpaces.map((space) => (
          <SpaceCard key={space.id} space={space} date={date} />
        ))}
      </div>
    </section>
  );
}
