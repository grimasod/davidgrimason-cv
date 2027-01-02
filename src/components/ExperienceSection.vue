<script setup lang="ts">
import { ref, watch } from 'vue';
import type { FilteredRole } from '../composables/useProfileView';
import type { EarlierRoleSummary } from '../types/profile';
import ExperienceItem from './ExperienceItem.vue';

const props = defineProps<{
  roles: readonly FilteredRole[];
  showEarlierEntries: boolean;
  earlierHeading: string;
  earlierResumeSummary: string;
  earlierEntries: readonly EarlierRoleSummary[];
  forceExpanded: boolean;
}>();

const earlierExpanded = ref(false);

watch(
  () => props.forceExpanded,
  (val) => {
    earlierExpanded.value = val;
  },
);
</script>

<template>
  <section aria-labelledby="experience-heading" class="mt-7">
    <h2
      id="experience-heading"
      class="mb-4 flex items-center gap-2 border-b border-border pb-1.5 font-mono text-xs font-bold tracking-widest text-syntax-blue uppercase"
    >
      <span aria-hidden="true" class="opacity-70">//</span>
      Experience
    </h2>

    <div class="space-y-6">
      <ExperienceItem
        v-for="role in roles"
        :key="role.id"
        :role="role"
        :force-expanded="forceExpanded"
      />
    </div>

    <div v-if="showEarlierEntries" class="mt-6 border-t border-border/70 pt-5">
      <h3 class="mb-3 font-mono text-xs font-bold tracking-wider text-syntax-purple uppercase">
        {{ earlierHeading }}
      </h3>
      <ul class="space-y-3">
        <li
          v-for="entry in earlierEntries"
          :key="entry.id"
          class="border-l-2 border-border pl-3.5 text-sm leading-snug"
        >
          <div class="flex flex-col gap-0.5 sm:flex-row sm:items-baseline sm:justify-between">
            <p class="font-semibold text-ink">
              {{ entry.role }}
              <span class="font-normal text-syntax-blue"> — {{ entry.organization }}</span>
            </p>
            <span class="shrink-0 font-mono text-xs text-syntax-amber">
              {{ entry.period }} · {{ entry.location }}
            </span>
          </div>
          <p class="mt-1 text-xs text-ink-muted sm:text-sm">
            {{ entry.oneLiner }}
          </p>
          <ul
            v-if="earlierExpanded && entry.expandableDetails && entry.expandableDetails.length > 0"
            class="mt-1.5 list-disc space-y-1 pl-4 text-xs text-ink-muted marker:text-syntax-purple"
          >
            <li v-for="detail in entry.expandableDetails" :key="detail">
              {{ detail }}
            </li>
          </ul>
        </li>
      </ul>

      <button
        type="button"
        :aria-expanded="earlierExpanded"
        class="mt-3 inline-flex cursor-pointer items-center gap-1 rounded font-mono text-xs font-semibold text-syntax-cyan transition-colors hover:text-syntax-blue hover:underline"
        @click="earlierExpanded = !earlierExpanded"
      >
        <span aria-hidden="true">{{ earlierExpanded ? '▾' : '▸' }}</span>
        {{ earlierExpanded ? 'Hide earlier career project details' : 'Show earlier career project details' }}
      </button>
    </div>

    <div v-else class="mt-5 border-t border-border/70 pt-3.5">
      <p class="text-xs leading-relaxed text-ink-muted">
        <span class="font-mono font-semibold text-syntax-purple">Earlier Career (1994 – 2017):</span>
        {{ earlierResumeSummary }}
      </p>
    </div>
  </section>
</template>
