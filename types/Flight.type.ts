// ─── Flight Filter Types ─────────────────────────────────────────────────────

export type FlightSortOption = "cheapest" | "fastest" | "optimal";
export type FlightTimeRange = "morning" | "afternoon" | "evening";

export interface FlightFilterState {
  sort: FlightSortOption;
  priceRange: [number, number];
  stops: string[];
  airlines: string[];
  timeRanges: FlightTimeRange[];
}

// ─── Flight Types ────────────────────────────────────────────────────────────

export interface FlightEndpoint {
  time: string;
  city: string;
  code: string;
  date: string;
  day: string;
  nextDay?: boolean;
}

export interface FlightSegmentData {
  airline: string;
  logo: string;
  departure: FlightEndpoint;
  arrival: FlightEndpoint;
  duration: string;
  stops: number;
  seatsLeft?: number;
}

export interface FlightAmenities {
  wifi: boolean;
  meal: boolean;
  luggage: boolean;
  seat: boolean;
}

export interface FlightData {
  id: number;
  price: number;
  monthlyPrice: number;
  seatsLeft: number;
  amenities: FlightAmenities;
  outbound: FlightSegmentData;
  inbound: FlightSegmentData;
}