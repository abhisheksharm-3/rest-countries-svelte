# REST Countries SvelteKit

A country explorer: search 250 countries and territories, filter by region, and open a page for each one with its flag, languages, currencies, timezones and neighbours.

Live: [restcountriesvelte.vercel.app](https://restcountriesvelte.vercel.app/)

![Home page, December 2026](static/demo/current.png)

## History

- **July 2024:** built over two days. The challenge files are still in the repo.
- **June to August 2025:** restyled, and the country page split into components.
- **December 2026:** every page prerendered.

The site as it looked in July 2024:

| Light | Dark |
|---|---|
| ![Home page in light mode, July 2024](static/demo/desktop-light.png) | ![Home page in dark mode, July 2024](static/demo/desktop-dark.png) |

## Why the data is bundled

The site used to call the REST Countries v3.1 API on every visit, and the version that replaced it needs a key. The data now sits in `src/lib/server/countries.json` and the flags in `static/flags`. The build turns them into 251 static pages.

What that means for the numbers:

- **Population is a snapshot from around 2020**, not live. India is listed at 1,380,004,385.
- Names, capitals, borders and currencies are as of world-countries 5.1.0.
- Coat of arms, driving side, first day of the week and flag descriptions came from the old API. I had no bundled source for them, so those fields are gone.
- A field with no value, such as Antarctica's capital, is hidden.

`scripts/build-data.mjs` shows how the two sources were joined, including one correction: Vatican City is a UN observer, not a member.

## Run it

```
bun install
bun run dev
```

`bun run build` writes the static site to `build`, and `bun run check` runs the type check.

## Built with

SvelteKit 2, Svelte 4, TypeScript, Tailwind CSS 3 and shadcn-svelte.

## Data credits

- [world-countries](https://github.com/mledoze/countries) 5.1.0 by Mohammed Le Doze: names, capitals, regions, borders, currencies, languages, demonyms, areas and UN membership. It is licensed under the [Open Database License (ODbL) 1.0](https://opendatacommons.org/licenses/odbl/1-0/). `src/lib/server/countries.json` is derived from it and is available under the same licence.
- `data.json` from the [Frontend Mentor challenge](https://www.frontendmentor.io/challenges/rest-countries-api-with-color-theme-switcher-5cacc469fec04111f7b848ca): population and timezones, plus currencies for three places world-countries leaves empty.
- Flags from [Flagpedia](https://flagpedia.net), which bases them on Wikimedia Commons files and states they are in the public domain.

## Parked

I started this on 3 July 2024 as a Frontend Mentor challenge. It was my first Svelte project, three days before Aestoti, my other one. I was used to React, where the HTML goes inside the JavaScript, so writing JavaScript inside HTML felt weird until I got around it, and then it felt easy and smooth. The API it relied on was later retired and the site went blank, so the last update moved the data into the repo. It now runs without a server or a key, and it's finished.
