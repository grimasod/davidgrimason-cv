<script setup lang="ts">
import { computed, ref, watch } from 'vue';
import type { FilteredRole } from '../composables/useProfileView';

const props = defineProps<{
  role: FilteredRole;
  forceExpanded: boolean;
}>();

const isExpanded = ref(false);

watch(
  () => props.forceExpanded,
  (val) => {
    isExpanded.value = val;
  },
);

const hasExpandable = computed(
  () =>
    (props.role.expandable && props.role.expandable.length > 0) ||
    props.role.hiddenInModeHighlights.length > 0,
);
</script>

<template>
  <article class="cv-role mb-5 last:mb-0" :data-role-id="role.id">
    <div class="cv-role-header flex flex-col gap-0.5 sm:flex-row sm:items-baseline sm:justify-between">
      <div>
        <h3 class="cv-role-title text-base font-bold text-ink">
          {{ role.title }}
          <span class="font-normal text-ink-muted"> — </span>
          <a
            v-if="role.companyUrl"
            :href="role.companyUrl"
            target="_blank"
            rel="noopener noreferrer"
            class="font-semibold text-accent underline-offset-2 hover:underline"
          >
            {{ role.company }}
          </a>
          <span v-else class="font-semibold text-ink">{{ role.company }}</span>
        </h3>
        <p v-if="role.companyContext" class="text-xs text-ink-muted">
          {{ role.companyContext }}
        </p>
      </div>
      <div class="shrink-0 text-xs font-medium text-ink-muted sm:text-right">
        <span>{{ role.startDate }} – {{ role.endDate }}</span>
        <span aria-hidden="true"> · </span>
        <span>{{ role.location }}</span>
      </div>
    </div>

    <p v-if="role.summaryText" class="mt-1.5 text-sm italic text-ink-muted">
      {{ role.summaryText }}
    </p>

    <ul class="cv-role-bullets mt-2 flex list-disc flex-col gap-1.5 pl-4 text-sm leading-relaxed text-ink">
      <li v-for="item in role.highlights" :key="item.id">
        {{ item.text }}
      </li>
    </ul>

    <p class="cv-role-stack mt-2 text-xs text-ink-muted">
      <span class="font-semibold text-ink">Stack:</span>
      {{ role.techStack.join(' · ') }}
    </p>

    <div v-if="hasExpandable" class="no-print mt-2.5">
      <button
        type="button"
        :aria-expanded="isExpanded"
        :aria-controls="`role-details-${role.id}`"
        class="cursor-pointer inline-flex items-center gap-1 rounded text-xs font-semibold text-accent hover:underline"
        @click="isExpanded = !isExpanded"
      >
        <span aria-hidden="true">{{ isExpanded ? '▾' : '▸' }}</span>
        {{ isExpanded ? 'Hide additional details' : 'Show more details' }}
      </button>

      <div
        v-if="isExpanded"
        :id="`role-details-${role.id}`"
        class="mt-2 space-y-3 rounded-lg border border-border bg-surface-muted p-3.5 text-xs leading-relaxed text-ink"
      >
        <div v-if="role.hiddenInModeHighlights.length > 0">
          <h4 class="font-semibold text-ink">Additional CV Highlights</h4>
          <ul class="mt-1 list-disc space-y-1 pl-4 text-ink-muted">
            <li v-for="bullet in role.hiddenInModeHighlights" :key="bullet.id">
              {{ bullet.text }}
            </li>
          </ul>
        </div>

        <div v-for="block in role.expandable" :key="block.title">
          <h4 class="font-semibold text-ink">{{ block.title }}</h4>
          <ul class="mt-1 list-disc space-y-1 pl-4 text-ink-muted">
            <li v-for="detail in block.items" :key="detail">
              {{ detail }}
            </li>
          </ul>
          <div v-if="block.links && block.links.length > 0" class="mt-1.5 flex flex-wrap gap-3">
            <a
              v-for="link in block.links"
              :key="link.id"
              :href="link.url"
              target="_blank"
              rel="noopener noreferrer"
              class="font-medium text-accent underline-offset-2 hover:underline"
            >
              {{ link.label }} ({{ link.displayText }}) ↗
            </a>
          </div>
          <p v-if="block.techStack && block.techStack.length > 0" class="mt-1 text-[11px] text-ink-muted">
            <span class="font-medium text-ink">Technologies:</span>
            {{ block.techStack.join(' · ') }}
          </p>
        </div>
      </div>
    </div>
  </article>
</template>
