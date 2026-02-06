"use client";

import { useEffect } from "react";

import { useCityStore } from "@/store/useCountryStore";

export function CountryPreloader() {
  const fetchCities = useCityStore((state) => state.fetchCities);

  useEffect(() => {
    fetchCities();
  }, [fetchCities]);

  return null;
}
