"use client";

import { Button } from "@heroui/button";
import { Chip } from "@heroui/chip";
import { Wifi, UtensilsCrossed, Luggage, Armchair, ChevronDown, ChevronUp } from "lucide-react";
import { FlightAmenities } from "@/types/Flight.type";
import { formatPrice } from "@/utils";
import AmenityIcon from "./Amenityicon";

interface FlightPricePanelProps {
  price: number;
  monthlyPrice: number;
  seatsLeft: number;
  amenities: FlightAmenities;
  expanded: boolean;
  onToggleExpand: () => void;
}

export default function FlightPricePanel({
  price,
  monthlyPrice,
  seatsLeft,
  amenities,
  expanded,
  onToggleExpand,
}: FlightPricePanelProps) {
  return (
    <div className="lg:w-[240px] bg-white/40 dark:bg-default-50/40 backdrop-blur-md border-l border-white/20 dark:border-default-200/20 flex flex-col items-center justify-center px-5 py-5 gap-3">
      {/* Seats Warning */}
      {seatsLeft <= 10 && (
        <Chip
          size="sm"
          variant="flat"
          color="danger"
          className="text-[11px] font-medium"
        >
          {seatsLeft} ta joy qoldi
        </Chip>
      )}

      {/* Price */}
      <div className="text-center">
        <p className="text-2xl font-extrabold text-foreground leading-tight">
          {formatPrice(price)}{" "}
          <span className="text-sm font-semibold text-default-500">so'm</span>
        </p>
        <p className="text-[11px] text-default-400 mt-0.5">
          yoki oyiga{" "}
          <span className="text-primary font-semibold">
            {formatPrice(monthlyPrice)}
          </span>{" "}
          dan
        </p>
      </div>

      {/* Amenities */}
      <div className="flex items-center gap-2.5">
        <AmenityIcon included={amenities.wifi} icon={Wifi} label="Wi-Fi" />
        <AmenityIcon included={amenities.meal} icon={UtensilsCrossed} label="Ovqat" />
        <AmenityIcon included={amenities.luggage} icon={Luggage} label="Bagaj" />
        <AmenityIcon included={amenities.seat} icon={Armchair} label="O'rindiq tanlash" />
      </div>

      {/* Book Button */}
      <Button
        color="primary"
        className="w-full font-bold text-sm bg-primary hover:bg-primary-600 rounded-lg"
        size="md"
      >
        Bronlash
      </Button>

      {/* Toggle Tariffs */}
      <button
        onClick={onToggleExpand}
        className="flex items-center gap-1 text-xs text-primary hover:text-primary-600 font-medium transition-colors"
      >
        Barcha tariflarni ko'rsatish
        {expanded ? <ChevronUp size={14} /> : <ChevronDown size={14} />}
      </button>
    </div>
  );
}
