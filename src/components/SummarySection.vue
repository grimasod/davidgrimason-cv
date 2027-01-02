<script setup lang="ts">
defineProps<{
  summary: string;
}>();
</script>

<template>
  <section aria-labelledby="summary-heading" class="mt-7">
    <h2
      id="summary-heading"
      class="mb-2.5 flex items-center gap-2 border-b border-border pb-1.5 font-mono text-xs font-bold tracking-widest text-syntax-cyan uppercase"
    >
      <span aria-hidden="true" class="opacity-70">//</span>
      Profile
    </h2>
    <p class="text-sm leading-relaxed text-ink">
      {{ summary }}
    </p>
  </section>
</template>
