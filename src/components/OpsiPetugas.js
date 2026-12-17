import { View, Text, Pressable, StyleSheet } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { useRouter } from 'expo-router';
import Card from './Card';
import { colors, font, radius } from '../theme';

const TEKS = {
  organik: {
    judul: 'Tidak sempat mengolah sendiri?',
    isi: 'Pisahkan di wadah organik, lalu serahkan ke petugas atau fasilitas bersama di lingkunganmu (TEBA, TPS3R, rumah maggot).',
    link: true,
  },
  anorganik: {
    judul: 'Tidak mau menyetor sendiri?',
    isi: 'Kumpulkan yang sudah bersih di wadah anorganik, lalu serahkan ke petugas atau Bank Sampah Unit di lingkunganmu.',
  },
  b3: {
    judul: 'Wajib diserahkan',
    isi: 'Simpan di wadah tertutup terpisah. Sampah B3 wajib diserahkan ke TPSSSS-B3 atau depo sampah spesifik, tidak boleh dibuang bersama sampah lain.',
  },
  residu: {
    judul: 'Diangkut petugas',
    isi: 'Taruh di wadah residu terpisah. Petugas kebersihan mengangkutnya ke TPA.',
  },
};

export default function OpsiPetugas({ kategori }) {
  const router = useRouter();
  const t = TEKS[kategori];
  if (!t) return null;
  return (
    <Card>
      <View style={styles.row}>
        <View style={styles.icon}>
          <Ionicons name="people-outline" size={20} color={colors.green} />
        </View>
        <View style={{ flex: 1, gap: 4 }}>
          <Text style={styles.title}>{t.judul}</Text>
          <Text style={styles.body}>{t.isi}</Text>
        </View>
      </View>
      {t.link && (
        <Pressable
          onPress={() => router.push('/olah/komunal')}
          style={({ pressed }) => [styles.btn, pressed && { opacity: 0.7 }]}
        >
          <Text style={styles.btnTxt}>Lihat cara menyerahkan</Text>
          <Ionicons name="chevron-forward" size={16} color={colors.green} />
        </Pressable>
      )}
    </Card>
  );
}

const styles = StyleSheet.create({
  row: { flexDirection: 'row', gap: 12, alignItems: 'flex-start' },
  icon: { width: 36, height: 36, borderRadius: 18, backgroundColor: colors.tabActive, alignItems: 'center', justifyContent: 'center' },
  title: { fontFamily: font.semibold, fontSize: 14, color: colors.ink },
  body: { fontFamily: font.regular, fontSize: 12, color: colors.muted, lineHeight: 18 },
  btn: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 4,
    borderWidth: 1.5,
    borderColor: colors.green,
    borderRadius: radius.md,
    paddingVertical: 10,
  },
  btnTxt: { fontFamily: font.semibold, fontSize: 13, color: colors.green },
});
