<script lang="ts">
  import type { DetailedCountry } from "../../../routes/country/[countryName]/+page.server";

  export let country: DetailedCountry;
</script>

<div class="card-minimal group">
  <div class="aspect-[4/3] flex items-center justify-center bg-muted/20 rounded-lg overflow-hidden">
    <img
      src={country.flagUrl}
      alt={`Flag of ${country.name}`}
      class="max-w-full max-h-full object-contain transition-transform duration-300 group-hover:scale-105"
    />
  </div>

</div>