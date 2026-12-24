import { describe, expect, it } from 'vitest';
import { profile } from '../data/profile';
import {
  formatSnapshotAsPromptContext,
  serializeProfileForMatcher,
} from '../data/serializeForMatcher';

describe('Phase 2 matcher serialization boundary', () => {
  it('builds a deterministic, PII-free snapshot including expandable evidence', () => {
    const snapshot = serializeProfileForMatcher(profile);

    expect(snapshot.schemaVersion).toBe('1.0');
    expect(snapshot.name).toBe('David Grimason');
    expect(snapshot.experience.length).toBeGreaterThanOrEqual(4);
    expect(snapshot.groundingRules.length).toBeGreaterThan(0);

    const mercari = snapshot.experience.find((e) => e.company === 'Mercari / Merpay');
    expect(mercari?.additionalDetails.length).toBeGreaterThan(0);

    const raw = JSON.stringify(snapshot);
    expect(raw).not.toMatch(/@[a-z0-9.-]+\.[a-z]{2,}/i);
  });

  it('formats a concise plain-text prompt context with grounding rules', () => {
    const context = formatSnapshotAsPromptContext(serializeProfileForMatcher(profile));

    expect(context).toContain('# David Grimason');
    expect(context).toContain('## Grounding Rules');
    expect(context).toContain('Docker and GCP are intentionally omitted');
  });
});
