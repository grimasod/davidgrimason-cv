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
  <section aria-labelledby="experience-heading" class="cv-section mt-6">
    <h2
      id="experience-heading"
      class="cv-section-title mb-3 border-b border-border pb-1 text-xs font-bold tracking-widest text-accent uppercase"
    >
      Experience
    </h2>

    <ExperienceItem
      v-for="role in roles"
      :key="role.id"
      :role="role"
      :force-expanded="forceExpanded"
    />

    <div v-if="showEarlierEntries" class="mt-4">
      <h3 class="mb-2 text-xs font-bold tracking-wider text-ink uppercase">
        {{ earlierHeading }}
      </h3>
      <ul class="space-y-2">
        <li
          v-for="entry in earlierEntries"
          :key="entry.id"
          class="cv-earlier-item text-sm leading-snug"
        >
          <div class="flex flex-col sm:flex-row sm:items-baseline sm:justify-between">
            <p class="font-semibold text-ink">
              {{ entry.role }}
              <span class="font-normal text-ink-muted"> — {{ entry.organization }}</span>
            </p>
            <span class="shrink-0 text-xs text-ink-muted">
              {{ entry.period }} · {{ entry.location }}
            </span>
          </div>
          <p class="mt-0.5 text-xs text-ink-muted sm:text-sm">
            {{ entry.oneLiner }}
          </p>
          <ul
            v-if="earlierExpanded && entry.expandableDetails && entry.expandableDetails.length > 0"
            class="no-print mt-1 list-disc space-y-0.5 pl-4 text-xs text-ink-muted"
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
        class="no-print mt-2 cursor-pointer inline-flex items-center gap-1 rounded text-xs font-semibold text-accent hover:underline"
        @click="earlierExpanded = !earlierExpanded"
      >
        <span aria-hidden="true">{{ earlierExpanded ? '▾' : '▸' }}</span>
        {{ earlierExpanded ? 'Hide earlier career project details' : 'Show earlier career project details' }}
      </button>
    </div>

    <div v-else class="mt-4 border-t border-border/60 pt-3">
      <p class="text-xs leading-relaxed text-ink-muted">
        <span class="font-semibold text-ink">Earlier Career (1994 – 2017):</span>
        {{ earlierResumeSummary }}
      </p>
    </div>
  </section>
</template>
