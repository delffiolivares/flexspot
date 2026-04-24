"use client";

import { FormEvent, useMemo, useState } from "react";
import { useRouter } from "next/navigation";
import { BackButton } from "@/components/back-button";
import { formatCurrency } from "@/lib/reservation";

const SPACE_TYPES = ["Sala de reuniones", "Consultorio", "Taller", "Oficina", "Otro"] as const;
const DAYS = ["Lunes", "Martes", "Miercoles", "Jueves", "Viernes", "Sabado"] as const;
const SLOTS = ["Mañana", "Tarde", "Noche"] as const;

type ScheduleState = Record<string, Record<string, boolean>>;

function buildInitialSchedule(): ScheduleState {
  return DAYS.reduce<ScheduleState>((acc, day) => {
    acc[day] = SLOTS.reduce<Record<string, boolean>>((slotAcc, slot) => {
      slotAcc[slot] = false;
      return slotAcc;
    }, {});
    return acc;
  }, {});
}

function serializeSchedule(schedule: ScheduleState) {
  return DAYS.map((day) => {
    const selected = SLOTS.filter((slot) => schedule[day][slot]);
    return selected.length > 0 ? `${day}: ${selected.join(", ")}` : null;
  })
    .filter(Boolean)
    .join(" | ");
}

export function PublishSpaceForm() {
  const router = useRouter();
  const [name, setName] = useState("");
  const [type, setType] = useState<(typeof SPACE_TYPES)[number]>("Sala de reuniones");
  const [location, setLocation] = useState("");
  const [pricePerHour, setPricePerHour] = useState<number>(1500);
  const [capacity, setCapacity] = useState<number>(1);
  const [description, setDescription] = useState("");
  const [schedule, setSchedule] = useState<ScheduleState>(buildInitialSchedule());
  const [scheduleError, setScheduleError] = useState("");

  const serializedSchedule = useMemo(() => serializeSchedule(schedule), [schedule]);

  function toggleSlot(day: string, slot: string) {
    setSchedule((prev) => ({
      ...prev,
      [day]: {
        ...prev[day],
        [slot]: !prev[day][slot],
      },
    }));
  }

  function onSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();

    if (!serializedSchedule) {
      setScheduleError("Seleccioná al menos una franja horaria disponible.");
      return;
    }

    setScheduleError("");
    const params = new URLSearchParams({
      name,
      type,
      location,
      pricePerHour: String(pricePerHour),
      capacity: String(capacity),
      description,
      schedule: serializedSchedule,
    });

    router.push(`/publicacion-confirmada?${params.toString()}`);
  }

  return (
    <main className="mx-auto w-full max-w-5xl px-6 py-10">
      <BackButton label="Volver" />
      <h1 className="mt-2 text-3xl font-bold text-[#5f614b]">Publicar espacio</h1>
      <p className="mt-2 text-[#747660]">Completá los datos para publicar tu espacio en FlexSpot.</p>

      <form
        onSubmit={onSubmit}
        className="mt-8 space-y-5 rounded-xl border border-[#d7d3c1] bg-[#fbfaf7] p-6 shadow-sm"
      >
        <div className="grid gap-4 md:grid-cols-2">
          <label className="flex flex-col gap-2 text-sm font-medium text-[#666851]">
            Nombre del espacio
            <input
              required
              value={name}
              onChange={(event) => setName(event.target.value)}
              className="rounded-md border border-[#cfcab4] bg-white px-3 py-2"
              placeholder="Ej. Sala premium Belgrano"
            />
          </label>

          <label className="flex flex-col gap-2 text-sm font-medium text-[#666851]">
            Tipo
            <select
              required
              value={type}
              onChange={(event) => setType(event.target.value as (typeof SPACE_TYPES)[number])}
              className="rounded-md border border-[#cfcab4] bg-white px-3 py-2"
            >
              {SPACE_TYPES.map((spaceType) => (
                <option key={spaceType} value={spaceType}>
                  {spaceType}
                </option>
              ))}
            </select>
          </label>

          <label className="flex flex-col gap-2 text-sm font-medium text-[#666851]">
            Ubicacion
            <input
              required
              value={location}
              onChange={(event) => setLocation(event.target.value)}
              className="rounded-md border border-[#cfcab4] bg-white px-3 py-2"
              placeholder="Ej. Villa Urquiza, CABA"
            />
          </label>

          <label className="flex flex-col gap-2 text-sm font-medium text-[#666851]">
            Precio por hora
            <input
              required
              min={1}
              type="number"
              value={pricePerHour}
              onChange={(event) => setPricePerHour(Number(event.target.value))}
              className="rounded-md border border-[#cfcab4] bg-white px-3 py-2"
            />
            <span className="text-xs text-[#7a7c66]">{formatCurrency(pricePerHour || 0)}</span>
          </label>

          <label className="flex flex-col gap-2 text-sm font-medium text-[#666851]">
            Capacidad maxima
            <input
              required
              min={1}
              type="number"
              value={capacity}
              onChange={(event) => setCapacity(Number(event.target.value))}
              className="rounded-md border border-[#cfcab4] bg-white px-3 py-2"
            />
          </label>
        </div>

        <label className="flex flex-col gap-2 text-sm font-medium text-[#666851]">
          Descripcion
          <textarea
            required
            value={description}
            onChange={(event) => setDescription(event.target.value)}
            rows={4}
            className="rounded-md border border-[#cfcab4] bg-white px-3 py-2"
            placeholder="Contá brevemente qué ofrece el espacio."
          />
        </label>

        <div>
          <p className="text-sm font-medium text-[#666851]">Horarios disponibles</p>
          <p className="mt-1 text-xs text-[#7a7c66]">Elegí franjas para lunes a sabado.</p>
          <div className="mt-3 overflow-x-auto rounded-lg border border-[#d7d3c1]">
            <table className="w-full min-w-[560px] border-collapse text-sm">
              <thead className="bg-[#efede3] text-[#666851]">
                <tr>
                  <th className="p-3 text-left font-semibold">Dia</th>
                  {SLOTS.map((slot) => (
                    <th key={slot} className="p-3 text-center font-semibold">
                      {slot}
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {DAYS.map((day) => (
                  <tr key={day} className="border-t border-[#e2ddcc] text-[#6a6c56]">
                    <td className="p-3 font-medium">{day}</td>
                    {SLOTS.map((slot) => (
                      <td key={`${day}-${slot}`} className="p-3 text-center">
                        <input
                          type="checkbox"
                          checked={schedule[day][slot]}
                          onChange={() => toggleSlot(day, slot)}
                          className="h-4 w-4 accent-[#7d7f61]"
                        />
                      </td>
                    ))}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          {scheduleError ? <p className="mt-2 text-sm text-[#8f6b5f]">{scheduleError}</p> : null}
        </div>

        <button
          type="submit"
          className="inline-flex w-full items-center justify-center rounded-lg bg-[#7d7f61] px-5 py-3 text-sm font-medium text-white hover:bg-[#6f7055]"
        >
          Publicar espacio
        </button>
      </form>
    </main>
  );
}
