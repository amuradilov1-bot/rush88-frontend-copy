'use client';

import { useMemo } from 'react';
import type { CityOption } from '@rush88/api';

type UseCityOptionsParams = {
  cities: CityOption[];
  selectedCountryIso2?: string;
  currentCityValue?: string;
};

type CitySelectOption = {
  label: string;
  value: string;
};

export const useCityOptions = ({
  cities,
  selectedCountryIso2,
  currentCityValue,
}: UseCityOptionsParams): CitySelectOption[] => {
  return useMemo(() => {
    if (!cities.length) {
      if (!currentCityValue) {
        return [];
      }

      return [
        {
          label: currentCityValue,
          value: currentCityValue,
        },
      ];
    }

    if (!selectedCountryIso2) {
      return cities.map(city => ({
        label: city.name,
        value: city.name,
      }));
    }

    const citiesForCountry = cities.filter(
      city => city.countryIso2 === selectedCountryIso2,
    );

    const source = citiesForCountry.length > 0 ? citiesForCountry : cities;
    let options = source.map(city => ({
      label: city.name,
      value: city.name,
    }));

    if (
      currentCityValue &&
      !options.some(option => option.value === currentCityValue)
    ) {
      options = [
        { label: currentCityValue, value: currentCityValue },
        ...options,
      ];
    }

    return options;
  }, [cities, selectedCountryIso2, currentCityValue]);
};
