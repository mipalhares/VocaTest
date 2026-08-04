import { describe, it, expect } from 'vitest';
import { vocaSkillsQuestions, calculateVocaSkillsProfile, vocaSkillsProfiles } from '../client/src/lib/vocaSkillsData';

describe('VocaSkills™ (Perfil Profissional 360) Test', () => {
  it('should have 53 questions', () => {
    expect(vocaSkillsQuestions.length).toBe(53);
  });

  it('should have questions with required fields', () => {
    vocaSkillsQuestions.forEach((q) => {
      expect(q).toHaveProperty('id');
      expect(q).toHaveProperty('text');
      expect(q).toHaveProperty('phrase1');
      expect(q).toHaveProperty('phrase2');
      expect(q).toHaveProperty('dimension');
      expect(['competencies', 'values', 'personality']).toContain(q.dimension);
    });
  });

  it('should have 8 profiles', () => {
    const profileKeys = Object.keys(vocaSkillsProfiles);
    expect(profileKeys.length).toBe(8);
  });

  it('should have profiles with required fields', () => {
    Object.values(vocaSkillsProfiles).forEach((profile) => {
      expect(profile).toHaveProperty('name');
      expect(profile).toHaveProperty('description');
      expect(profile).toHaveProperty('careers');
      expect(profile).toHaveProperty('recommendations');
      expect(Array.isArray(profile.careers)).toBe(true);
      expect(Array.isArray(profile.recommendations)).toBe(true);
    });
  });

  it('should calculate profile from answers', () => {
    // Create a sample answer set
    const answers: Record<string, number> = {};
    vocaSkillsQuestions.forEach((q, idx) => {
      answers[q.id] = idx % 2 === 0 ? 1 : 2;
    });

    const result = calculateVocaSkillsProfile(answers);

    expect(result).toHaveProperty('profile');
    expect(result).toHaveProperty('description');
    expect(result).toHaveProperty('competencies');
    expect(result).toHaveProperty('values');
    expect(result).toHaveProperty('personality');
    expect(result).toHaveProperty('topCompetencies');
    expect(result).toHaveProperty('topValues');
    expect(result).toHaveProperty('topPersonality');

    // Verify profile exists
    expect(Object.keys(vocaSkillsProfiles)).toContain(result.profile);
  });

  it('should have top 3 items in each category', () => {
    const answers: Record<string, number> = {};
    vocaSkillsQuestions.forEach((q, idx) => {
      answers[q.id] = idx % 2 === 0 ? 1 : 2;
    });

    const result = calculateVocaSkillsProfile(answers);

    expect(result.topCompetencies.length).toBe(3);
    expect(result.topValues.length).toBe(3);
    expect(result.topPersonality.length).toBe(3);
  });

  it('should have all scores between 0 and 100', () => {
    const answers: Record<string, number> = {};
    vocaSkillsQuestions.forEach((q, idx) => {
      answers[q.id] = idx % 2 === 0 ? 1 : 2;
    });

    const result = calculateVocaSkillsProfile(answers);

    Object.values(result.competencies).forEach((score) => {
      expect(score).toBeGreaterThanOrEqual(0);
      expect(score).toBeLessThanOrEqual(100);
    });

    Object.values(result.values).forEach((score) => {
      expect(score).toBeGreaterThanOrEqual(0);
      expect(score).toBeLessThanOrEqual(100);
    });

    Object.values(result.personality).forEach((score) => {
      expect(score).toBeGreaterThanOrEqual(0);
      expect(score).toBeLessThanOrEqual(100);
    });
  });
});
