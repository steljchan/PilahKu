//semua cuma contoh
import { MOCK_ITEMS } from '../data/mockResults';
import { getProfile } from '../store/profileStore';

export const MOCK_MODE = true;

let counter = 0;

// Contoh sederhana syarat profil (nanti diganti filter SAW asli di src/lib).
function sesuaiProfil(rek) {
  const p = getProfile();
  if (rek.syarat === 'maggot' && p.maggot === 'Tidak') return false;
  if (rek.syarat === 'halaman' && p.halaman === 'Tidak Ada') return false;
  return true;
}

export async function detectPhoto(photo) {
  const n = 3 + Math.floor(Math.random() * 4);
  const picked = [...MOCK_ITEMS].sort(() => Math.random() - 0.5).slice(0, n);
  return picked.map((it) => ({
    ...it,
    detail: it.detail?.rekomendasi
      ? { ...it.detail, rekomendasi: it.detail.rekomendasi.filter(sesuaiProfil) }
      : it.detail,
    id: `item-${++counter}`,
    photoId: photo.id,
    photoUri: photo.uri,
  }));
}
