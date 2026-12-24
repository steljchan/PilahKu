
import { useSyncExternalStore } from 'react';

let state = {
  photos: [],
  items: [],
  corrections: [],
  startedAt: null,
  completed: false,
};

const listeners = new Set();

const emit = () => {
  listeners.forEach((listener) => listener());
};

export const getSession = () => state;

// Menambahkan foto dan hasil deteksi ke sesi yang sama
export function addPhoto(photo, items) {
  state = {
    ...state,
    startedAt: state.startedAt ?? new Date().toISOString(),
    photos: [...state.photos, photo],
    items: [...state.items, ...items],
  };

  emit();
}

// Menandai sesi selesai
export function completeSession() {
  state = {
    ...state,
    completed: true,
  };

  emit();
}

// Memulai sesi scan baru
export function startNewSession() {
  state = {
    photos: [],
    items: [],
    corrections: [],
    startedAt: null,
    completed: false,
  };

  emit();
}

// Mengubah status kebersihan sampah
export function setDibilas(itemId, dibilas) {
  state = {
    ...state,
    items: state.items.map((it) =>
      it.id === itemId ? { ...it, dibilas } : it
    ),
  };

  emit();
}

// Status kebersihan
export function statusKebersihan(item) {
  if (item.kategori !== 'anorganik') return null;
  if (item.dibilas === true) return 'siap';
  if (item.dibilas === false) return 'bilas';

  return item.kondisi === 'kotor' ? 'bilas' : 'siap';
}

// Mengambil detail item
export function getItem(id) {
  return state.items.find((it) => it.id === id);
}

// Menyimpan koreksi pengguna
export function addCorrection(itemId, jawaban) {
  state = {
    ...state,
    corrections: [
      ...state.corrections,
      {
        itemId,
        jawaban,
        createdAt: new Date().toISOString(),
      },
    ],
  };

  emit();
}

// Menghapus seluruh sesi
export function resetSession() {
  startNewSession();
}

// Hook untuk membaca sesi
export function useSession() {
  return useSyncExternalStore(
    (cb) => {
      listeners.add(cb);
      return () => listeners.delete(cb);
    },
    getSession
  );
}
