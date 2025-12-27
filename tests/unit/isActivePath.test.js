import { describe, it, expect } from 'vitest';
import { isActivePath } from '../../js/utils/isActivePath';
describe('isActivePath', () => {
  it('returns true when the path matches exactly', () => {
    const result = isActivePath('/about', '/about');
    expect(result).toBe(true);
  });

  it('returns false when the paths do not match', () => {
    const result = isActivePath('/about', '/contact');
    expect(result).toBe(false);
  });
  it('returns true for root path when path is "/"', () => {
  expect(isActivePath('/', '/')).toBe(true);
});

it('returns true for root path when path is "/index.html"', () => {
  expect(isActivePath('/index.html', '/')).toBe(true);
});

it('returns true when current path includes the target path', () => {
  expect(isActivePath('/venue/123', '/venue')).toBe(true);
});
});
