import { computed, type Ref } from 'vue';
import type {
  BulletItem,
  EducationEntry,
  OpenSourceEntry,
  OwnedLink,
  ProfileData,
  RoleEntry,
  SkillGroup,
  ViewMode,
  Visibility,
} from '../types/profile';

export function isVisibleInView(visibility: Visibility, mode: ViewMode): boolean {
  if (visibility === 'core') return true;
  if (visibility === 'cv-only') return mode === 'cv';
  if (visibility === 'resume-only') return mode === 'resume';
  return false;
}

export interface FilteredRole extends Omit<RoleEntry, 'highlights' | 'summary'> {
  summaryText: string | undefined;
  highlights: readonly BulletItem[];
  /** CV-only bullets surfaced inside "Show more" when viewing Resume on web */
  hiddenInModeHighlights: readonly BulletItem[];
}

export interface FilteredProfileView {
  mode: ViewMode;
  headline: string;
  relocationNote: string;
  links: readonly OwnedLink[];
  summary: string;
  skillGroups: readonly SkillGroup[];
  experience: readonly FilteredRole[];
  openSource: readonly OpenSourceEntry[];
  education: readonly EducationEntry[];
  showEarlierEntries: boolean;
  showInterests: boolean;
}

export function filterProfileForView(data: ProfileData, mode: ViewMode): FilteredProfileView {
  const links = data.identity.links.filter((link) => isVisibleInView(link.visibility, mode));

  const skillGroups = data.skillGroups
    .map((group) => ({
      ...group,
      skills: group.skills.filter((skill) => isVisibleInView(skill.visibility, mode)),
    }))
    .filter((group) => group.skills.length > 0);

  const experience: FilteredRole[] = data.experience
    .filter((role) => isVisibleInView(role.visibility, mode))
    .map((role) => {
      const visibleHighlights = role.highlights.filter((item) =>
        isVisibleInView(item.visibility, mode),
      );
      const hiddenInModeHighlights =
        mode === 'resume'
          ? role.highlights.filter((item) => item.visibility === 'cv-only')
          : [];
      const { highlights: _h, summary, ...rest } = role;
      void _h;
      return {
        ...rest,
        summaryText: summary?.[mode],
        highlights: visibleHighlights,
        hiddenInModeHighlights,
      };
    });

  const openSource = data.openSource.filter((entry) => isVisibleInView(entry.visibility, mode));
  const education = data.education.filter((entry) => isVisibleInView(entry.visibility, mode));

  return {
    mode,
    headline: data.identity.headline[mode],
    relocationNote: data.identity.relocationNote[mode],
    links,
    summary: data.summary[mode],
    skillGroups,
    experience,
    openSource,
    education,
    showEarlierEntries: mode === 'cv',
    showInterests: isVisibleInView(data.interests.visibility, mode),
  };
}

export function useProfileView(data: ProfileData, mode: Ref<ViewMode>) {
  return computed(() => filterProfileForView(data, mode.value));
}
