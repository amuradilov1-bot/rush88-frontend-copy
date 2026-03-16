export type Country = {
  id: number;
  code: number;
  iso2: string;
  iso3: string;
  allow_registration: boolean;
  name: string;
  available: boolean;
  flag: string | null;
  alpha_2_code: string | null;
};

export type CountriesResponse = {
  data: Country[];
};

export type CountryOption = {
  id: number;
  iso2: string;
  name: string;
};
