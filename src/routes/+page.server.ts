import type { PageServerLoad } from "./$types";
import countriesData from '$lib/server/countries.json';

export interface Country {
  name: {
    common: string;
  };
  // Name used in the starter data ("Turkey" for "Türkiye"), so search finds both.
  starterName: string;
  population: number;
  region: string;
  capital: string[];
  flags: {
    svg: string;
  };
}

export const load: PageServerLoad = () => {
  const countries: Country[] = countriesData.map(
    ({ name, starterName, population, region, capital, flags }) => ({
      name: { common: name.common },
      starterName,
      population,
      region,
      capital,
      flags
    })
  );
  countries.sort((a, b) => a.name.common.localeCompare(b.name.common, 'en'));

  return { countries };
};
