"use client";

import { Luggage, UtensilsCrossed, Armchair } from "lucide-react";
import { formatPrice } from "@/utils";

interface TariffPanelProps {
  basePrice: number;
}

const tariffs = [
  { name: "Ekonom Light", luggage: false, meal: false, seat: false },
  { name: "Ekonom Standart", luggage: true, meal: true, seat: false },
  { name: "Ekonom Flex", luggage: true, meal: true, seat: true },
];

export default function TariffPanel({ basePrice }: TariffPanelProps) {
  return (
    <div className="border-t border-white/20 dark:border-default-200/20 bg-white/30 dark:bg-default-50/30 backdrop-blur-md px-5 py-4">
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
        {tariffs.map((tariff, i) => {
          const price = basePrice + i * 350000;
          const isPopular = i === 1;

          return (
            <div
              key={tariff.name}
              className={`
                relative rounded-lg border p-4 text-center transition-all cursor-pointer
                hover:border-primary-400 hover:shadow-sm
                ${isPopular
                  ? "border-primary-400 bg-primary-50/50 dark:bg-primary-900/20 shadow-sm"
                  : "border-white/20 dark:border-default-200/20 bg-white/40 dark:bg-default-100/40"
                }
              `}
            >
              {isPopular && (
                <span className="absolute -top-2.5 left-1/2 -translate-x-1/2 bg-primary text-primary-foreground text-[10px] font-bold px-2 py-0.5 rounded-full">
                  Mashhur
                </span>
              )}

              <p className="text-sm font-bold text-foreground">{tariff.name}</p>

              <p className="text-lg font-extrabold text-foreground mt-2">
                {formatPrice(price)}{" "}
                <span className="text-xs font-medium text-default-500">so'm</span>
              </p>

              <div className="flex justify-center gap-3 mt-3">
                <div className="flex flex-col items-center gap-0.5">
                  <Luggage
                    size={16}
                    className={tariff.luggage ? "text-success" : "text-default-300"}
                  />
                  <span className="text-[9px] text-default-400">Bagaj</span>
                </div>
                <div className="flex flex-col items-center gap-0.5">
                  <UtensilsCrossed
                    size={16}
                    className={tariff.meal ? "text-success" : "text-default-300"}
                  />
                  <span className="text-[9px] text-default-400">Ovqat</span>
                </div>
                <div className="flex flex-col items-center gap-0.5">
                  <Armchair
                    size={16}
                    className={tariff.seat ? "text-success" : "text-default-300"}
                  />
                  <span className="text-[9px] text-default-400">O'rindiq</span>
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
