export type ViewMode = 'resume' | 'cv';

/**
 * Controls where an item renders:
 * - 'core':        shown by default in both Resume and CV (and printed)
 * - 'cv-only':     shown by default in CV (and printed in CV); omitted in Resume
 * - 'resume-only': concise wording used only in Resume
 * - 'web-detail':  shown only behind expandable "Show more" on web; omitted from print
 */
export type Visibility = 'core' | 'cv-only' | 'resume-only' | 'web-detail';

export type FocusTag =
  | 'frontend'
  | 'fullstack'
  | 'leadership'
  | 'payments'
  | 'devops'
  | 'ai'
  | 'mission';

export interface OwnedLink {
  id: string;
  label: string;
  url: string;
  /** Compact URL text shown cleanly in print and headers */
  displayText: string;
  visibility: Extract<Visibility, 'core' | 'cv-only'>;
}

export interface BulletItem {
  id: string;
  text: string;
  visibility: Visibility;
  tags?: readonly FocusTag[];
}

export interface ExpandableBlock {
  title: string;
  items: readonly string[];
  links?: readonly OwnedLink[];
  techStack?: readonly string[];
}

export interface RoleEntry {
  id: string;
  company: string;
  companyContext?: string;
  /** Active employer URL only; dead pre-Mercari client URLs are intentionally omitted */
  companyUrl?: string;
  title: string;
  location: string;
  startDate: string;
  endDate: string;
  visibility: Extract<Visibility, 'core' | 'cv-only'>;
  summary?: Partial<Record<ViewMode, string>>;
  highlights: readonly BulletItem[];
  /** Web-only expandable details; never rendered in print to guarantee 2-page PDF fit */
  expandable?: readonly ExpandableBlock[];
  techStack: readonly string[];
}

export interface EarlierRoleSummary {
  id: string;
  period: string;
  role: string;
  organization: string;
  location: string;
  oneLiner: string;
  visibility: Extract<Visibility, 'cv-only' | 'web-detail'>;
  expandableDetails?: readonly string[];
}

export interface SkillItem {
  name: string;
  visibility: Extract<Visibility, 'core' | 'cv-only'>;
  tags?: readonly FocusTag[];
}

export interface SkillGroup {
  id: string;
  label: string;
  skills: readonly SkillItem[];
}

export interface OpenSourceEntry {
  id: string;
  name: string;
  role: string;
  period?: string;
  summary: string;
  links: readonly OwnedLink[];
  visibility: Extract<Visibility, 'core' | 'cv-only'>;
  expandableDetails?: readonly string[];
}

export interface EducationEntry {
  id: string;
  institution: string;
  credential: string;
  location: string;
  period: string;
  visibility: Extract<Visibility, 'core' | 'cv-only'>;
}

export interface LanguageEntry {
  name: string;
  level: string;
}

export interface ProfileData {
  identity: {
    name: string;
    headline: Record<ViewMode, string>;
    locationLabel: string;
    workAuthorization: string;
    relocationNote: Record<ViewMode, string>;
    links: readonly OwnedLink[];
  };
  summary: Record<ViewMode, string>;
  skillGroups: readonly SkillGroup[];
  experience: readonly RoleEntry[];
  earlierExperience: {
    cvHeading: string;
    resumeSummaryLine: string;
    entries: readonly EarlierRoleSummary[];
  };
  openSource: readonly OpenSourceEntry[];
  education: readonly EducationEntry[];
  languages: readonly LanguageEntry[];
  interests: {
    visibility: Extract<Visibility, 'cv-only' | 'web-detail'>;
    items: readonly string[];
  };
  matcherMeta: {
    targetRoles: readonly string[];
    targetRegions: readonly string[];
    missionFocus: string;
    yearsOfExperience: string;
    groundingRules: readonly string[];
  };
}
