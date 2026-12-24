import { mount } from '@vue/test-utils';
import { describe, expect, it } from 'vitest';
import App from '../App.vue';
import { filterProfileForView } from '../composables/useProfileView';
import { profile } from '../data/profile';

describe('filterProfileForView', () => {
  it('shows fuller history and cv-only bullets in CV mode', () => {
    const cv = filterProfileForView(profile, 'cv');
    const mercari = cv.experience.find((r) => r.id === 'mercari');

    expect(cv.showEarlierEntries).toBe(true);
    expect(cv.showInterests).toBe(true);
    expect(cv.education).toHaveLength(2);
    expect(mercari?.highlights.some((h) => h.id === 'mercari-earlier')).toBe(true);
    expect(mercari?.hiddenInModeHighlights).toHaveLength(0);
  });

  it('produces a concise Resume view and moves cv-only bullets into expandable details', () => {
    const resume = filterProfileForView(profile, 'resume');
    const mercari = resume.experience.find((r) => r.id === 'mercari');

    expect(resume.showEarlierEntries).toBe(false);
    expect(resume.showInterests).toBe(false);
    expect(resume.education).toHaveLength(1);
    expect(mercari?.highlights.some((h) => h.id === 'mercari-earlier')).toBe(false);
    expect(mercari?.hiddenInModeHighlights.some((h) => h.id === 'mercari-earlier')).toBe(true);
  });

  it('enforces privacy, Irish/EU CV rules, and confirmed factual choices', () => {
    const serialized = JSON.stringify(profile);

    // Privacy: no committed email, phone numbers, DOB, or primary/secondary schools
    expect(serialized).not.toMatch(/@[a-z0-9.-]+\.[a-z]{2,}/i);
    expect(serialized).not.toMatch(/\+?(81|353)[\s-]?\d{2,4}/);
    expect(serialized).not.toMatch(/High School|Rathfarnham|Leaving Cert/i);

    // Owned/active links only: no GitLab or dead pre-Mercari client URLs
    expect(serialized).not.toMatch(/gitlab\.com/i);
    expect(serialized).not.toMatch(/seatronic\.no|coram\.no|grontmaskin\.no|fbcusa\.com|realjourneys\.co\.nz/i);

    // Confirmed skill choices
    const allSkillNames = profile.skillGroups.flatMap((g) => g.skills.map((s) => s.name)).join(' ');
    expect(allSkillNames).toContain('MongoDB');
    expect(allSkillNames).toContain('GraphQL');
    expect(allSkillNames).toContain('WebSockets');
    expect(allSkillNames).toContain('Turbopack');
    expect(allSkillNames).toContain('GitHub Actions');
    expect(allSkillNames).not.toMatch(/\bDocker\b/i);
    expect(allSkillNames).not.toMatch(/\bGCP\b/i);

    // Confirmed role dates, locations, and titles
    const mercari = profile.experience.find((r) => r.id === 'mercari');
    const codesmile = profile.experience.find((r) => r.id === 'codesmile');
    const wonect = profile.experience.find((r) => r.id === 'wonect');

    expect(mercari?.startDate).toBe('Aug 2023');
    expect(mercari?.location).toBe('Japan (Remote)');
    expect(codesmile?.title).toBe('Senior Frontend Engineer');
    expect(wonect?.title).toBe('Senior Full-Stack Engineer');
  });
});

describe('App UI integration', () => {
  it('switches between CV and Resume views and toggles expandable role details', async () => {
    const wrapper = mount(App);

    expect(wrapper.text()).toContain('David Grimason');
    expect(wrapper.text()).toContain('Irish Citizen · Full Ireland & EU Work Authorization');
    expect(wrapper.text()).toContain('Earlier Career (1994 – 2017)');

    const resumeBtn = wrapper.findAll('button').find((b) => b.text().includes('Resume'));
    expect(resumeBtn).toBeDefined();
    await resumeBtn?.trigger('click');

    expect(wrapper.text()).not.toContain('ARC Academy');

    const expandBtn = wrapper.findAll('button').find((b) => b.text().includes('Show more details'));
    expect(expandBtn).toBeDefined();
    await expandBtn?.trigger('click');

    expect(wrapper.text()).toContain('2H 2026 — Checkout BFF Delivery & Cross-Org Alignment');
  });
});
