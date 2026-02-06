"use client";

import { Chip } from "@heroui/chip";
import { Slider } from "@heroui/slider";
import { CheckboxGroup, Checkbox } from "@heroui/checkbox";
import { Button } from "@heroui/button";
import { RotateCcw } from "lucide-react";
import { FlightSortOption, FlightTimeRange } from "@/types/Flight.type";
import { formatPrice } from "@/utils";

interface MainFilterProps {
  sort: FlightSortOption;
  onSortChange: (sort: FlightSortOption) => void;
  priceRange: [number, number];
  onPriceRangeChange: (range: [number, number]) => void;
  minPrice: number;
  maxPrice: number;
  stops: string[];
  onStopsChange: (stops: string[]) => void;
  airlines: string[];
  onAirlinesChange: (airlines: string[]) => void;
  availableAirlines: string[];
  timeRanges: FlightTimeRange[];
  onTimeRangesChange: (ranges: FlightTimeRange[]) => void;
  onReset: () => void;
}

const sortOptions: { key: FlightSortOption; label: string }[] = [
  { key: "cheapest", label: "Eng arzon" },
  { key: "fastest", label: "Eng tez" },
  { key: "optimal", label: "Optimal" },
];

const timeOptions: { key: FlightTimeRange; label: string }[] = [
  { key: "morning", label: "Ertalab 06-12" },
  { key: "afternoon", label: "Kunduzi 12-18" },
  { key: "evening", label: "Kechqurun 18-00" },
];

export default function MainFilter({
  sort,
  onSortChange,
  priceRange,
  onPriceRangeChange,
  minPrice,
  maxPrice,
  stops,
  onStopsChange,
  airlines,
  onAirlinesChange,
  availableAirlines,
  timeRanges,
  onTimeRangesChange,
  onReset,
}: MainFilterProps) {
  const handleTimeToggle = (key: FlightTimeRange) => {
    if (timeRanges.includes(key)) {
      onTimeRangesChange(timeRanges.filter((t) => t !== key));
    } else {
      onTimeRangesChange([...timeRanges, key]);
    }
  };

  return (
    <aside className="bg-white/60 dark:bg-default-100/60 backdrop-blur-xl border border-white/20 dark:border-default-200/20 rounded-2xl p-5 shadow-lg shadow-black/5 space-y-5">
      {/* Sort */}
      <div>
        <p className="text-sm font-semibold text-foreground mb-2">Saralash</p>
        <div className="flex flex-wrap gap-2">
          {sortOptions.map((opt) => (
            <Chip
              key={opt.key}
              variant={sort === opt.key ? "solid" : "bordered"}
              color={sort === opt.key ? "primary" : "default"}
              className="cursor-pointer text-xs font-medium"
              onClick={() => onSortChange(opt.key)}
            >
              {opt.label}
            </Chip>
          ))}
        </div>
      </div>

      {/* Price Range */}
      <div>
        <p className="text-sm font-semibold text-foreground mb-2">Narx diapazoni</p>
        <Slider
          size="sm"
          step={50000}
          minValue={minPrice}
          maxValue={maxPrice}
          value={priceRange}
          onChange={(val) => onPriceRangeChange(val as [number, number])}
          formatOptions={{ style: "decimal" }}
          classNames={{
            filler: "bg-primary",
            thumb: "bg-primary",
          }}
        />
        <div className="flex justify-between text-xs text-default-500 mt-1">
          <span>{formatPrice(priceRange[0])} so'm</span>
          <span>{formatPrice(priceRange[1])} so'm</span>
        </div>
      </div>

      {/* Stops */}
      <div>
        <p className="text-sm font-semibold text-foreground mb-2">To'xtashlar</p>
        <CheckboxGroup value={stops} onValueChange={onStopsChange} size="sm">
          <Checkbox value="0">Almashinuvsiz</Checkbox>
          <Checkbox value="1">1 almashinuv</Checkbox>
        </CheckboxGroup>
      </div>

      {/* Airlines */}
      <div>
        <p className="text-sm font-semibold text-foreground mb-2">Aviakompaniya</p>
        <CheckboxGroup value={airlines} onValueChange={onAirlinesChange} size="sm">
          {availableAirlines.map((airline) => (
            <Checkbox key={airline} value={airline}>
              {airline}
            </Checkbox>
          ))}
        </CheckboxGroup>
      </div>

      {/* Time Ranges */}
      <div>
        <p className="text-sm font-semibold text-foreground mb-2">Parvoz vaqti</p>
        <div className="flex flex-wrap gap-2">
          {timeOptions.map((opt) => (
            <Chip
              key={opt.key}
              variant={timeRanges.includes(opt.key) ? "solid" : "bordered"}
              color={timeRanges.includes(opt.key) ? "primary" : "default"}
              className="cursor-pointer text-xs font-medium"
              onClick={() => handleTimeToggle(opt.key)}
            >
              {opt.label}
            </Chip>
          ))}
        </div>
      </div>

      {/* Reset */}
      <Button
        variant="flat"
        color="default"
        size="sm"
        className="w-full"
        startContent={<RotateCcw size={14} />}
        onPress={onReset}
      >
        Tozalash
      </Button>
    </aside>
  );
}
