import { View, Text, ScrollView, Pressable, StyleSheet } from 'react-native';
import { useRouter } from 'expo-router';
import { SafeAreaView } from 'react-native-safe-area-context';
import ScreenHeader from '../components/ScreenHeader';
import Card from '../components/Card';
import TimbangTip from '../components/TimbangTip';
import { useSession, resetSession, statusKebersihan } from '../store/sessionStore';
import { colors, font, radius, category } from '../theme';

const ORDER = ['organik', 'anorganik', 'b3', 'residu'];
const SUBTITLE = {
  organik: 'Olah sendiri sesuai rekomendasi',
  anorganik: 'Setor ke Bank Sampah Unit',
  b3: 'Ke TPSSSS-B3',
  residu: 'Satu-satunya yang ke TPA',
};

const rupiah = (n) => 'Rp' + Math.round(n).toString().replace(/\B(?=(\d{3})+(?!\d))/g, '.');
const angka = (n) => n.toString().replace('.', ',');

// Perhitungan tampilan bisa dipindah ke src/lib klo suda ada yang real.
// nilai = jumlah × berat rata-rata (kg) × harga per kg, hanya untuk anorganik bersih.
function hitungNilaiJual(items) {
  const anorganik = items.filter((it) => it.kategori === 'anorganik' && it.detail?.bisaDijual);
  const dihitung = anorganik
    .filter((it) => statusKebersihan(it) === 'siap')
    .map((it) => {
      const kg = it.jumlah * it.detail.beratRataKg;
      return { ...it, kg, nilai: kg * it.detail.hargaPerKg };
    });
  const kotor = anorganik.filter((it) => statusKebersihan(it) === 'bilas');
  const total = dihitung.reduce((s, it) => s + it.nilai, 0);
  return { dihitung, kotor, total };
}

export default function SummaryScreen() {
  const router = useRouter();
  const { items, startedAt } = useSession();

  const jumlah = Object.fromEntries(
    ORDER.map((k) => [k, items.filter((it) => it.kategori === k).reduce((s, it) => s + it.jumlah, 0)])
  );
  const total = ORDER.reduce((s, k) => s + jumlah[k], 0);
  const anorganikBersih = items
    .filter((it) => it.kategori === 'anorganik' && statusKebersihan(it) === 'siap')
    .reduce((s, it) => s + it.jumlah, 0);
  const anorganikKotor = jumlah.anorganik - anorganikBersih;
  const jual = hitungNilaiJual(items);
  const tanggal = startedAt
    ? new Date(startedAt).toLocaleString('id-ID', { dateStyle: 'full', timeStyle: 'short' })
    : '';

  const selesai = () => {
    resetSession();
    if (router.canDismiss()) router.dismissAll();
    router.replace('/(tabs)');
  };

  return (
    <SafeAreaView style={styles.root} edges={['top']}>
      <View style={styles.pad}>
        <ScreenHeader title="Rangkuman" />
      </View>
      <ScrollView contentContainerStyle={styles.scroll} showsVerticalScrollIndicator={false}>
        <View>
          <Text style={styles.big}>{total} benda dipilah</Text>
          <Text style={styles.date}>{tanggal}</Text>
        </View>

        {total > 0 && (
          <View style={styles.bar}>
            {ORDER.filter((k) => jumlah[k] > 0).map((k) => (
              <View key={k} style={{ flex: jumlah[k], backgroundColor: category[k].color }} />
            ))}
          </View>
        )}

        <Card style={{ paddingVertical: 4, gap: 0 }}>
          {ORDER.map((k, i) => (
            <View key={k} style={[styles.catRow, i > 0 && styles.divider]}>
              <View style={[styles.dot, { backgroundColor: category[k].color }]} />
              <View style={{ flex: 1 }}>
                <Text style={styles.catName}>{category[k].label}</Text>
                <Text style={styles.catSub}>
                  {k === 'anorganik' && jumlah.anorganik > 0
                    ? `${anorganikBersih} bersih · ${anorganikKotor} perlu dibilas`
                    : SUBTITLE[k]}
                </Text>
              </View>
              <Text style={styles.catNum}>{jumlah[k]}</Text>
            </View>
          ))}
        </Card>

        <Card title="Anorganik yang bisa dijual">
          <Text style={styles.total}>{rupiah(jual.total)}</Text>
          <Text style={styles.formula}>Nilai = jumlah × berat rata-rata × harga/kg</Text>

          {jual.dihitung.map((it) => (
            <View key={it.id} style={styles.calc}>
              <View style={styles.calcHead}>
                <Text style={styles.calcName}>{it.nama}</Text>
                <Text style={styles.calcVal}>{rupiah(it.nilai)}</Text>
              </View>
              <Text style={styles.calcLine}>
                {it.jumlah} × {angka(it.detail.beratRataKg)} kg × {rupiah(it.detail.hargaPerKg)}/kg = {angka(+it.kg.toFixed(3))} kg
              </Text>
            </View>
          ))}

          {jual.kotor.length > 0 && (
            <View style={styles.kotorBox}>
              <Text style={styles.kotorTitle}>Belum dihitung karena perlu dibilas</Text>
              {jual.kotor.map((it) => (
                <Text key={it.id} style={styles.kotorItem}>
                  {it.nama} ({it.jumlah}x) — bilas dulu, lalu nilainya ikut dihitung
                </Text>
              ))}
            </View>
          )}

          {jual.dihitung.length === 0 && jual.kotor.length === 0 && (
            <Text style={styles.catSub}>Tidak ada anorganik yang bisa dijual di sesi ini.</Text>
          )}
          <TimbangTip />
          <Text style={styles.source}>Harga mengikuti daftar harga Bank Sampah Unit tujuan.</Text>
        </Card>

        <Pressable style={({ pressed }) => [styles.primary, pressed && { opacity: 0.8 }]} onPress={selesai}>
          <Text style={styles.primaryTxt}>Selesai & mulai sesi baru</Text>
        </Pressable>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  root: { flex: 1, backgroundColor: colors.bg },
  pad: { paddingHorizontal: 16 },
  scroll: { paddingHorizontal: 16, paddingBottom: 40, gap: 16 },
  big: { fontFamily: font.bold, fontSize: 32, color: colors.ink, lineHeight: 40 },
  date: { fontFamily: font.regular, fontSize: 13, color: colors.muted },
  bar: { flexDirection: 'row', height: 14, borderRadius: 7, overflow: 'hidden', gap: 2 },
  catRow: { flexDirection: 'row', alignItems: 'center', gap: 12, paddingVertical: 12 },
  divider: { borderTopWidth: 1, borderTopColor: colors.line },
  dot: { width: 14, height: 14, borderRadius: 7 },
  catName: { fontFamily: font.semibold, fontSize: 15, color: colors.ink },
  catSub: { fontFamily: font.regular, fontSize: 12, color: colors.muted },
  catNum: { fontFamily: font.bold, fontSize: 20, color: colors.ink },
  total: { fontFamily: font.bold, fontSize: 26, color: category.anorganik.color },
  formula: { fontFamily: font.medium, fontSize: 12, color: colors.muted },
  calc: { borderTopWidth: 1, borderTopColor: colors.line, paddingTop: 10, gap: 2 },
  calcHead: { flexDirection: 'row', justifyContent: 'space-between' },
  calcName: { fontFamily: font.semibold, fontSize: 14, color: colors.ink },
  calcVal: { fontFamily: font.semibold, fontSize: 14, color: colors.ink },
  calcLine: { fontFamily: font.regular, fontSize: 12, color: colors.muted },
  kotorBox: { backgroundColor: '#FBEFE2', borderRadius: radius.sm, padding: 10, gap: 4 },
  kotorTitle: { fontFamily: font.semibold, fontSize: 12, color: '#7A4510' },
  kotorItem: { fontFamily: font.regular, fontSize: 12, color: '#7A4510' },
  source: { fontFamily: font.regular, fontSize: 11, color: colors.muted },
  primary: { backgroundColor: colors.shutter, borderRadius: radius.md, paddingVertical: 14, alignItems: 'center' },
  primaryTxt: { fontFamily: font.semibold, fontSize: 15, color: colors.white },
});
