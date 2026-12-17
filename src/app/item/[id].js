import { useRef, useState } from 'react';
import {
  View, Text, Image, ScrollView, TextInput, Pressable, StyleSheet,
  KeyboardAvoidingView, Platform, useWindowDimensions,
} from 'react-native';
import { useLocalSearchParams, useRouter } from 'expo-router';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Ionicons } from '@expo/vector-icons';
import ScreenHeader from '../../components/ScreenHeader';
import Card from '../../components/Card';
import CategoryBadge from '../../components/CategoryBadge';
import TimbangTip from '../../components/TimbangTip';
import OpsiPetugas from '../../components/OpsiPetugas';
import { useSession, addCorrection, setDibilas, statusKebersihan } from '../../store/sessionStore';
import { colors, font, radius, category } from '../../theme';

export default function ItemScreen() {
  const { id } = useLocalSearchParams();
  const { items } = useSession();
  const item = items.find((it) => it.id === id);
  const scrollRef = useRef(null);
  const { height } = useWindowDimensions();

  if (!item) {
    return (
      <SafeAreaView style={styles.root}>
        <View style={styles.pad}>
          <ScreenHeader title="Item" />
          <Text style={styles.muted}>Item tidak ditemukan.</Text>
        </View>
      </SafeAreaView>
    );
  }

  const c = category[item.kategori];

  return (
    <SafeAreaView style={styles.root} edges={['top']}>
      <View style={styles.pad}>
        <ScreenHeader title={item.nama} />
      </View>
      <KeyboardAvoidingView
        style={{ flex: 1 }}
        behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
      >
      <ScrollView
        ref={scrollRef}
        contentContainerStyle={styles.scroll}
        keyboardShouldPersistTaps="handled"
        showsVerticalScrollIndicator={false}
      >
        {/* Foto item: tinggi mengikuti layar supaya tidak memenuhi HP kecil */}
        <View style={[styles.photoWrap, { borderColor: c.color, height: Math.min(240, height * 0.28) }]}>
          <Image source={{ uri: item.photoUri }} style={styles.photo} resizeMode="cover" />
        </View>

        <View style={styles.metaRow}>
          <CategoryBadge kategori={item.kategori} />
          <Text style={styles.muted}>
            {item.jumlah}x · keyakinan AI {Math.round(item.confidence * 100)}%
          </Text>
        </View>

        {item.kategori === 'organik' && <OrganikSection item={item} />}
        {item.kategori === 'anorganik' && <AnorganikSection item={item} />}
        {(item.kategori === 'b3' || item.kategori === 'residu') && <LangkahSection item={item} />}

        <OpsiPetugas kategori={item.kategori} />

        <KoreksiSection
          item={item}
          onOpen={() => setTimeout(() => scrollRef.current?.scrollToEnd({ animated: true }), 250)}
        />
      </ScrollView>
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
}

function OrganikSection({ item }) {
  const router = useRouter();
  const rek = item.detail?.rekomendasi ?? [];
  if (rek.length === 0) {
    return (
      <Card title="Rekomendasi Olah">
        <View style={styles.note}>
          <Text style={styles.noteTxt}>
            Belum ada metode olah sendiri yang cocok dengan profilmu.
            {item.subOrganik === 'daging_berminyak'
              ? ' Daging, tulang, dan makanan berminyak paling cocok diolah dengan Maggot BSF.'
              : ''}
          </Text>
        </View>
        <Text style={styles.small}>Jawaban profil bisa diubah di tab Profile, atau serahkan ke petugas (lihat di bawah).</Text>
      </Card>
    );
  }
  return (
    <Card title="Rekomendasi Olah">
      {rek.map((r, i) => (
        <Pressable
          key={r.nama}
          onPress={() => r.id && router.push(`/olah/${r.id}`)}
          style={({ pressed }) => [styles.rek, i === 0 && styles.rekTop, pressed && styles.pressed]}
        >
          <View style={styles.rekHead}>
            <Text style={styles.rekName}>{i + 1}. {r.nama}</Text>
            <Text style={styles.rekScore}>{r.skor.toFixed(3).replace('.', ',')}</Text>
          </View>
          <View style={styles.track}>
            <View style={[styles.fill, { width: `${Math.round(r.skor * 100)}%` }, i > 0 && { backgroundColor: '#8FA88F' }]} />
          </View>
          <Text style={styles.small}>{r.catatan}</Text>
          <View style={styles.howRow}>
            <Text style={styles.howTxt}>Lihat cara membuat</Text>
            <Ionicons name="chevron-forward" size={14} color={colors.green} />
          </View>
        </Pressable>
      ))}
    </Card>
  );
}

function AnorganikSection({ item }) {
  const aiKotor = item.kondisi === 'kotor';
  const status = statusKebersihan(item); // 'siap' | 'bilas'
  const d = item.detail ?? {};
  return (
    <>
      <Card title="Cek kebersihan">
        {/* 1. Hasil AI */}
        <View style={styles.condRow}>
          <Ionicons
            name={aiKotor ? 'water-outline' : 'checkmark-circle-outline'}
            size={28}
            color={aiKotor ? colors.warn : colors.ok}
          />
          <View style={{ flex: 1 }}>
            <Text style={[styles.condTitle, { color: aiKotor ? colors.warn : colors.ok }]}>
              {aiKotor ? 'Terlihat kotor' : 'Terlihat bersih'}
            </Text>
            {d.pKotor != null && (
              <Text style={styles.small}>Hasil AI · P(kotor) = {d.pKotor.toFixed(2).replace('.', ',')}</Text>
            )}
          </View>
        </View>

        <Text style={styles.label}>Sudah dibilas?</Text>
        <View style={styles.btnRow}>
          <Pressable
            onPress={() => setDibilas(item.id, true)}
            style={({ pressed }) => [
              styles.choice,
              item.dibilas === true && styles.choiceYes,
              pressed && styles.pressed,
            ]}
          >
            <Text style={[styles.choiceTxt, item.dibilas === true && { color: colors.white }]}>Ya, sudah</Text>
          </Pressable>
          <Pressable
            onPress={() => setDibilas(item.id, false)}
            style={({ pressed }) => [
              styles.choice,
              item.dibilas === false && styles.choiceNo,
              pressed && styles.pressed,
            ]}
          >
            <Text style={[styles.choiceTxt, item.dibilas === false && { color: colors.white }]}>Belum</Text>
          </Pressable>
        </View>

        {/* 3. Hasil akhir */}
        {status === 'bilas' ? (
          <View style={styles.note}>
            <Text style={styles.noteTxt}>
              Bilas dan keringkan dulu supaya bisa disetor ke Bank Sampah Unit. Item ini belum dihitung di nilai jual.
            </Text>
          </View>
        ) : item.dibilas === true ? (
          <View style={styles.okNote}>
            <Ionicons name="checkmark-circle" size={16} color={colors.ok} />
            <Text style={styles.okNoteTxt}>Siap disetor. Item ini ikut dihitung di nilai jual.</Text>
          </View>
        ) : (
          <Text style={styles.muted}>
            Kotoran tipis kadang tidak terlihat kamera, jadi pastikan dengan menjawab pertanyaan di atas.
          </Text>
        )}
      </Card>
      <Card title="Rekomendasi">
        <View style={[styles.rek, styles.rekBlue]}>
          <Text style={styles.rekName}>Setor ke Bank Sampah Unit</Text>
          <Text style={styles.small}>
            {d.bisaDijual ? 'Bisa dijual. Kumpulkan per jenis sampai cukup untuk ditimbang.' : 'Tidak dibeli BSU.'}
          </Text>
        </View>
        {d.bisaDijual && <TimbangTip />}
      </Card>
    </>
  );
}

function LangkahSection({ item }) {
  const langkah = item.detail?.langkah ?? [];
  return (
    <Card title={item.kategori === 'b3' ? 'Rekomendasi Penanganan' : 'Rekomendasi'}>
      {langkah.map((l, i) => (
        <View key={l} style={styles.stepRow}>
          <View style={[styles.stepNum, { backgroundColor: category[item.kategori].color }]}>
            <Text style={styles.stepNumTxt}>{i + 1}</Text>
          </View>
          <Text style={styles.stepTxt}>{l}</Text>
        </View>
      ))}
    </Card>
  );
}

function KoreksiSection({ item, onOpen }) {
  const { corrections } = useSession();
  const sent = corrections.find((c) => c.itemId === item.id);
  const [open, setOpen] = useState(false);
  const [text, setText] = useState('');

  const submit = () => {
    const jawaban = text.trim();
    if (!jawaban) return;
    addCorrection(item.id, jawaban); // backend: simpan & kirim untuk memperbaiki model
    setOpen(false);
  };

  return (
    <Card title="AI salah menilai?">
      {sent ? (
        <View style={styles.thanks}>
          <Ionicons name="checkmark-circle" size={20} color={colors.ok} />
          <Text style={styles.thanksTxt}>
            Terima kasih! Jawabanmu "{sent.jawaban}" sudah dikirim dan akan dipakai memperbaiki AI.
          </Text>
        </View>
      ) : open ? (
        <>
          <Text style={styles.label}>Menurutmu, benda ini apa?</Text>
          <TextInput
            value={text}
            onChangeText={setText}
            placeholder="Contoh: botol kaca, termasuk anorganik"
            placeholderTextColor={colors.muted}
            style={styles.input}
            multiline
            autoFocus
            onFocus={onOpen}
          />
          <View style={styles.btnRow}>
            <Pressable
              style={({ pressed }) => [styles.btn, styles.btnGhost, pressed && styles.pressed]}
              onPress={() => setOpen(false)}
            >
              <Text style={[styles.btnTxt, { color: colors.ink }]}>Batal</Text>
            </Pressable>
            <Pressable
              style={({ pressed }) => [styles.btn, !text.trim() && { opacity: 0.4 }, pressed && styles.pressed]}
              onPress={submit}
              disabled={!text.trim()}
            >
              <Text style={styles.btnTxt}>Kirim</Text>
            </Pressable>
          </View>
        </>
      ) : (
        <Pressable
          style={({ pressed }) => [styles.btn, styles.btnOutline, pressed && styles.pressed]}
          onPress={() => {
            setOpen(true);
            onOpen?.();
          }}
        >
          <Text style={[styles.btnTxt, { color: colors.green }]}>Koreksi</Text>
        </Pressable>
      )}
    </Card>
  );
}

const styles = StyleSheet.create({
  root: { flex: 1, backgroundColor: colors.bg },
  pad: { paddingHorizontal: 16 },
  scroll: { paddingHorizontal: 16, paddingBottom: 48, gap: 16 },
  photoWrap: { borderRadius: radius.lg, borderWidth: 3, overflow: 'hidden', backgroundColor: colors.tabActive },
  photo: { width: '100%', height: '100%' },
  pressed: { opacity: 0.7, transform: [{ scale: 0.98 }] },
  howRow: { flexDirection: 'row', alignItems: 'center', gap: 2, alignSelf: 'flex-end' },
  howTxt: { fontFamily: font.semibold, fontSize: 12, color: colors.green },
  metaRow: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', gap: 8 },
  muted: { fontFamily: font.regular, fontSize: 12, color: colors.muted },
  small: { fontFamily: font.regular, fontSize: 12, color: colors.ink, lineHeight: 18 },

  rek: { borderWidth: 1, borderColor: '#D4D4D4', borderRadius: radius.md, padding: 12, gap: 8 },
  rekTop: { borderColor: colors.green, backgroundColor: '#EEF6EE' },
  rekBlue: { borderColor: category.anorganik.color, backgroundColor: category.anorganik.soft },
  rekHead: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' },
  rekName: { fontFamily: font.semibold, fontSize: 14, color: colors.ink },
  rekScore: { fontFamily: font.bold, fontSize: 13, color: colors.brand },
  track: { height: 6, borderRadius: 3, backgroundColor: '#D9DED8' },
  fill: { height: 6, borderRadius: 3, backgroundColor: colors.brand },

  condRow: { flexDirection: 'row', alignItems: 'center', gap: 12 },
  condTitle: { fontFamily: font.semibold, fontSize: 16 },
  note: { backgroundColor: '#FBEFE2', borderRadius: radius.sm, padding: 10 },
  noteTxt: { fontFamily: font.regular, fontSize: 12, color: '#7A4510', lineHeight: 18 },

  stepRow: { flexDirection: 'row', gap: 10, alignItems: 'flex-start' },
  stepNum: { width: 22, height: 22, borderRadius: 11, alignItems: 'center', justifyContent: 'center' },
  stepNumTxt: { fontFamily: font.bold, fontSize: 11, lineHeight: 14, color: colors.white, includeFontPadding: false },
  stepTxt: { flex: 1, fontFamily: font.regular, fontSize: 13, color: colors.ink, lineHeight: 20 },

  label: { fontFamily: font.medium, fontSize: 13, color: colors.ink },
  input: {
    minHeight: 72,
    borderWidth: 1,
    borderColor: '#CFCFCF',
    borderRadius: radius.md,
    padding: 12,
    fontFamily: font.regular,
    fontSize: 13,
    color: colors.ink,
    textAlignVertical: 'top',
  },
  btnRow: { flexDirection: 'row', gap: 10 },
  choice: {
    flex: 1,
    height: 44,
    borderRadius: radius.md,
    borderWidth: 1,
    borderColor: '#CFCFCF',
    backgroundColor: colors.white,
    alignItems: 'center',
    justifyContent: 'center',
  },
  choiceYes: { backgroundColor: colors.ok, borderColor: colors.ok },
  choiceNo: { backgroundColor: colors.warn, borderColor: colors.warn },
  choiceTxt: { fontFamily: font.semibold, fontSize: 14, color: colors.ink, includeFontPadding: false },
  okNote: { flexDirection: 'row', gap: 8, alignItems: 'center', backgroundColor: '#EEF6EE', borderRadius: radius.sm, padding: 10 },
  okNoteTxt: { flex: 1, fontFamily: font.regular, fontSize: 12, color: colors.ok, lineHeight: 18 },
  btn: {
    flex: 1,
    backgroundColor: colors.green,
    borderRadius: radius.md,
    paddingVertical: 12,
    alignItems: 'center',
  },
  btnGhost: { backgroundColor: colors.white, borderWidth: 1, borderColor: '#CFCFCF' },
  btnOutline: { backgroundColor: colors.white, borderWidth: 1.5, borderColor: colors.green },
  btnTxt: { fontFamily: font.semibold, fontSize: 14, color: colors.white },
  thanks: { flexDirection: 'row', gap: 8, alignItems: 'flex-start' },
  thanksTxt: { flex: 1, fontFamily: font.regular, fontSize: 13, color: colors.ink, lineHeight: 19 },
});
