<script setup lang="ts">
import { ref } from 'vue';
import type { ThemePreference } from '../composables/useTheme';
import type { ViewMode } from '../types/profile';

const props = defineProps<{
  mode: ViewMode;
  theme: ThemePreference;
  allExpanded: boolean;
  printEmail: string;
}>();

const emit = defineEmits<{
  'update:mode': [mode: ViewMode];
  'update:printEmail': [email: string];
  toggleExpandAll: [];
  cycleTheme: [];
  print: [];
}>();

const showEmailPanel = ref(false);

const themeLabels: Record<ThemePreference, string> = {
  light: 'Light',
  dark: 'Dark',
  system: 'Auto',
};
</script>

<template>
  <nav
    aria-label="CV view and export controls"
    class="no-print sticky top-0 z-30 border-b border-border bg-surface/90 backdrop-blur-md"
  >
    <div class="mx-auto flex max-w-4xl flex-wrap items-center justify-between gap-2 px-4 py-2.5 sm:px-6">
      <div class="inline-flex rounded-lg border border-border-control bg-surface-muted p-0.5" role="group" aria-label="Document format">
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
          class="cursor-pointer rounded-md border border-border-control bg-surface px-2.5 py-1 text-xs font-medium text-ink transition-colors hover:border-accent/60 hover:bg-surface-muted"
          @click="emit('toggleExpandAll')"
        >
          {{ props.allExpanded ? 'Collapse details' : 'Expand details' }}
        </button>

        <button
          type="button"
          :aria-expanded="showEmailPanel"
          aria-controls="pdf-email-panel"
          class="cursor-pointer rounded-md border border-border-control bg-surface px-2.5 py-1 text-xs font-medium transition-colors hover:border-accent/60 hover:bg-surface-muted"
          :class="props.printEmail ? 'border-accent/60 text-accent' : 'text-ink'"
          title="Optional email injected only when printing/exporting a PDF (never stored or committed)"
          @click="showEmailPanel = !showEmailPanel"
        >
          {{ props.printEmail ? 'PDF email set' : 'PDF email' }}
        </button>

        <button
          type="button"
          class="cursor-pointer rounded-md border border-border-control bg-surface px-2.5 py-1 text-xs font-medium text-ink transition-colors hover:border-accent/60 hover:bg-surface-muted"
          :aria-label="`Switch color theme (current: ${themeLabels[props.theme]})`"
          @click="emit('cycleTheme')"
        >
          Theme: {{ themeLabels[props.theme] }}
        </button>

        <button
          type="button"
          class="cursor-pointer rounded-md bg-accent px-3 py-1 text-xs font-semibold text-accent-foreground transition-opacity hover:opacity-90"
          @click="emit('print')"
        >
          Print / Save PDF
        </button>
      </div>
    </div>

    <div
      v-if="showEmailPanel"
      id="pdf-email-panel"
      class="border-t border-border bg-surface-muted/95 px-4 py-2.5 text-xs text-ink-muted sm:px-6"
    >
      <div class="mx-auto flex max-w-4xl flex-wrap items-center justify-between gap-2">
        <label for="pdf-email-input" class="flex flex-1 flex-wrap items-center gap-2">
          <span class="font-medium text-ink">Print-only email:</span>
          <input
            id="pdf-email-input"
            type="email"
            autocomplete="off"
            placeholder="Optional — shown only in printed PDF"
            :value="props.printEmail"
            class="min-w-56 flex-1 rounded border border-border bg-surface px-2.5 py-1 text-xs text-ink placeholder:text-ink-muted/70"
            @input="emit('update:printEmail', ($event.target as HTMLInputElement).value.trim())"
          />
        </label>
        <span class="text-[11px]">
          Never saved to browser storage or committed to git. Local default reads <code>VITE_CONTACT_EMAIL</code>.
        </span>
      </div>
    </div>
  </nav>
</template>
