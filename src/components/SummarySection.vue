<script setup lang="ts">
defineProps<{
  summary: string;
}>();
</script>

<template>
  <section aria-labelledby="summary-heading" class="cv-section mt-6">
    <h2
      id="summary-heading"
      class="cv-section-title mb-2 border-b border-border pb-1 text-xs font-bold tracking-widest text-accent uppercase"
    >
      Profile
    </h2>
    <p class="cv-summary text-sm leading-relaxed text-ink">
      {{ summary }}
    </p>
  </section>
</template>
