import { useSyncExternalStore } from 'react';

// State sementara (hilang saat app ditutup).
// Nanti ganti penyimpanannya ke src/db (SQLite) tanpa mengubah layar.
let state = {
  done: false,
  name: 'Stella J. Chandra',
  tinggal: null,   // 'Kos/Asrama' | 'Rumah'
  halaman: null,   // 'Ada' | 'Tidak Ada'
  maggot: null,    // 'Bersedia' | 'Tidak'
  hasil: null,     // 'Pupuk' | 'Dijual' | 'Pembersih Rumah'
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