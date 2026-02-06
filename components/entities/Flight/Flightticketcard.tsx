"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { FlightData } from "@/types/Flight.type";
import FlightSegment from "./FlightSegment";
import FlightPricePanel from "./FlightPricePanel";
import TariffPanel from "./TariffPanel";

interface FlightTicketCardProps {
  flight: FlightData;
}

export default function FlightTicketCard({ flight }: FlightTicketCardProps) {
  const [expanded, setExpanded] = useState(false);

  return (
    <motion.div
      initial={{ opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      whileHover={{ scale: 1.008 }}
      transition={{ duration: 0.3 }}
      className="w-full bg-white/70 dark:bg-default-100/70 backdrop-blur-xl border border-white/20 dark:border-default-200/20 rounded-2xl shadow-lg shadow-black/5 hover:shadow-xl hover:shadow-black/10 transition-shadow duration-300 overflow-hidden"
    >
      <div className="flex flex-col lg:flex-row">
        {/* Left: Flight Segments */}
        <div className="flex-1 px-5 py-2 divide-y divide-dashed divide-default-200">
          <FlightSegment segment={flight.outbound} />
          <FlightSegment segment={flight.inbound} />
        </div>

        {/* Right: Price & Actions */}
        <FlightPricePanel
          price={flight.price}
          monthlyPrice={flight.monthlyPrice}
          seatsLeft={flight.seatsLeft}
          amenities={flight.amenities}
          expanded={expanded}
          onToggleExpand={() => setExpanded(!expanded)}
        />
      </div>

      {/* Expandable Tariffs */}
      <AnimatePresence>
        {expanded && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.25, ease: "easeInOut" }}
            className="overflow-hidden"
          >
            <TariffPanel basePrice={flight.price} />
          </motion.div>
        )}
      </AnimatePresence>
    </motion.div>
  );
}
