// Joins the Frontend Mentor data.json with the world-countries package into
// src/lib/server/countries.json, in the shape the REST Countries v3.1 API used.
// It has already been run; the site does not need it to build. To run it again:
//   npm pack world-countries@5.1.0 && tar xzf world-countries-5.1.0.tgz
//   node scripts/build-data.mjs package/countries.json
import assert from 'node:assert/strict';
import { existsSync, readFileSync, writeFileSync } from 'node:fs';

const root = new URL('..', import.meta.url);
const starter = 'rest-countries-api-with-color-theme-switcher-master/';
const readJson = (path) => JSON.parse(readFileSync(path, 'utf8'));

const world = readJson(process.argv[2]);
const starterByCode = new Map(
	readJson(new URL(`${starter}${starter}data.json`, root)).map((c) => [c.alpha3Code, c])
);

const countries = world.map((w) => {
	const s = starterByCode.get(w.cca3);
	assert(s, `${w.cca3} is missing from data.json`);

	// world-countries has no currency for a few places (Micronesia, for one) that data.json covers.
	const currencies = Object.keys(w.currencies).length
		? w.currencies
		: Object.fromEntries((s.currencies ?? []).map(({ code, name, symbol }) => [code, { name, symbol }]));
	const flag = `/flags/${w.cca2.toLowerCase()}.svg`;
	assert(existsSync(new URL(`static${flag}`, root)), `${flag} is missing`);

	return {
		cca3: w.cca3,
		name: { common: w.name.common, official: w.name.official, nativeName: w.name.native },
		starterName: s.name,
		population: s.population,
		region: w.region,
		subregion: w.subregion,
		capital: w.capital,
		tld: w.tld,
		currencies,
		languages: w.languages,
		demonyms: w.demonyms,
		area: w.area > 0 ? w.area : undefined, // -1 means unknown
		latlng: w.latlng,
		timezones: s.timezones,
		// world-countries 5.1.0 lists Vatican City as a member. It is an observer.
		unMember: w.unMember && w.cca3 !== 'VAT',
		borders: w.borders,
		flags: { svg: flag }
	};
});

const codes = new Set(countries.map((c) => c.cca3));
assert.equal(countries.length, 250);
assert.equal(codes.size, 250);
assert.equal(new Set(countries.map((c) => c.name.common)).size, 250);
assert.equal(countries.filter((c) => c.unMember).length, 193);
for (const c of countries) {
	assert(Number.isInteger(c.population), `${c.cca3} has no population`);
	for (const b of c.borders) assert(codes.has(b), `${c.cca3} borders unknown ${b}`);
}

writeFileSync(
	new URL('src/lib/server/countries.json', root),
	'[\n' + countries.map((c) => JSON.stringify(c)).join(',\n') + '\n]\n'
);
