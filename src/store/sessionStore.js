import { useSyncExternalStore } from 'react';

let state = { photos: [], items: [], corrections: [], startedAt: null };
const listeners = new Set();
const emit = () => listeners.forEach((l) => l());

export const getSession = () => state;

export function addPhoto(photo, items) {
  state = {
    ...state,
    startedAt: state.startedAt ?? new Date().toISOString(),
    photos: [...state.photos, photo],
    items: [...state.items, ...items],
  };
  emit();
}

export function setDibilas(itemId, dibilas) {
  state = {
    ...state,
    items: state.items.map((it) => (it.id === itemId ? { ...it, dibilas } : it)),
  };
  emit();
}

export function statusKebersihan(item) {
  if (item.kategori !== 'anorganik') return null;
  if (item.dibilas === true) return 'siap';
  if (item.dibilas === false) return 'bilas';
  return item.kondisi === 'kotor' ? 'bilas' : 'siap';
}

export function getItem(id) {
  return state.items.find((it) => it.id === id);
}

export function addCorrection(itemId, jawaban) {
  state = {
    ...state,
    corrections: [
      ...state.corrections,
      { itemId, jawaban, createdAt: new Date().toISOString() },
    ],
  };
  emit();
}

export function resetSession() {
  state = { photos: [], items: [], corrections: [], startedAt: null };
  emit();
}

export function useSession() {
  return useSyncExternalStore(
    (cb) => {
      listeners.add(cb);
      return () => listeners.delete(cb);
    },
    getSession
  );
}
