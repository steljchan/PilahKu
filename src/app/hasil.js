import { View, Text, ScrollView, Pressable, StyleSheet } from 'react-native';
import { useRouter } from 'expo-router';
import { SafeAreaView } from 'react-native-safe-area-context';
import ScreenHeader from '../components/ScreenHeader';
import Card from '../components/Card';
import CategoryBadge from '../components/CategoryBadge';
import ItemRow from '../components/ItemRow';
import { useSession, statusKebersihan } from '../store/sessionStore';
import { colors, font, radius } from '../theme';

const ORDER = ['organik', 'anorganik', 'b3', 'residu'];

export default function HasilScreen() {
  const router = useRouter();
  const { photos, items } = useSession();

  const perKategori = ORDER.map((k) => ({
    k,
    n: items.filter((it) => it.kategori === k).reduce((s, it) => s + it.jumlah, 0),
  })).filter((x) => x.n > 0);
  const totalBenda = items.reduce((s, it) => s + it.jumlah, 0);
  const kotor = items.filter((it) => statusKebersihan(it) === 'bilas').length;
  const avgConf = items.length ? items.reduce((s, it) => s + it.confidence, 0) / items.length : 0;

  return (
    <SafeAreaView style={styles.root} edges={['top']}>
      <View style={styles.pad}>
        <ScreenHeader title="Hasil Deteksi" />
      </View>

      {items.length === 0 ? (
        <View style={styles.empty}>
          <Text style={styles.emptyTxt}>Belum ada sampah yang discan.</Text>
          <Pressable style={styles.primary} onPress={() => router.replace('/(tabs)')}>
            <Text style={styles.primaryTxt}>Mulai scan</Text>
          </Pressable>
        </View>
      ) : (
        <ScrollView contentContainerStyle={styles.scroll} showsVerticalScrollIndicator={false}>
          {/* Ringkasan singkat sesi */}
          <Card
            title="Sesi ini"
            right={kotor > 0 ? <View style={styles.kotorPill}><Text style={styles.kotorTxt}>{kotor} perlu dibilas</Text></View> : null}
          >
            <View style={styles.chips}>
              {perKategori.map(({ k, n }) => (
                <CategoryBadge key={k} kategori={k} count={n} />
              ))}
            </View>
            <Text style={styles.desc}>
              {photos.length} foto discan, terdeteksi {totalBenda} benda dari {items.length} jenis.
              {kotor > 0 ? ` ${kotor} jenis anorganik perlu dibilas.` : ''}
            </Text>
            <View style={styles.confRow}>
              <Text style={styles.confLabel}>Tingkat keyakinan rata-rata</Text>
              <Text style={styles.confLabel}>{Math.round(avgConf * 100)}%</Text>
            </View>
            <View style={styles.track}>
              <View style={[styles.fill, { width: `${Math.round(avgConf * 100)}%` }]} />
            </View>
          </Card>

          {/* Rincian per item */}
          <Card title="Rincian item" right={<Text style={styles.meta}>{totalBenda} item · {items.length} jenis</Text>}>
            <View>
              {items.map((it, i) => (
                <View key={it.id} style={i > 0 && styles.divider}>
                  <ItemRow item={it} onPress={() => router.push(`/item/${it.id}`)} />
                </View>
              ))}
            </View>
          </Card>

          {/* Paling bawah: ke rangkuman */}
          <Pressable style={({ pressed }) => [styles.primary, pressed && { opacity: 0.8 }]} onPress={() => router.push('/summary')}>
            <Text style={styles.primaryTxt}>Lihat Rangkuman</Text>
          </Pressable>
        </ScrollView>
      )}
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  root: { flex: 1, backgroundColor: colors.bg },
  pad: { paddingHorizontal: 16 },
  scroll: { paddingHorizontal: 16, paddingBottom: 32, gap: 16 },
  chips: { flexDirection: 'row', flexWrap: 'wrap', gap: 8 },
  desc: { fontFamily: font.regular, fontSize: 12, color: colors.muted, lineHeight: 18 },
  confRow: { flexDirection: 'row', justifyContent: 'space-between' },
  confLabel: { fontFamily: font.semibold, fontSize: 12, color: colors.brand },
  track: { height: 8, borderRadius: 4, backgroundColor: '#D9DED8' },
  fill: { height: 8, borderRadius: 4, backgroundColor: colors.brand },
  kotorPill: {
    backgroundColor: colors.warn,
    height: 28,
    paddingHorizontal: 12,
    borderRadius: radius.pill,
    alignItems: 'center',
    justifyContent: 'center',
  },
  kotorTxt: {
    fontFamily: font.semibold,
    fontSize: 12,
    lineHeight: 16,
    color: colors.white,
    includeFontPadding: false,
    textAlignVertical: 'center',
  },
  meta: { fontFamily: font.regular, fontSize: 11, color: colors.muted },
  divider: { borderTopWidth: 1, borderTopColor: colors.line },
  primary: {
    backgroundColor: colors.shutter,
    borderRadius: radius.md,
    paddingVertical: 14,
    paddingHorizontal: 24,
    alignItems: 'center',
  },
  primaryTxt: { fontFamily: font.semibold, fontSize: 15, color: colors.white },
  empty: { flex: 1, alignItems: 'center', justifyContent: 'center', gap: 16, padding: 24 },
  emptyTxt: { fontFamily: font.regular, fontSize: 14, color: colors.muted },
});
