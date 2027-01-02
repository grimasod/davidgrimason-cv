<script setup lang="ts">
import type { OwnedLink } from '../types/profile';

defineProps<{
  name: string;
  headline: string;
  locationLabel: string;
  workAuthorization: string;
  relocationNote: string;
  links: readonly OwnedLink[];
}>();
</script>

<template>
  <header class="border-b border-border pb-6">
    <div class="flex flex-col gap-1 sm:flex-row sm:items-baseline sm:justify-between">
      <div>
        <h1 class="text-3xl font-bold tracking-tight text-ink sm:text-4xl">
          {{ name }}
        </h1>
        <p class="mt-1 text-base font-medium text-syntax-blue sm:text-lg">
          {{ headline }}
        </p>
      </div>
      <p class="font-mono text-xs font-medium text-syntax-amber sm:text-right">
        {{ locationLabel }}
      </p>
    </div>

    <div class="mt-3.5 flex flex-wrap items-center gap-x-3 gap-y-2 text-xs text-ink-muted sm:text-sm">
      <span
        class="inline-flex items-center rounded-md border border-syntax-green/30 bg-tint-green px-2.5 py-0.5 text-xs font-semibold text-syntax-green"
      >
        {{ workAuthorization }}
      </span>
      <span>{{ relocationNote }}</span>
    </div>

    <ul
      aria-label="Verified profile links"
      class="mt-3 flex flex-wrap items-center gap-x-4 gap-y-1.5 font-mono text-xs sm:text-[13px]"
    >
      <li v-for="link in links" :key="link.id">
        <a
          :href="link.url"
          target="_blank"
          rel="noopener noreferrer"
          class="font-medium text-syntax-cyan underline-offset-2 transition-colors hover:text-syntax-blue hover:underline"
        >
          {{ link.displayText }}
        </a>
      </li>
    </ul>
  </header>
</template>
