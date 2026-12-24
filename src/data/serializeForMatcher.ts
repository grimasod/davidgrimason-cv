import type { SerializedProfileSnapshot } from '../types/matcher';
import type { ProfileData } from '../types/profile';

/**
 * Deterministic, sanitized projection of ProfileData for the Phase 2
 * "Paste a JD -> % match" serverless endpoint.
 *
 * Includes web-only detail blocks so the matcher can cite concrete evidence,
 * while strictly omitting any personal contact info (email/phone/address).
 */
export function serializeProfileForMatcher(data: ProfileData): SerializedProfileSnapshot {
  const skillsByCategory: Record<string, readonly string[]> = {};
  for (const group of data.skillGroups) {
    skillsByCategory[group.label] = group.skills.map((skill) => skill.name);
  }

  return {
    schemaVersion: '1.0',
    name: data.identity.name,
    headline: data.identity.headline.cv,
    workAuthorization: data.identity.workAuthorization,
    relocationContext: data.identity.relocationNote.cv,
    targetRoles: [...data.matcherMeta.targetRoles],
    targetRegions: [...data.matcherMeta.targetRegions],
    missionFocus: data.matcherMeta.missionFocus,
    summary: data.summary.cv,
    skillsByCategory,
    experience: data.experience.map((role) => ({
      company: role.company,
      title: role.title,
      period: `${role.startDate} – ${role.endDate}`,
      location: role.location,
      ...(role.companyContext ? { companyContext: role.companyContext } : {}),
      highlights: role.highlights.map((h) => h.text),
      additionalDetails: (role.expandable ?? []).flatMap((block) =>
        block.items.map((item) => `${block.title}: ${item}`),
      ),
      techStack: [...role.techStack],
    })),
    earlierExperience: data.earlierExperience.entries.map(
      (entry) =>
        `${entry.period} — ${entry.role}, ${entry.organization} (${entry.location}): ${entry.oneLiner}`,
    ),
    openSource: data.openSource.map((project) => ({
      name: project.name,
      role: project.role,
      summary: project.summary,
      details: [...(project.expandableDetails ?? [])],
    })),
    education: data.education.map(
      (ed) => `${ed.credential} — ${ed.institution}, ${ed.location} (${ed.period})`,
    ),
    languages: data.languages.map((lang) => `${lang.name} (${lang.level})`),
    groundingRules: [...data.matcherMeta.groundingRules],
  };
}

/**
 * Compact plain-text representation suitable for grounding an LLM system prompt
 * inside delimited <CANDIDATE_PROFILE> tags while keeping token cost low.
 */
export function formatSnapshotAsPromptContext(snapshot: SerializedProfileSnapshot): string {
  const lines: string[] = [
    `# ${snapshot.name} — ${snapshot.headline}`,
    `Work Authorization: ${snapshot.workAuthorization}`,
    `Relocation: ${snapshot.relocationContext}`,
    `Target Roles: ${snapshot.targetRoles.join(', ')}`,
    `Mission Focus: ${snapshot.missionFocus}`,
    '',
    '## Summary',
    snapshot.summary,
    '',
    '## Skills',
    ...Object.entries(snapshot.skillsByCategory).map(
      ([category, items]) => `- ${category}: ${items.join(', ')}`,
    ),
    '',
    '## Experience',
  ];

  for (const role of snapshot.experience) {
    lines.push(`### ${role.title} @ ${role.company} (${role.period}, ${role.location})`);
    for (const bullet of role.highlights) {
      lines.push(`- ${bullet}`);
    }
    for (const detail of role.additionalDetails) {
      lines.push(`  * ${detail}`);
    }
    lines.push(`  Stack: ${role.techStack.join(', ')}`);
  }

  lines.push('', '## Earlier Experience', ...snapshot.earlierExperience.map((e) => `- ${e}`));
  lines.push(
    '',
    '## Open Source',
    ...snapshot.openSource.map((p) => `- ${p.name} (${p.role}): ${p.summary}`),
  );
  lines.push('', '## Education', ...snapshot.education.map((e) => `- ${e}`));
  lines.push('', '## Languages', snapshot.languages.join(' · '));
  lines.push('', '## Grounding Rules', ...snapshot.groundingRules.map((r) => `- ${r}`));

  return lines.join('\n');
}
