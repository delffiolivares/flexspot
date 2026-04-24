import Link from "next/link";
import { BackButton } from "@/components/back-button";
import { getSpaceById } from "@/lib/mockData";
import { calculateTotal, formatCurrency, formatHour, getTodayIsoDate } from "@/lib/reservation";

type ConfirmacionPageProps = {
  searchParams: Promise<{
    spaceId?: string;
    date?: string;
    startHour?: string;
    endHour?: string;
  }>;
};

export default async function ConfirmacionPage({ searchParams }: ConfirmacionPageProps) {
  const params = await searchParams;
  const space = getSpaceById(params.spaceId ?? "");

  if (!space) {
    return (
      <main className="mx-auto w-full max-w-3xl px-6 py-20">
        <h1 className="text-2xl font-bold text-[#5f614b]">Reserva no encontrada</h1>
        <Link href="/busqueda" className="mt-4 inline-block text-[#6f7055] hover:underline">
          Volver a busqueda
        </Link>
      </main>
    );
  }

  const date = params.date ?? getTodayIsoDate();
  const startHour = Number(params.startHour ?? "9");
  const endHour = Number(params.endHour ?? "12");
  const total = calculateTotal(space.pricePerHour, startHour, endHour);

  return (
    <main className="mx-auto w-full max-w-3xl px-6 py-14">
      <BackButton label="Volver" />
      <h1 className="text-3xl font-bold text-[#5f614b]">Confirmacion de reserva</h1>
      <p className="mt-2 text-[#747660]">Revisá los datos antes de enviar la solicitud al dueño.</p>

      <section className="mt-8 rounded-xl border border-[#d7d3c1] bg-[#fbfaf7] p-6 shadow-sm">
        <h2 className="text-xl font-semibold text-[#5f614b]">{space.name}</h2>
        <p className="mt-1 text-sm text-[#747660]">{space.location}</p>

        <div className="mt-5 grid gap-3 rounded-lg bg-[#efede3] p-4 text-sm text-[#6a6c56]">
          <p>Fecha: {date}</p>
          <p>
            Horario: {formatHour(startHour)} - {formatHour(endHour)}
          </p>
          <p>Precio por hora: {formatCurrency(space.pricePerHour)}</p>
          <p className="font-semibold text-[#5f614b]">Total: {formatCurrency(total)}</p>
        </div>

        <Link
          href={`/dashboard?spaceId=${space.id}&date=${date}&startHour=${startHour}&endHour=${endHour}`}
          className="mt-6 inline-flex w-full items-center justify-center rounded-lg bg-[#7d7f61] px-4 py-2 text-sm font-medium text-white hover:bg-[#6f7055]"
        >
          Confirmar reserva
        </Link>
      </section>
    </main>
  );
}
