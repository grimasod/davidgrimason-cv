<script setup lang="ts">
import type { SkillGroup } from '../types/profile';

defineProps<{
  groups: readonly SkillGroup[];
}>();
</script>

<template>
  <section aria-labelledby="skills-heading" class="cv-section mt-6">
    <h2
      id="skills-heading"
      class="cv-section-title mb-2.5 border-b border-border pb-1 text-xs font-bold tracking-widest text-accent uppercase"
    >
      Core Skills
    </h2>
    <dl class="cv-skills-list grid gap-1.5">
      <div
        v-for="group in groups"
        :key="group.id"
        class="cv-skill-row flex flex-col gap-0.5 text-sm sm:flex-row sm:gap-2"
      >
        <dt class="cv-skill-label shrink-0 font-semibold text-ink sm:w-48">
          {{ group.label }}:
        </dt>
        <dd class="text-ink-muted">
          {{ group.skills.map((s) => s.name).join(' · ') }}
        </dd>
      </div>
    </dl>
  </section>
</template>
