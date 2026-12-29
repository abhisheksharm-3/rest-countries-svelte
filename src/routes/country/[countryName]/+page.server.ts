import { error } from '@sveltejs/kit';
import type { PageServerLoad } from './$types';
import countriesData from '$lib/server/countries.json';

export interface BorderCountry {
  code: string;
  name: string;
}

export interface DetailedCountry {
  name: string;
  officialName: string;
  nativeNames: string[];
  population: number;
  region: string;
  subregion?: string;
  capital?: string;
  tld?: string;
  currencies?: string;
  currencySymbol?: string;
  languages?: string;
  flagUrl: string;
  area?: number;
  demonyms?: string;
  timezones: string[];
  unMember?: boolean;
  maps: {
    googleMaps: string;
    openStreetMaps: string;
  };
  borderCountries: BorderCountry[];
}

const countries: any[] = countriesData;

export const load: PageServerLoad = ({ params }) => {
  const country = countries.find((c) => c.name.common === params.countryName);

  if (!country) {
    throw error(404, 'Country not found');
  }

  const nativeNames: string[] = [];
  if (country.name?.nativeName) {
    Object.entries(country.name.nativeName).forEach(([langCode, nameObj]: [string, any]) => {
      if (nameObj.common && country.languages?.[langCode]) {
        nativeNames.push(`${nameObj.common} (${country.languages[langCode]})`);
      }
    });
  }
  
  const borderCountries: BorderCountry[] = country.borders.map((code: string) => ({
    code,
    name: countries.find((c) => c.cca3 === code).name.common
  }));
  let currencySymbol: string | undefined;
  if (country.currencies) {
    const firstCurrency = Object.values(country.currencies)[0] as any;
    if (firstCurrency?.symbol) {
      currencySymbol = firstCurrency.symbol;
    }
  }
  let demonyms: string | undefined;
  if (country.demonyms?.eng?.m) {
    demonyms = `${country.demonyms.eng.m} (male), ${country.demonyms.eng.f} (female)`;
  }

  const [lat, lng] = country.latlng;

  const formattedCountry: DetailedCountry = {
    name: country.name.common,
    officialName: country.name.official,
    nativeNames: nativeNames,
    population: country.population,
    region: country.region,
    subregion: country.subregion || undefined,
    capital: country.capital[0],
    tld: country.tld[0],
    currencies: Object.values(country.currencies).map((c: any) => c.name).join(', ') || undefined,
    currencySymbol,
    languages: Object.values(country.languages).join(', ') || undefined,
    flagUrl: country.flags.svg,
    area: country.area,
    demonyms,
    timezones: country.timezones,
    unMember: country.unMember,
    maps: {
      googleMaps: `https://www.google.com/maps/search/?api=1&query=${lat},${lng}`,
      openStreetMaps: `https://www.openstreetmap.org/?mlat=${lat}&mlon=${lng}#map=5/${lat}/${lng}`
    },
    borderCountries
  };

  return { country: formattedCountry };
};
