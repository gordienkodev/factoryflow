import { describe, it, expect } from 'vitest';
import { calculatePosition, calculateWidth } from './geometry';

describe('geometry.ts', () => {
  describe('calculatePosition', () => {
    it('returns 120 when startMinutes is 540', () => {
      const result = calculatePosition(540);
      expect(result).toBe(120);
    });
    it('returns 0 when startMinutes is 480', () => {
      const result = calculatePosition(480);
      expect(result).toBe(0);
    });
    it('returns 120 when startMinutes is 600 and pixelsPerMinute is 1', () => {
      const result = calculatePosition(600, 480, 1);
      expect(result).toBe(120);
    });
    it('returns 1440 for the end of the working day', () => {
      expect(calculatePosition(1200, 480, 2)).toBe(1440);
    });
  });
  describe('calculateWidth', () => {
    it('returns 120 when durationMinutes is 60', () => {
      const result = calculateWidth(60);
      expect(result).toBe(120);
    });
    it('returns 0 when durationMinutes is 0', () => {
      const result = calculateWidth(0);
      expect(result).toBe(0);
    });
    it('returns 180 when durationMinutes is 45', () => {
      const result = calculateWidth(45, 4);
      expect(result).toBe(180);
    });
    it('supports fractional scale', () => {
      expect(calculateWidth(90, 1.5)).toBe(135);
    });
  });
});
