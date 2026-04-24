import { Space } from "./types";

export const spaces: Space[] = [
  {
    id: "palermo-sala",
    name: "Sala de reuniones Palermo",
    location: "Palermo, CABA",
    pricePerHour: 2500,
    capacity: 8,
    description:
      "Sala equipada para reuniones comerciales, entrevistas y workshops cortos. Incluye WiFi, pizarra y aire acondicionado.",
    imageUrls: [
      "https://placehold.co/800x500?text=Sala+Palermo+1",
      "https://placehold.co/800x500?text=Sala+Palermo+2",
      "https://placehold.co/800x500?text=Sala+Palermo+3",
    ],
  },
  {
    id: "colegiales-estudio",
    name: "Estudio fotográfico Colegiales",
    location: "Colegiales, CABA",
    pricePerHour: 4000,
    capacity: 5,
    description:
      "Estudio versatil para sesiones de foto y video. Cuenta con ciclorama, luces basicas y zona de cambio.",
    imageUrls: [
      "https://placehold.co/800x500?text=Estudio+Colegiales+1",
      "https://placehold.co/800x500?text=Estudio+Colegiales+2",
      "https://placehold.co/800x500?text=Estudio+Colegiales+3",
    ],
  },
  {
    id: "microcentro-oficina",
    name: "Oficina privada Microcentro",
    location: "Microcentro, CABA",
    pricePerHour: 1800,
    capacity: 4,
    description:
      "Oficina cerrada ideal para concentracion o reuniones privadas. Incluye acceso a cocina compartida y recepcion.",
    imageUrls: [
      "https://placehold.co/800x500?text=Oficina+Microcentro+1",
      "https://placehold.co/800x500?text=Oficina+Microcentro+2",
      "https://placehold.co/800x500?text=Oficina+Microcentro+3",
    ],
  },
  {
    id: "villa-crespo-cowork",
    name: "Co-working Villa Crespo",
    location: "Villa Crespo, CABA",
    pricePerHour: 1200,
    capacity: 10,
    description:
      "Espacio abierto para trabajo colaborativo, clases cortas o encuentros de equipo. Muy buena luz natural.",
    imageUrls: [
      "https://placehold.co/800x500?text=Cowork+Villa+Crespo+1",
      "https://placehold.co/800x500?text=Cowork+Villa+Crespo+2",
      "https://placehold.co/800x500?text=Cowork+Villa+Crespo+3",
    ],
  },
];

export function getSpaceById(id: string) {
  return spaces.find((space) => space.id === id);
}
