import { describe, it, expect, beforeAll, beforeEach } from 'vitest';
import { getUserName } from '../../js/utils/userInterface';
import { describe, it, expect, beforeAll, vi } from 'vitest';


beforeEach(() => {
  const storage = {};
  global.localStorage = {
    getItem: vi.fn((key) => storage[key] || null),
    setItem: vi.fn((key, value) => {
      storage[key] = value;
    }),
    removeItem: vi.fn((key) => {
      delete storage[key];
    }),
  };
});

describe('getUserName', () => {
  it('returns the name from the user object in storage', () => {
    const user = { name: 'Aous Alhajjaj' };
    localStorage.setItem('user', JSON.stringify(user));
    const result = getUserName();
    expect(result).toBe('Aous Alhajjaj');
  });

  it('returns null when no user exists in storage', () => {
    localStorage.removeItem('user');
    const result = getUserName();
    expect(result).toBeNull();
  });
});
