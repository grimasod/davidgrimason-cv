<script setup lang="ts">
import type { SkillGroup } from '../types/profile';

defineProps<{
  groups: readonly SkillGroup[];
}>();

interface GroupPalette {
  label: string;
  chip: string;
}

const paletteByGroupId: Record<string, GroupPalette> = {
  frontend: {
    label: 'text-syntax-blue',
    chip: 'border-syntax-blue/25 bg-tint-blue text-ink',
  },
  backend: {
    label: 'text-syntax-green',
    chip: 'border-syntax-green/25 bg-tint-green text-ink',
  },
  data: {
    label: 'text-syntax-cyan',
    chip: 'border-syntax-cyan/25 bg-tint-cyan text-ink',
  },
  tooling: {
    label: 'text-syntax-amber',
    chip: 'border-syntax-amber/25 bg-tint-amber text-ink',
  },
  leadership: {
    label: 'text-syntax-purple',
    chip: 'border-syntax-purple/25 bg-tint-purple text-ink',
  },
};

const fallbackPalette: GroupPalette = {
  label: 'text-syntax-blue',
  chip: 'border-syntax-blue/25 bg-tint-blue text-ink',
};

function getPalette(id: string): GroupPalette {
  return paletteByGroupId[id] ?? fallbackPalette;
}
</script>

<template>
  <section aria-labelledby="skills-heading" class="mt-7">
    <h2
      id="skills-heading"
      class="mb-3 flex items-center gap-2 border-b border-border pb-1.5 font-mono text-xs font-bold tracking-widest text-syntax-purple uppercase"
    >
      <span aria-hidden="true" class="opacity-70">//</span>
      Core Skills
    </h2>
    <dl class="grid gap-3">
      <div
        v-for="group in groups"
        :key="group.id"
        class="flex flex-col gap-1.5 text-sm sm:flex-row sm:items-start sm:gap-3"
      >
        <dt
          class="shrink-0 pt-0.5 font-mono text-xs font-semibold sm:w-48"
          :class="getPalette(group.id).label"
        >
          {{ group.label }}
        </dt>
        <dd class="flex flex-wrap gap-1.5">
          <span
            v-for="skill in group.skills"
            :key="skill.name"
            class="rounded-md border px-2 py-0.5 font-mono text-xs leading-snug"
            :class="getPalette(group.id).chip"
          >
            {{ skill.name }}
          </span>
        </dd>
      </div>
    </dl>
  </section>
</template>
