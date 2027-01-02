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
  <article
    class="border-l-2 border-border pl-4 transition-colors hover:border-syntax-blue/60"
    :data-role-id="role.id"
  >
    <div class="flex flex-col gap-0.5 sm:flex-row sm:items-baseline sm:justify-between">
      <div>
        <h3 class="text-base font-bold text-ink">
          {{ role.title }}
          <span class="font-normal text-ink-muted"> — </span>
          <a
            v-if="role.companyUrl"
            :href="role.companyUrl"
            target="_blank"
            rel="noopener noreferrer"
            class="font-semibold text-syntax-blue underline-offset-2 transition-colors hover:text-syntax-cyan hover:underline"
          >
            {{ role.company }}
          </a>
          <span v-else class="font-semibold text-syntax-blue">{{ role.company }}</span>
        </h3>
        <p v-if="role.companyContext" class="text-xs text-ink-muted">
          {{ role.companyContext }}
        </p>
      </div>
      <div class="shrink-0 font-mono text-xs font-medium text-syntax-amber sm:text-right">
        <span>{{ role.startDate }} – {{ role.endDate }}</span>
        <span aria-hidden="true" class="text-ink-muted"> · </span>
        <span class="text-ink-muted">{{ role.location }}</span>
      </div>
    </div>

    <p v-if="role.summaryText" class="mt-2 text-sm italic text-ink-muted">
      {{ role.summaryText }}
    </p>

    <ul class="mt-2.5 flex list-disc flex-col gap-1.5 pl-4 text-sm leading-relaxed text-ink marker:text-syntax-purple">
      <li v-for="item in role.highlights" :key="item.id">
        {{ item.text }}
      </li>
    </ul>

    <div class="mt-3 flex flex-wrap items-center gap-1.5">
      <span class="font-mono text-[11px] font-semibold text-syntax-purple">stack:</span>
      <span
        v-for="tech in role.techStack"
        :key="tech"
        class="rounded border border-border bg-surface-muted px-1.5 py-0.5 font-mono text-[11px] text-ink-muted"
      >
        {{ tech }}
      </span>
    </div>

    <div v-if="hasExpandable" class="mt-3">
      <button
        type="button"
        :aria-expanded="isExpanded"
        :aria-controls="`role-details-${role.id}`"
        class="inline-flex cursor-pointer items-center gap-1 rounded font-mono text-xs font-semibold text-syntax-cyan transition-colors hover:text-syntax-blue hover:underline"
        @click="isExpanded = !isExpanded"
      >
        <span aria-hidden="true">{{ isExpanded ? '▾' : '▸' }}</span>
        {{ isExpanded ? 'Hide additional details' : 'Show more details' }}
      </button>

      <div
        v-if="isExpanded"
        :id="`role-details-${role.id}`"
        class="mt-2.5 space-y-3 rounded-lg border border-border border-l-2 border-l-syntax-purple bg-surface-muted p-4 text-xs leading-relaxed text-ink"
      >
        <div v-if="role.hiddenInModeHighlights.length > 0">
          <h4 class="font-mono font-semibold text-syntax-green">Additional CV Highlights</h4>
          <ul class="mt-1.5 list-disc space-y-1 pl-4 text-ink-muted marker:text-syntax-cyan">
            <li v-for="bullet in role.hiddenInModeHighlights" :key="bullet.id">
              {{ bullet.text }}
            </li>
          </ul>
        </div>

        <div v-for="block in role.expandable" :key="block.title">
          <h4 class="font-mono font-semibold text-syntax-green">{{ block.title }}</h4>
          <ul class="mt-1.5 list-disc space-y-1 pl-4 text-ink-muted marker:text-syntax-cyan">
            <li v-for="detail in block.items" :key="detail">
              {{ detail }}
            </li>
          </ul>
          <div v-if="block.links && block.links.length > 0" class="mt-2 flex flex-wrap gap-3 font-mono">
            <a
              v-for="link in block.links"
              :key="link.id"
              :href="link.url"
              target="_blank"
              rel="noopener noreferrer"
              class="font-medium text-syntax-cyan underline-offset-2 transition-colors hover:text-syntax-blue hover:underline"
            >
              {{ link.label }} ({{ link.displayText }}) ↗
            </a>
          </div>
          <p v-if="block.techStack && block.techStack.length > 0" class="mt-1.5 font-mono text-[11px] text-ink-muted">
            <span class="font-medium text-syntax-amber">tech:</span>
            {{ block.techStack.join(' · ') }}
          </p>
        </div>
      </div>
    </div>
  </article>
</template>
