import { describe, it, expect } from 'vitest';
import { timeToMinutes, durationMinutes } from './time';

describe('time.ts', () => {
  describe('timeToMinutes', () => {
    it('переводит 10:30 в 630 минут', () => {
      expect(timeToMinutes('10:30')).toBe(630);
    });

    it('переводит полночь в 0', () => {
      expect(timeToMinutes('00:00')).toBe(0);
    });

    it('переводит 08:00 в 480', () => {
      expect(timeToMinutes('08:00')).toBe(480);
    });
  });
  describe('durationMinutes', () => {
    it('return 150 when start is 10:00 and end is 12:30', () => {
      expect(durationMinutes('10:00', '12:30')).toBe(150);
    });
    it('returns 0 for identical times', () => {
      expect(durationMinutes('10:00', '10:00')).toBe(0);
    });
  });
});
