"use client";
import {Autocomplete, AutocompleteItem} from "@heroui/autocomplete";
import { useCityStore } from "@/store/useCountryStore";

export default function CountryList({...restProps}) {
  const cities = useCityStore((state) => state.cities);
  return (
    <Autocomplete className="max-w-xs" label="Qayerga" size="sm" {...restProps}>
      {cities?.length > 0 ? cities?.map((city) => (
        <AutocompleteItem key={city.city}>{city.city}</AutocompleteItem>
      )):
      <AutocompleteItem key={'no_data'}>Topilmadi</AutocompleteItem>
      }
    </Autocomplete>
  );
}
