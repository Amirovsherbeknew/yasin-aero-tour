"use client";

import { Chip } from "@heroui/chip";
import { Plane, Clock, Users } from "lucide-react";
import { FlightSegmentData } from "@/types/Flight.type";

interface FlightSegmentProps {
  segment: FlightSegmentData;
}

export default function FlightSegment({ segment }: FlightSegmentProps) {
  return (
    <div className="flex items-center gap-4 py-4">
      {/* Airline + Departure */}
      <div className="flex flex-col items-start min-w-[120px]">
        <span className="text-[11px] font-semibold text-primary tracking-wide uppercase mb-1">
          {segment.airline}
        </span>
        <span className="text-2xl font-bold text-foreground leading-none">
          {segment.departure.time}
        </span>
        <span className="text-xs text-default-500 mt-0.5">
          {segment.departure.city}, {segment.departure.code}
        </span>
        <span className="text-[11px] text-default-400">
          {segment.departure.date}, {segment.departure.day}
        </span>
      </div>

      {/* Flight Path Visual */}
      <div className="flex-1 flex flex-col items-center gap-1 px-2">
        <div className="flex items-center text-xs text-default-400 gap-1">
          <Clock size={12} />
          <span>Parvozga ketadigan vaqt: {segment.duration}</span>
        </div>

        <div className="relative w-full flex items-center">
          <div className="flex-1 h-[2px] bg-gradient-to-r from-default-200 via-primary-400 to-default-200" />
          <Plane size={16} className="text-primary mx-1" />
          <div className="flex-1 h-[2px] bg-gradient-to-r from-default-200 via-primary-400 to-default-200" />
        </div>

        <span className="text-xs font-medium text-success">
          {segment.stops === 0 ? "Almashinuvsiz" : `${segment.stops} almashinuv`}
        </span>
      </div>

      {/* Arrival + Seats */}
      <div className="flex flex-col items-end min-w-[120px]">
        {segment.seatsLeft && (
          <Chip
            size="sm"
            variant="flat"
            color="warning"
            className="mb-1 text-[10px] h-5"
            startContent={<Users size={10} />}
          >
            {segment.seatsLeft} ta joy bor
          </Chip>
        )}

        <div className="flex items-baseline gap-0.5">
          <span className="text-2xl font-bold text-foreground leading-none">
            {segment.arrival.time}
          </span>
          {segment.arrival.nextDay && (
            <span className="text-[10px] font-semibold text-danger leading-none">
              +1
            </span>
          )}
        </div>
        <span className="text-xs text-default-500 mt-0.5">
          {segment.arrival.city}, {segment.arrival.code}
        </span>
        <span className="text-[11px] text-default-400">
          {segment.arrival.date}, {segment.arrival.day}
        </span>
      </div>
    </div>
  );
}
