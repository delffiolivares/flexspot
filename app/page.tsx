import Link from "next/link";

export default function Home() {
  return (
    <main className="flex min-h-screen items-center bg-[#f5f3ee]">
      <section className="mx-auto w-full max-w-6xl px-6 py-20">
        <span className="rounded-full bg-[#dcd9cb] px-3 py-1 text-xs font-semibold text-[#6f7055]">
          MVP FlexSpot
        </span>
        <h1 className="mt-6 max-w-3xl text-5xl font-bold leading-tight text-[#6f7055]">
          Conectamos espacios con quienes los necesitan
        </h1>
        <p className="mt-5 max-w-2xl text-lg text-[#62634f]">
          Reservá por hora, sin contratos ni vueltas
        </p>

        <div className="mt-10 flex flex-wrap gap-4">
          <Link
            href="/busqueda"
            className="rounded-lg bg-[#7d7f61] px-6 py-3 text-sm font-medium text-white transition hover:bg-[#6f7055]"
          >
            Buscar espacio
          </Link>
          <Link
            href="/publicar"
            className="rounded-lg border border-[#b9b59f] bg-[#f9f8f4] px-6 py-3 text-sm font-medium text-[#5f614b] transition hover:bg-[#ede9dc]"
          >
            Publicar espacio
          </Link>
        </div>
      </section>
    </main>
  );
}
