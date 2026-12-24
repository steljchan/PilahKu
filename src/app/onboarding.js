
import { useState } from 'react';
import {
  View,
  Text,
  ScrollView,
  Pressable,
  StyleSheet,
  TextInput,
} from 'react-native';
import { useRouter } from 'expo-router';
import { SafeAreaView } from 'react-native-safe-area-context';
import ChoiceGroup from '../components/ChoiceGroup';
import BackButton from '../components/BackButton';
import { useProfile, saveProfile } from '../store/profileStore';
import { colors, font, radius } from '../theme';

const QUESTIONS = [
  {
    key: 'tinggal',
    label: 'Kamu tinggal di..',
    options: ['Kos/Asrama', 'Rumah'],
  },
  {
    key: 'maggot',
    label: 'Bersedia memelihara maggot?',
    options: ['Bersedia', 'Tidak'],
  },
  {
    key: 'hasil',
    label: 'Hasil olahan organik mau dipakai untuk?',
    options: ['Pupuk', 'Dijual', 'Pembersih Rumah'],
  },
];

export default function Onboarding() {
  const router = useRouter();
  const profile = useProfile();

  const [name, setName] = useState(profile.name || '');

  const [answers, setAnswers] = useState({
    tinggal: profile.tinggal,
    maggot: profile.maggot,
    hasil: profile.hasil,
  });

  const complete =
    name.trim().length > 0 &&
    QUESTIONS.every((q) => answers[q.key]);

  const onSave = () => {
    saveProfile({
      name: name.trim(),
      ...answers,
    });

    router.replace('/(tabs)');
  };

  return (
    <SafeAreaView style={styles.root}>
      <ScrollView contentContainerStyle={styles.scroll}>
        <View style={styles.header}>
          <BackButton />
          <Text style={styles.headerTitle}>Profil Kamu</Text>
        </View>

        <Text style={styles.title}>Kenalan dulu, yuk!</Text>
        <Text style={styles.desc}>
          Lengkapi nama dan preferensimu agar rekomendasi pengolahan sampah lebih sesuai.
        </Text>

        <View style={styles.block}>
          <Text style={styles.question}>Nama kamu</Text>
          <TextInput
            value={name}
            onChangeText={setName}
            placeholder="Masukkan nama kamu"
            placeholderTextColor={colors.muted}
            style={styles.nameInput}
          />
        </View>

        {QUESTIONS.map((q) => (
          <View key={q.key} style={styles.block}>
            <Text style={styles.question}>{q.label}</Text>
            <ChoiceGroup
              options={q.options}
              value={answers[q.key]}
              onChange={(v) =>
                setAnswers((a) => ({ ...a, [q.key]: v }))
              }
            />
          </View>
        ))}
      </ScrollView>

      <View style={styles.footer}>
        <Pressable
          onPress={onSave}
          disabled={!complete}
          style={[styles.save, !complete && { opacity: 0.4 }]}
        >
          <Text style={styles.saveTxt}>Simpan Profil</Text>
        </Pressable>
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  root: { flex: 1, backgroundColor: colors.bg },
  scroll: {
    paddingHorizontal: 22,
    paddingTop: 12,
    paddingBottom: 24,
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 14,
    marginBottom: 26,
  },
  headerTitle: {
    fontFamily: font.medium,
    fontSize: 16,
    color: colors.ink,
  },
  title: {
    fontFamily: font.bold,
    fontSize: 24,
    color: colors.ink,
  },
  desc: {
    fontFamily: font.regular,
    fontSize: 11,
    color: colors.muted,
    marginTop: 6,
    marginBottom: 24,
    lineHeight: 16,
  },
  block: { marginBottom: 22 },
  question: {
    fontFamily: font.semibold,
    fontSize: 13,
    color: colors.ink,
    marginBottom: 10,
  },
  nameInput: {
    borderWidth: 1,
    borderColor: colors.muted,
    borderRadius: radius.md,
    paddingHorizontal: 14,
    paddingVertical: 13,
    fontFamily: font.regular,
    fontSize: 13,
    color: colors.ink,
  },
  footer: { paddingHorizontal: 22, paddingBottom: 16 },
  save: {
    backgroundColor: '#000',
    borderRadius: radius.md,
    paddingVertical: 15,
    alignItems: 'center',
  },
  saveTxt: {
    fontFamily: font.semibold,
    fontSize: 13,
    color: colors.white,
  },
});
