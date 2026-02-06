"use client";

interface FlightListHeaderProps {
  from: string;
  to: string;
  dateRange: string;
  passengers: number;
  classType: string;
  resultCount: number;
}

export default function FlightListHeader({
  from,
  to,
  dateRange,
  passengers,
  classType,
  resultCount,
}: FlightListHeaderProps) {
  return (
    <div className="mb-6">
      <h1 className="text-2xl font-extrabold text-foreground">
        {from} → {to}
      </h1>
      <p className="text-sm text-default-500 mt-1">
        {dateRange} · {passengers} yo'lovchi · {classType}
      </p>
      <p className="text-xs text-default-400 mt-2">
        {resultCount} ta natija topildi
      </p>
    </div>
  );
}
