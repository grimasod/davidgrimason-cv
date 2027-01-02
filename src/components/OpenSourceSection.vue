<script setup lang="ts">
import type { OpenSourceEntry } from '../types/profile';

defineProps<{
  entries: readonly OpenSourceEntry[];
}>();
</script>

<template>
  <section aria-labelledby="oss-heading" class="mt-7">
    <h2
      id="oss-heading"
      class="mb-3 flex items-center gap-2 border-b border-border pb-1.5 font-mono text-xs font-bold tracking-widest text-syntax-green uppercase"
    >
      <span aria-hidden="true" class="opacity-70">//</span>
      Open Source
    </h2>
    <ul class="space-y-3.5">
      <li
        v-for="item in entries"
        :key="item.id"
        class="border-l-2 border-syntax-green/40 pl-3.5"
      >
        <div class="flex flex-wrap items-baseline justify-between gap-x-3 gap-y-1">
          <h3 class="text-sm font-bold text-syntax-green">
            {{ item.name }}
            <span class="font-normal text-ink-muted"> — {{ item.role }}</span>
          </h3>
          <span
            v-if="item.period"
            class="rounded border border-syntax-amber/25 bg-tint-amber px-2 py-0.5 font-mono text-[11px] text-syntax-amber"
          >
            {{ item.period }}
          </span>
        </div>
        <p class="mt-1 text-sm leading-relaxed text-ink-muted">
          {{ item.summary }}
        </p>
        <div v-if="item.links.length > 0" class="mt-1.5 flex flex-wrap gap-x-4 gap-y-1 font-mono text-xs">
          <a
            v-for="link in item.links"
            :key="link.id"
            :href="link.url"
            target="_blank"
            rel="noopener noreferrer"
            class="font-medium text-syntax-cyan underline-offset-2 transition-colors hover:text-syntax-blue hover:underline"
          >
            {{ link.displayText }}
          </a>
        </div>
      </li>
    </ul>
  </section>
</template>
