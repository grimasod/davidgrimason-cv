/**
 * Phase 2 boundary contract for the future "Paste a JD -> % match" serverless endpoint.
 * Kept strictly typed and static-first in Phase 1 (no network calls or secrets here).
 */

export interface SerializedRoleSnapshot {
  company: string;
  title: string;
  period: string;
  location: string;
  companyContext?: string;
  highlights: readonly string[];
  additionalDetails: readonly string[];
  techStack: readonly string[];
}

export interface SerializedProfileSnapshot {
  schemaVersion: '1.0';
  name: string;
  headline: string;
  workAuthorization: string;
  relocationContext: string;
  targetRoles: readonly string[];
  targetRegions: readonly string[];
  missionFocus: string;
  summary: string;
  skillsByCategory: Readonly<Record<string, readonly string[]>>;
  experience: readonly SerializedRoleSnapshot[];
  earlierExperience: readonly string[];
  openSource: readonly {
    name: string;
    role: string;
    summary: string;
    details: readonly string[];
  }[];
  education: readonly string[];
  languages: readonly string[];
  groundingRules: readonly string[];
}

export interface JdMatchRequest {
  jobDescription: string;
  roleLens?: 'frontend' | 'fullstack' | 'tech-lead';
}

export interface JdMatchEvidence {
  requirement: string;
  evidence: string;
  sourceSection: 'experience' | 'skills' | 'openSource' | 'education' | 'workAuthorization';
}

export interface JdMatchResponse {
  matchPercent: number;
  summary: string;
  matchedRequirements: readonly JdMatchEvidence[];
  explicitGaps: readonly string[];
  caveats: readonly string[];
}
