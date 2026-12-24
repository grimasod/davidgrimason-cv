<script setup lang="ts">
import type { OpenSourceEntry } from '../types/profile';

defineProps<{
  entries: readonly OpenSourceEntry[];
}>();
</script>

<template>
  <section aria-labelledby="oss-heading" class="cv-section mt-6">
    <h2
      id="oss-heading"
      class="cv-section-title mb-2.5 border-b border-border pb-1 text-xs font-bold tracking-widest text-accent uppercase"
    >
      Open Source
    </h2>
    <ul class="space-y-3">
      <li v-for="item in entries" :key="item.id" class="cv-oss-item">
        <div class="flex flex-wrap items-baseline justify-between gap-x-3">
          <h3 class="text-sm font-bold text-ink">
            {{ item.name }}
            <span class="font-normal text-ink-muted"> — {{ item.role }}</span>
          </h3>
          <span v-if="item.period" class="text-xs text-ink-muted">{{ item.period }}</span>
        </div>
        <p class="mt-0.5 text-sm leading-relaxed text-ink-muted">
          {{ item.summary }}
        </p>
        <div v-if="item.links.length > 0" class="mt-1 flex flex-wrap gap-x-3 gap-y-0.5 text-xs">
          <a
            v-for="link in item.links"
            :key="link.id"
            :href="link.url"
            target="_blank"
            rel="noopener noreferrer"
            class="font-medium text-accent underline-offset-2 hover:underline"
          >
            {{ link.displayText }}
          </a>
        </div>
      </li>
    </ul>
  </section>
</template>
