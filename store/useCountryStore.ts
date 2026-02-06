import { create } from "zustand";

import { Airport, AIRPORTS } from "@/constants/airports";

interface CityStore {
  cities: Airport[];
  isLoading: boolean;
  fetchCities: () => Promise<void>;
}

export const useCityStore = create<CityStore>((set, get) => ({
  cities: AIRPORTS,
  isLoading: false,
  fetchCities: async (params?:any) => {

  },
}));
