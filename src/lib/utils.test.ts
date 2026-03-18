import { describe, it, expect } from 'vitest';
import { cn } from './utils';

describe('cn utility', () => {
  it('should merge class names correctly', () => {
    expect(cn('btn', 'btn-primary')).toBe('btn btn-primary');
  });

  it('should handle conditional classes', () => {
    expect(cn('btn', true && 'active', false && 'disabled')).toBe('btn active');
  });

  it('should merge Tailwind classes correctly', () => {
    expect(cn('px-2 py-2', 'p-4')).toBe('p-4');
  });

  it('should handle undefined and null inputs', () => {
    expect(cn('px-2', undefined, null, 'py-2')).toBe('px-2 py-2');
  });
});
