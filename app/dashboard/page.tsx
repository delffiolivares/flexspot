import Link from "next/link";
import { BackButton } from "@/components/back-button";
import { OwnerDashboardClient } from "@/components/owner-dashboard-client";
import { getSpaceById, spaces } from "@/lib/mockData";
import { calculateTotal, getTodayIsoDate } from "@/lib/reservation";

type DashboardPageProps = {
  searchParams: Promise<{
    spaceId?: string;
    date?: string;
    startHour?: string;
    endHour?: string;
  }>;
};

export default async function DashboardPage({ searchParams }: DashboardPageProps) {
  const params = await searchParams;
  const fallbackSpace = spaces[0];
  const space = getSpaceById(params.spaceId ?? "") ?? fallbackSpace;
  const date = params.date ?? getTodayIsoDate();
  const startHour = Number(params.startHour ?? "10");
  const endHour = Number(params.endHour ?? "13");
  const total = calculateTotal(space.pricePerHour, startHour, endHour);

  return (
    <main>
      <div className="mx-auto w-full max-w-4xl px-6 pt-10">
        <BackButton label="Volver" />
      </div>
      <OwnerDashboardClient
        space={space}
        date={date}
        startHour={startHour}
        endHour={endHour}
        total={total}
      />
      <div className="mx-auto w-full max-w-4xl px-6 pb-10">
        <Link href="/" className="text-sm text-[#6f7055] hover:underline">
          Volver al landing
        </Link>
      </div>
    </main>
  );
}
