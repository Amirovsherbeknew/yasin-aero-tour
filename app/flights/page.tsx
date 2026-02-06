import FlightList from "@/components/entities/Flight/Flightlist";
import { flightsData } from "@/constants/Flights";

export default function FlightsPage() {
  return <FlightList flights={flightsData} />;
}