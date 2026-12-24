
import { useSyncExternalStore } from 'react';

let state = {
  done: false,
  name: 'Stella J. Chandra',
  tinggal: null,
  maggot: null,
  hasil: null,
};

const listeners = new Set();

export const getProfile = () => state;

export function saveProfile(patch) {
  state = { ...state, ...patch, done: true };
  listeners.forEach((l) => l());
}

export function useProfile() {
  return useSyncExternalStore(
    (cb) => {
      listeners.add(cb);
      return () => listeners.delete(cb);
    },
    getProfile
  );
}
