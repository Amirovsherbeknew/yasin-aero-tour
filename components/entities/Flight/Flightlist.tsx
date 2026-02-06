"use client";

import { useState, useMemo } from "react";
import { SearchX } from "lucide-react";
import { FlightData, FlightSortOption, FlightTimeRange } from "@/types/Flight.type";
import { parseDuration } from "@/utils";
import FlightListHeader from "./Flightlistheader";
import FlightTicketCard from "./Flightticketcard";
import MainFilter from "./MainFilter";

interface FlightListProps {
  flights: FlightData[];
}

function getTimeRange(time: string): FlightTimeRange | null {
  const hour = parseInt(time.split(":")[0], 10);
  if (hour >= 6 && hour < 12) return "morning";
  if (hour >= 12 && hour < 18) return "afternoon";
  if (hour >= 18 || hour < 6) return "evening";
  return null;
}

export default function FlightList({ flights }: FlightListProps) {
  const { minPrice, maxPrice, availableAirlines } = useMemo(() => {
    const prices = flights.map((f) => f.price);
    const airlines = Array.from(new Set(flights.flatMap((f) => [f.outbound.airline, f.inbound.airline])));
    return {
      minPrice: Math.min(...prices),
      maxPrice: Math.max(...prices),
      availableAirlines: airlines,
    };
  }, [flights]);

  const [sort, setSort] = useState<FlightSortOption>("cheapest");
  const [priceRange, setPriceRange] = useState<[number, number]>([minPrice, maxPrice]);
  const [stops, setStops] = useState<string[]>([]);
  const [airlines, setAirlines] = useState<string[]>([]);
  const [timeRanges, setTimeRanges] = useState<FlightTimeRange[]>([]);

  const filteredFlights = useMemo(() => {
    let result = flights.filter((f) => {
      // Price filter
      if (f.price < priceRange[0] || f.price > priceRange[1]) return false;

      // Stops filter
      if (stops.length > 0) {
        const outStops = String(f.outbound.stops);
        const inStops = String(f.inbound.stops);
        if (!stops.includes(outStops) && !stops.includes(inStops)) return false;
      }

      // Airline filter
      if (airlines.length > 0) {
        if (!airlines.includes(f.outbound.airline) && !airlines.includes(f.inbound.airline)) return false;
      }

      // Time range filter
      if (timeRanges.length > 0) {
        const outTime = getTimeRange(f.outbound.departure.time);
        if (!outTime || !timeRanges.includes(outTime)) return false;
      }

      return true;
    });

    // Sort
    result = [...result].sort((a, b) => {
      if (sort === "cheapest") return a.price - b.price;
      if (sort === "fastest") {
        const aDur = parseDuration(a.outbound.duration) + parseDuration(a.inbound.duration);
        const bDur = parseDuration(b.outbound.duration) + parseDuration(b.inbound.duration);
        return aDur - bDur;
      }
      // optimal: balance price and duration
      const aScore = a.price / 1000000 + (parseDuration(a.outbound.duration) + parseDuration(a.inbound.duration)) / 60;
      const bScore = b.price / 1000000 + (parseDuration(b.outbound.duration) + parseDuration(b.inbound.duration)) / 60;
      return aScore - bScore;
    });

    return result;
  }, [flights, priceRange, stops, airlines, timeRanges, sort]);

  const handleReset = () => {
    setSort("cheapest");
    setPriceRange([minPrice, maxPrice]);
    setStops([]);
    setAirlines([]);
    setTimeRanges([]);
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 via-white to-cyan-50/30 dark:from-default-50 dark:via-background dark:to-default-50 py-8 px-4">
      <div className="max-w-6xl mx-auto">
        <FlightListHeader
          from="Toshkent"
          to="Istanbul"
          dateRange="8 Fev 2026 — 17 Mar 2026"
          passengers={1}
          classType="Ekonom"
          resultCount={filteredFlights.length}
        />

        <div className="flex flex-col lg:flex-row gap-6">
          {/* Filter Sidebar */}
          <div className="w-full lg:w-[280px] shrink-0">
            <MainFilter
              sort={sort}
              onSortChange={setSort}
              priceRange={priceRange}
              onPriceRangeChange={setPriceRange}
              minPrice={minPrice}
              maxPrice={maxPrice}
              stops={stops}
              onStopsChange={setStops}
              airlines={airlines}
              onAirlinesChange={setAirlines}
              availableAirlines={availableAirlines}
              timeRanges={timeRanges}
              onTimeRangesChange={setTimeRanges}
              onReset={handleReset}
            />
          </div>

          {/* Flight Cards */}
          <div className="flex-1 flex flex-col gap-4">
            {filteredFlights.length > 0 ? (
              filteredFlights.map((flight) => (
                <FlightTicketCard key={flight.id} flight={flight} />
              ))
            ) : (
              <div className="flex flex-col items-center justify-center py-20 text-default-400">
                <SearchX size={48} strokeWidth={1.5} />
                <p className="mt-4 text-lg font-medium text-default-500">Natija topilmadi</p>
                <p className="text-sm text-default-400 mt-1">Filterlarni o'zgartiring yoki tozalang</p>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
