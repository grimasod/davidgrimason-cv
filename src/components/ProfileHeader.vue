<script setup lang="ts">
import type { OwnedLink } from '../types/profile';

defineProps<{
  name: string;
  headline: string;
  locationLabel: string;
  workAuthorization: string;
  relocationNote: string;
  links: readonly OwnedLink[];
  printEmail: string;
}>();
</script>

<template>
  <header class="cv-header border-b border-border pb-5">
    <div class="flex flex-col gap-1 sm:flex-row sm:items-baseline sm:justify-between">
      <div>
        <h1 class="cv-name text-3xl font-bold tracking-tight text-ink sm:text-4xl">
          {{ name }}
        </h1>
        <p class="cv-headline mt-1 text-base font-medium text-accent sm:text-lg">
          {{ headline }}
        </p>
      </div>
      <p class="text-xs font-medium text-ink-muted sm:text-right sm:text-sm">
        {{ locationLabel }}
      </p>
    </div>

    <div class="cv-meta mt-3 flex flex-wrap items-center gap-x-4 gap-y-1 text-xs text-ink-muted sm:text-sm">
      <span class="font-semibold text-ink">{{ workAuthorization }}</span>
      <span aria-hidden="true" class="hidden text-border sm:inline">·</span>
      <span>{{ relocationNote }}</span>
    </div>

    <ul
      aria-label="Verified profile links"
      class="cv-meta mt-2.5 flex flex-wrap items-center gap-x-4 gap-y-1 text-xs sm:text-sm"
    >
      <li v-if="printEmail" class="print-only-inline items-center">
        <a :href="`mailto:${printEmail}`" class="font-medium text-accent hover:underline">
          {{ printEmail }}
        </a>
      </li>
      <li v-for="link in links" :key="link.id">
        <a
          :href="link.url"
          target="_blank"
          rel="noopener noreferrer"
          class="font-medium text-accent underline-offset-2 hover:underline"
        >
          {{ link.displayText }}
        </a>
      </li>
    </ul>
  </header>
</template>
