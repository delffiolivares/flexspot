import { notFound } from "next/navigation";
import { SpaceDetailClient } from "@/components/space-detail-client";
import { getSpaceById } from "@/lib/mockData";
import { getTodayIsoDate } from "@/lib/reservation";

type SpaceDetailPageProps = {
  params: Promise<{ id: string }>;
  searchParams: Promise<{ date?: string }>;
};

export default async function SpaceDetailPage({ params, searchParams }: SpaceDetailPageProps) {
  const { id } = await params;
  const { date } = await searchParams;
  const space = getSpaceById(id);

  if (!space) {
    notFound();
  }

  return <SpaceDetailClient space={space} initialDate={date ?? getTodayIsoDate()} />;
}
