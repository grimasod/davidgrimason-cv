<script setup lang="ts">
import type { ThemePreference } from '../composables/useTheme';
import type { ViewMode } from '../types/profile';

const props = defineProps<{
  mode: ViewMode;
  theme: ThemePreference;
  allExpanded: boolean;
}>();

const emit = defineEmits<{
  'update:mode': [mode: ViewMode];
  toggleExpandAll: [];
  cycleTheme: [];
}>();

const themeLabels: Record<ThemePreference, string> = {
  light: 'Light',
  dark: 'Dark',
  system: 'Auto',
};

const themeDotClass: Record<ThemePreference, string> = {
  light: 'bg-syntax-amber',
  dark: 'bg-syntax-purple',
  system: 'bg-syntax-cyan',
};
</script>

<template>
  <nav
    aria-label="CV view and display controls"
    class="sticky top-0 z-30 border-b border-border bg-surface/90 backdrop-blur-md"
  >
    <div class="mx-auto flex max-w-4xl flex-wrap items-center justify-between gap-2 px-4 py-2.5 sm:px-6">
      <div
        class="inline-flex rounded-lg border border-border-control bg-surface-muted p-0.5"
        role="group"
        aria-label="Document format"
      >
        <button
          type="button"
          :aria-pressed="props.mode === 'cv'"
          class="cursor-pointer rounded-md px-3 py-1 text-xs font-semibold transition-colors sm:text-sm"
          :class="
            props.mode === 'cv'
              ? 'bg-accent text-accent-foreground'
              : 'text-ink-muted hover:text-ink'
          "
          @click="emit('update:mode', 'cv')"
        >
          Curriculum Vitae
        </button>
        <button
          type="button"
          :aria-pressed="props.mode === 'resume'"
          class="cursor-pointer rounded-md px-3 py-1 text-xs font-semibold transition-colors sm:text-sm"
          :class="
            props.mode === 'resume'
              ? 'bg-accent text-accent-foreground'
              : 'text-ink-muted hover:text-ink'
          "
          @click="emit('update:mode', 'resume')"
        >
          Resume
        </button>
      </div>

      <div class="flex flex-wrap items-center gap-1.5 sm:gap-2">
        <button
          type="button"
          class="cursor-pointer rounded-md border border-border-control bg-surface px-2.5 py-1 text-xs font-medium text-ink transition-colors hover:border-syntax-cyan/70 hover:bg-surface-muted"
          @click="emit('toggleExpandAll')"
        >
          {{ props.allExpanded ? 'Collapse details' : 'Expand details' }}
        </button>

        <button
          type="button"
          class="inline-flex cursor-pointer items-center gap-1.5 rounded-md border border-border-control bg-surface px-2.5 py-1 text-xs font-medium text-ink transition-colors hover:border-syntax-purple/70 hover:bg-surface-muted"
          :aria-label="`Switch color theme (current: ${themeLabels[props.theme]})`"
          @click="emit('cycleTheme')"
        >
          <span
            aria-hidden="true"
            class="h-2 w-2 rounded-full"
            :class="themeDotClass[props.theme]"
          ></span>
          Theme: {{ themeLabels[props.theme] }}
        </button>
      </div>
    </div>
  </nav>
</template>
