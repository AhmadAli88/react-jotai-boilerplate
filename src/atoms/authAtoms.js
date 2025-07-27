import { atom } from 'jotai';
import { atomWithStorage } from 'jotai/utils';

// Auth atoms with persistence
export const userAtom = atomWithStorage('user', null);
export const tokenAtom = atomWithStorage('token', null);
export const isAuthenticatedAtom = atomWithStorage('isAuthenticated', false);

// Derived atom for complete auth state
export const authStateAtom = atom(
  (get) => ({
    user: get(userAtom),
    token: get(tokenAtom),
    isAuthenticated: get(isAuthenticatedAtom)
  })
);

// Action atoms
export const updateUserAtom = atom(
  null,
  (get, set, payload) => {
    set(userAtom, payload);
    set(tokenAtom, payload.data.access_token);
    set(isAuthenticatedAtom, true);
  }
);

export const clearUserAtom = atom(
  null,
  (get, set) => {
    set(userAtom, null);
    set(tokenAtom, null);
    set(isAuthenticatedAtom, false);
    // Also clear localStorage
    localStorage.removeItem("dummy_user");
  }
);