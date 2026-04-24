export const BUSINESS_HOURS = Array.from({ length: 13 }, (_, index) => index + 8);

export function formatCurrency(value: number) {
  return new Intl.NumberFormat("es-AR", {
    style: "currency",
    currency: "ARS",
    maximumFractionDigits: 0,
  }).format(value);
}

export function calculateTotal(pricePerHour: number, startHour: number, endHour: number) {
  const totalHours = Math.max(1, endHour - startHour);
  return totalHours * pricePerHour;
}

export function formatHour(hour: number) {
  return `${hour.toString().padStart(2, "0")}:00`;
}

export function getTodayIsoDate() {
  return new Date().toISOString().split("T")[0];
}
