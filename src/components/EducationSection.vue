<script setup lang="ts">
import type { EducationEntry, LanguageEntry } from '../types/profile';

defineProps<{
  education: readonly EducationEntry[];
  languages: readonly LanguageEntry[];
}>();
</script>

<template>
  <section aria-labelledby="education-heading" class="mt-7">
    <h2
      id="education-heading"
      class="mb-3 flex items-center gap-2 border-b border-border pb-1.5 font-mono text-xs font-bold tracking-widest text-syntax-amber uppercase"
    >
      <span aria-hidden="true" class="opacity-70">//</span>
      Education &amp; Languages
    </h2>

    <ul class="space-y-2">
      <li
        v-for="item in education"
        :key="item.id"
        class="flex flex-col sm:flex-row sm:items-baseline sm:justify-between"
      >
        <p class="text-sm text-ink">
          <span class="font-semibold">{{ item.credential }}</span>
          <span class="text-ink-muted"> — {{ item.institution }}, {{ item.location }}</span>
        </p>
        <span class="shrink-0 font-mono text-xs text-syntax-amber">{{ item.period }}</span>
      </li>
    </ul>

    <p class="mt-3 text-sm text-ink-muted">
      <span class="font-mono text-xs font-semibold text-syntax-purple">Languages:</span>
      {{ languages.map((l) => `${l.name} (${l.level})`).join(' · ') }}
    </p>
  </section>
</template>
