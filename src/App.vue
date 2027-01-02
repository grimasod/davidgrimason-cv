<script setup lang="ts">
import { ref } from 'vue';
import ControlBar from './components/ControlBar.vue';
import EducationSection from './components/EducationSection.vue';
import ExperienceSection from './components/ExperienceSection.vue';
import OpenSourceSection from './components/OpenSourceSection.vue';
import ProfileHeader from './components/ProfileHeader.vue';
import SkillsSection from './components/SkillsSection.vue';
import SummarySection from './components/SummarySection.vue';
import { useProfileView } from './composables/useProfileView';
import { useTheme } from './composables/useTheme';
import { useViewMode } from './composables/useViewMode';
import { profile } from './data/profile';

const { mode, setMode } = useViewMode();
const { preference: theme, cycleTheme } = useTheme();
const view = useProfileView(profile, mode);

const allExpanded = ref(false);
</script>

<template>
  <div class="min-h-screen bg-canvas text-ink">
    <a
      href="#cv-content"
      class="sr-only focus:not-sr-only focus:fixed focus:top-2 focus:left-2 focus:z-50 focus:rounded bg-accent px-3 py-1.5 text-xs font-semibold text-accent-foreground"
    >
      Skip to CV content
    </a>

    <ControlBar
      :mode="mode"
      :theme="theme"
      :all-expanded="allExpanded"
      @update:mode="setMode"
      @toggle-expand-all="allExpanded = !allExpanded"
      @cycle-theme="cycleTheme"
    />

    <main id="cv-content" class="px-3 py-6 sm:px-6 sm:py-10">
      <div
        class="cv-sheet mx-auto max-w-4xl overflow-hidden rounded-xl border border-border bg-surface shadow-sm"
      >
        <div class="ide-spectrum-bar h-1 w-full" aria-hidden="true"></div>

        <div class="px-6 py-7 sm:px-10 sm:py-10">
          <ProfileHeader
            :name="profile.identity.name"
            :headline="view.headline"
            :location-label="profile.identity.locationLabel"
            :work-authorization="profile.identity.workAuthorization"
            :relocation-note="view.relocationNote"
            :links="view.links"
          />

          <SummarySection :summary="view.summary" />

          <SkillsSection :groups="view.skillGroups" />

          <ExperienceSection
            :roles="view.experience"
            :show-earlier-entries="view.showEarlierEntries"
            :earlier-heading="profile.earlierExperience.cvHeading"
            :earlier-resume-summary="profile.earlierExperience.resumeSummaryLine"
            :earlier-entries="profile.earlierExperience.entries"
            :force-expanded="allExpanded"
          />

          <OpenSourceSection :entries="view.openSource" />

          <EducationSection
            :education="view.education"
            :languages="profile.languages"
          />
        </div>
      </div>

      <footer class="mx-auto mt-6 max-w-4xl text-center font-mono text-xs text-ink-muted">
        <p>
          Built with Vue 3, TypeScript &amp; Tailwind CSS ·
          <a
            href="https://github.com/grimasod/davidgrimason-cv"
            target="_blank"
            rel="noopener noreferrer"
            class="text-syntax-cyan underline-offset-2 transition-colors hover:text-syntax-blue hover:underline"
          >
            source
          </a>
        </p>
      </footer>
    </main>
  </div>
</template>
