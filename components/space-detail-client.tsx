"use client";

import Link from "next/link";
import { useEffect, useMemo, useState } from "react";
import { BackButton } from "@/components/back-button";
import { Space } from "@/lib/types";
import {
  BUSINESS_HOURS,
  calculateTotal,
  formatCurrency,
  formatHour,
  getTodayIsoDate,
} from "@/lib/reservation";

type SpaceDetailClientProps = {
  space: Space;
  initialDate: string;
};

export function SpaceDetailClient({ space, initialDate }: SpaceDetailClientProps) {
  const [date, setDate] = useState(initialDate || getTodayIsoDate());
  const [startHour, setStartHour] = useState(9);
  const [endHour, setEndHour] = useState(12);

  const totalPrice = useMemo(
    () => calculateTotal(space.pricePerHour, startHour, endHour),
    [endHour, space.pricePerHour, startHour]
  );

  const endHourOptions = BUSINESS_HOURS.filter((hour) => hour > startHour);
  const safeEndHour = endHourOptions.includes(endHour) ? endHour : startHour + 1;

  useEffect(() => {
    if (safeEndHour !== endHour) {
      setEndHour(safeEndHour);
    }
  }, [endHour, safeEndHour]);

  return (
    <section className="mx-auto w-full max-w-6xl px-6 py-10">
      <BackButton label="Volver" />
      <div className="mt-4 grid gap-8 lg:grid-cols-[2fr_1fr]">
        <div>
          <h1 className="text-3xl font-bold text-[#5f614b]">{space.name}</h1>
          <p className="mt-2 text-[#747660]">{space.location}</p>
          <p className="mt-4 rounded-lg bg-[#efede3] p-4 text-[#6a6c56]">{space.description}</p>

          <div className="mt-6 grid gap-3 sm:grid-cols-3">
            {space.imageUrls.map((url, index) => (
              <img
                key={url}
                src={url}
                alt={`Foto ${index + 1} de ${space.name}`}
                className="h-40 w-full rounded-lg object-cover"
              />
            ))}
          </div>
        </div>

        <aside className="h-fit rounded-xl border border-[#d7d3c1] bg-[#fbfaf7] p-5 shadow-sm">
          <p className="text-2xl font-bold text-[#6f7055]">
            {formatCurrency(space.pricePerHour)}
            <span className="text-sm font-medium text-[#848670]"> / hora</span>
          </p>
          <p className="mt-1 text-sm text-[#747660]">Capacidad maxima: {space.capacity} personas</p>

          <div className="mt-5 space-y-3">
            <label className="flex flex-col gap-2 text-sm font-medium text-[#666851]">
              Fecha
              <input
                type="date"
                min={getTodayIsoDate()}
                value={date}
                onChange={(event) => setDate(event.target.value)}
                className="rounded-md border border-[#cfcab4] bg-white px-3 py-2"
              />
            </label>

            <label className="flex flex-col gap-2 text-sm font-medium text-[#666851]">
              Hora inicio
              <select
                value={startHour}
                onChange={(event) => setStartHour(Number(event.target.value))}
                className="rounded-md border border-[#cfcab4] bg-white px-3 py-2"
              >
                {BUSINESS_HOURS.filter((hour) => hour < 20).map((hour) => (
                  <option key={hour} value={hour}>
                    {formatHour(hour)}
                  </option>
                ))}
              </select>
            </label>

            <label className="flex flex-col gap-2 text-sm font-medium text-[#666851]">
              Hora fin
              <select
                value={safeEndHour}
                onChange={(event) => setEndHour(Number(event.target.value))}
                className="rounded-md border border-[#cfcab4] bg-white px-3 py-2"
              >
                {endHourOptions.map((hour) => (
                  <option key={hour} value={hour}>
                    {formatHour(hour)}
                  </option>
                ))}
              </select>
            </label>
          </div>

          <p className="mt-6 text-sm text-[#747660]">
            Total: <span className="font-semibold text-[#5f614b]">{formatCurrency(totalPrice)}</span>
          </p>

          <Link
            href={`/confirmacion?spaceId=${space.id}&date=${date}&startHour=${startHour}&endHour=${safeEndHour}`}
            className="mt-4 inline-flex w-full items-center justify-center rounded-lg bg-[#7d7f61] px-4 py-2 text-sm font-medium text-white transition hover:bg-[#6f7055]"
          >
            Reservar
          </Link>
        </aside>
      </div>
    </section>
  );
}
