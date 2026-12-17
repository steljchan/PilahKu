// Panduan cara mengolah: Takakura, Maggot BSF, Eco enzyme, Biopori, atau serahkan ke petugas.
import { View, Text, ScrollView, Pressable, Linking, StyleSheet } from 'react-native';
import { useLocalSearchParams } from 'expo-router';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Ionicons } from '@expo/vector-icons';
import ScreenHeader from '../../components/ScreenHeader';
import Card from '../../components/Card';
import { PANDUAN } from '../../data/panduanOlah';
import { colors, font, radius } from '../../theme';

export default function PanduanScreen() {
  const { metode } = useLocalSearchParams();
  const p = PANDUAN[metode];

  if (!p) {
    return (
      <SafeAreaView style={styles.root}>
        <View style={styles.pad}>
          <ScreenHeader title="Panduan" />
          <Text style={styles.body}>Panduan tidak ditemukan.</Text>
        </View>
      </SafeAreaView>
    );
  }

  return (
    <SafeAreaView style={styles.root} edges={['top']}>
      <View style={styles.pad}>
        <ScreenHeader title={p.nama} />
      </View>
      <ScrollView contentContainerStyle={styles.scroll} showsVerticalScrollIndicator={false}>
        <Text style={styles.lead}>{p.ringkas}</Text>

        <View style={styles.facts}>
          <Fact icon="time-outline" label="Lama" value={p.lama} />
          <Fact icon="leaf-outline" label="Hasil" value={p.hasil} />
          <Fact icon="checkmark-done-outline" label="Cocok untuk" value={p.cocok} />
        </View>

        <Card title="Yang perlu disiapkan">
          {p.bahan.map((b) => (
            <View key={b} style={styles.bullet}>
              <View style={styles.dot} />
              <Text style={styles.body}>{b}</Text>
            </View>
          ))}
        </Card>

        <Card title="Langkah-langkah">
          {p.langkah.map((l, i) => (
            <View key={l} style={styles.step}>
              <View style={styles.num}>
                <Text style={styles.numTxt}>{i + 1}</Text>
              </View>
              <Text style={styles.body}>{l}</Text>
            </View>
          ))}
        </Card>

        {p.catatan && (
          <View style={styles.note}>
            <Ionicons name="information-circle-outline" size={18} color="#7A4510" />
            <Text style={styles.noteTxt}>{p.catatan}</Text>
          </View>
        )}

        <Card title="Sumber">
          {p.sumber.map((s) => (
            <Pressable
              key={s.url}
              onPress={() => Linking.openURL(s.url)}
              style={({ pressed }) => [styles.src, pressed && { opacity: 0.6 }]}
            >
              <Ionicons name="document-text-outline" size={16} color={colors.green} />
              <Text style={styles.srcTxt}>{s.judul}</Text>
              <Ionicons name="open-outline" size={14} color={colors.muted} />
            </Pressable>
          ))}
        </Card>
      </ScrollView>
    </SafeAreaView>
  );
}

function Fact({ icon, label, value }) {
  return (
    <View style={styles.fact}>
      <Ionicons name={icon} size={18} color={colors.green} />
      <View style={{ flex: 1 }}>
        <Text style={styles.factLabel}>{label}</Text>
        <Text style={styles.body}>{value}</Text>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  root: { flex: 1, backgroundColor: colors.bg },
  pad: { paddingHorizontal: 16 },
  scroll: { paddingHorizontal: 16, paddingBottom: 48, gap: 16 },
  lead: { fontFamily: font.medium, fontSize: 14, color: colors.ink, lineHeight: 21 },
  facts: { backgroundColor: colors.white, borderRadius: radius.lg, padding: 14, gap: 12 },
  fact: { flexDirection: 'row', gap: 10, alignItems: 'flex-start' },
  factLabel: { fontFamily: font.semibold, fontSize: 12, color: colors.muted },
  body: { flex: 1, fontFamily: font.regular, fontSize: 13, color: colors.ink, lineHeight: 20 },
  bullet: { flexDirection: 'row', gap: 10, alignItems: 'flex-start' },
  dot: { width: 6, height: 6, borderRadius: 3, backgroundColor: colors.green, marginTop: 7 },
  step: { flexDirection: 'row', gap: 10, alignItems: 'flex-start' },
  num: { width: 24, height: 24, borderRadius: 12, backgroundColor: colors.green, alignItems: 'center', justifyContent: 'center' },
  numTxt: { fontFamily: font.bold, fontSize: 11, lineHeight: 14, color: colors.white, includeFontPadding: false },
  note: { flexDirection: 'row', gap: 8, backgroundColor: '#FBEFE2', borderRadius: radius.md, padding: 12 },
  noteTxt: { flex: 1, fontFamily: font.regular, fontSize: 12, color: '#7A4510', lineHeight: 18 },
  src: { flexDirection: 'row', gap: 8, alignItems: 'center', paddingVertical: 4 },
  srcTxt: { flex: 1, fontFamily: font.medium, fontSize: 12, color: colors.green, textDecorationLine: 'underline' },
});
