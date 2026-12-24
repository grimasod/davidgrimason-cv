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
const envEmail = (import.meta.env.VITE_CONTACT_EMAIL as string | undefined)?.trim() ?? '';
const printEmail = ref(envEmail);

function handlePrint() {
  const originalTitle = document.title;
  const suffix = mode.value === 'cv' ? 'CV' : 'Resume';
  const now = new Date();
  const ym = `${now.getFullYear()}-${String(now.getMonth() + 1).padStart(2, '0')}`;
  document.title = `David_Grimason_${suffix}_${ym}`;

  const restore = () => {
    document.title = originalTitle;
    window.removeEventListener('afterprint', restore);
  };
  window.addEventListener('afterprint', restore);
  window.print();
}
</script>

<template>
  <div class="min-h-screen bg-canvas text-ink">
    <a
      href="#cv-content"
      class="no-print sr-only focus:not-sr-only focus:fixed focus:top-2 focus:left-2 focus:z-50 focus:rounded bg-accent px-3 py-1.5 text-xs font-semibold text-accent-foreground"
    >
      Skip to CV content
    </a>

    <ControlBar
      :mode="mode"
      :theme="theme"
      :all-expanded="allExpanded"
      :print-email="printEmail"
      @update:mode="setMode"
      @update:print-email="printEmail = $event"
      @toggle-expand-all="allExpanded = !allExpanded"
      @cycle-theme="cycleTheme"
      @print="handlePrint"
    />

    <main id="cv-content" class="px-3 py-6 sm:px-6 sm:py-10">
      <div
        class="cv-sheet mx-auto max-w-4xl rounded-xl border border-border bg-surface px-6 py-7 shadow-sm sm:px-10 sm:py-10"
      >
        <ProfileHeader
          :name="profile.identity.name"
          :headline="view.headline"
          :location-label="profile.identity.locationLabel"
          :work-authorization="profile.identity.workAuthorization"
          :relocation-note="view.relocationNote"
          :links="view.links"
          :print-email="printEmail"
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
          :show-interests="view.showInterests"
          :interests="profile.interests.items"
        />
      </div>

      <footer class="no-print mx-auto mt-6 max-w-4xl text-center text-xs text-ink-muted">
        <p>
          Built with Vue 3, strict TypeScript, and Tailwind CSS · Use
          <button
            type="button"
            class="cursor-pointer font-medium text-accent underline-offset-2 hover:underline"
            @click="handlePrint"
          >
            Print / Save PDF
          </button>
          for an ATS-friendly A4 export.
        </p>
      </footer>
    </main>
  </div>
</template>
