type CityCountry = {
  id: number;
  iso2: string;
};

export type City = {
  id: number;
  name: string;
  country_id?: number;
  country_code?: string;
  country?: CityCountry;
} & Record<string, unknown>;

export type CitiesResponse = {
  data: City[];
};

export type CityOption = {
  id: number;
  name: string;
  countryIso2?: string;
};
