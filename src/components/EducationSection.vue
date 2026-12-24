<script setup lang="ts">
import type { EducationEntry, LanguageEntry } from '../types/profile';

defineProps<{
  education: readonly EducationEntry[];
  languages: readonly LanguageEntry[];
  showInterests: boolean;
  interests: readonly string[];
}>();
</script>

<template>
  <section aria-labelledby="education-heading" class="cv-section mt-6">
    <h2
      id="education-heading"
      class="cv-section-title mb-2.5 border-b border-border pb-1 text-xs font-bold tracking-widest text-accent uppercase"
    >
      Education &amp; Languages
    </h2>

    <ul class="space-y-2">
      <li
        v-for="item in education"
        :key="item.id"
        class="cv-edu-item flex flex-col sm:flex-row sm:items-baseline sm:justify-between"
      >
        <p class="text-sm text-ink">
          <span class="font-semibold">{{ item.credential }}</span>
          <span class="text-ink-muted"> — {{ item.institution }}, {{ item.location }}</span>
        </p>
        <span class="shrink-0 text-xs text-ink-muted">{{ item.period }}</span>
      </li>
    </ul>

    <p class="cv-edu-item mt-2.5 text-sm text-ink-muted">
      <span class="font-semibold text-ink">Languages:</span>
      {{ languages.map((l) => `${l.name} (${l.level})`).join(' · ') }}
    </p>

    <p v-if="showInterests && interests.length > 0" class="cv-edu-item mt-1.5 text-sm text-ink-muted">
      <span class="font-semibold text-ink">Interests:</span>
      {{ interests.join(' · ') }}
    </p>
  </section>
</template>
