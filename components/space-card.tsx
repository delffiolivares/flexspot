import Link from "next/link";
import { Space } from "@/lib/types";
import { formatCurrency } from "@/lib/reservation";

type SpaceCardProps = {
  space: Space;
  date: string;
};

export function SpaceCard({ space, date }: SpaceCardProps) {
  return (
    <article className="rounded-xl border border-[#d7d3c1] bg-[#fbfaf7] p-5 shadow-sm">
      <h3 className="text-lg font-semibold text-[#5f614b]">{space.name}</h3>
      <p className="mt-1 text-sm text-[#747660]">{space.location}</p>
      <div className="mt-4 flex items-center justify-between">
        <span className="text-sm text-[#747660]">Hasta {space.capacity} personas</span>
        <span className="text-base font-semibold text-[#6f7055]">
          {formatCurrency(space.pricePerHour)}/hora
        </span>
      </div>
      <Link
        href={`/espacios/${space.id}?date=${date}`}
        className="mt-4 inline-flex w-full items-center justify-center rounded-lg bg-[#7d7f61] px-4 py-2 text-sm font-medium text-white transition hover:bg-[#6f7055]"
      >
        Ver detalle
      </Link>
    </article>
  );
}
