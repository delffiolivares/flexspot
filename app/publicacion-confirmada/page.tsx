import Link from "next/link";
import { BackButton } from "@/components/back-button";
import { formatCurrency } from "@/lib/reservation";

type PublicacionConfirmadaPageProps = {
  searchParams: Promise<{
    name?: string;
    pricePerHour?: string;
    schedule?: string;
  }>;
};

export default async function PublicacionConfirmadaPage({
  searchParams,
}: PublicacionConfirmadaPageProps) {
  const params = await searchParams;
  const name = params.name ?? "Espacio sin nombre";
  const pricePerHour = Number(params.pricePerHour ?? "0");
  const schedule = params.schedule ?? "Sin horarios cargados";

  return (
    <main className="mx-auto w-full max-w-3xl px-6 py-14">
      <BackButton label="Volver" />
      <h1 className="mt-2 text-3xl font-bold text-[#5f614b]">Publicacion creada con exito</h1>
      <p className="mt-2 text-[#747660]">Tu espacio ya está visible para recibir solicitudes.</p>

      <section className="mt-8 rounded-xl border border-[#d7d3c1] bg-[#fbfaf7] p-6 shadow-sm">
        <h2 className="text-xl font-semibold text-[#5f614b]">{name}</h2>
        <div className="mt-5 grid gap-3 rounded-lg bg-[#efede3] p-4 text-sm text-[#6a6c56]">
          <p>
            Precio por hora: <span className="font-semibold">{formatCurrency(pricePerHour)}</span>
          </p>
          <p>
            Horarios: <span className="font-semibold">{schedule}</span>
          </p>
        </div>

        <Link
          href="/dashboard"
          className="mt-6 inline-flex w-full items-center justify-center rounded-lg bg-[#7d7f61] px-4 py-2 text-sm font-medium text-white hover:bg-[#6f7055]"
        >
          Ver mis reservas
        </Link>
      </section>
    </main>
  );
}
