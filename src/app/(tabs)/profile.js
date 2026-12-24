
import { useState } from 'react';
import {
  View,
  Text,
  TextInput,
  Pressable,
  ScrollView,
  StyleSheet,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { useRouter } from 'expo-router';
import { SafeAreaView } from 'react-native-safe-area-context';
import BackButton from '../../components/BackButton';
import { useProfile, saveProfile } from '../../store/profileStore';
import { colors, font, radius } from '../../theme';

export default function ProfileScreen() {
  const router = useRouter();
  const p = useProfile();

  const [editing, setEditing] = useState(false);
  const [draft, setDraft] = useState(p.name || '');

  const startEdit = () => {
    setDraft(p.name || '');
    setEditing(true);
  };

  const saveName = () => {
    const name = draft.trim();

    if (!name) return;

    saveProfile({ name });
    setEditing(false);
  };

  const rows = [
    {
      label: 'Tinggal di',
      value: p.tinggal,
      icon: 'home-outline',
    },
    {
      label: 'Maggot BSF',
      value: p.maggot,
      icon: 'bug-outline',
    },
    {
      label: 'Hasil olahan untuk',
      value: p.hasil,
      icon: 'repeat-outline',
    },
  ];

  return (
    <SafeAreaView style={styles.root} edges={['top']}>
      <ScrollView
        contentContainerStyle={styles.scroll}
        keyboardShouldPersistTaps="handled"
        showsVerticalScrollIndicator={false}
      >
        <View style={styles.header}>
          <View style={styles.back}>
            <BackButton to="/(tabs)" />
          </View>

          <Text style={styles.pageTitle}>Profile</Text>
        </View>

        <View style={styles.avatar}>
          <Text style={styles.initial}>
            {(p.name || '?').trim().charAt(0).toUpperCase()}
          </Text>
        </View>

        {editing ? (
          <View style={styles.nameRow}>
            <TextInput
              value={draft}
              onChangeText={setDraft}
              autoFocus
              maxLength={30}
              placeholder="Nama kamu"
              placeholderTextColor={colors.muted}
              returnKeyType="done"
              onSubmitEditing={saveName}
              style={styles.nameInput}
            />

            <Pressable
              onPress={saveName}
              style={styles.nameOk}
              hitSlop={8}
            >
              <Ionicons
                name="checkmark"
                size={16}
                color={colors.white}
              />
            </Pressable>
          </View>
        ) : (
          <Pressable
            onPress={startEdit}
            style={styles.nameRow}
            hitSlop={8}
          >
            <Text style={styles.name}>
              {p.name || 'Nama Pengguna'}
            </Text>

            <Ionicons
              name="pencil"
              size={13}
              color={colors.muted}
            />
          </Pressable>
        )}

        <View style={styles.titleRow}>
          <Text style={styles.sectionTitle}>Profil kamu</Text>

          <Pressable
            onPress={() => router.push('/onboarding')}
            style={styles.edit}
          >
            <Ionicons
              name="pencil"
              size={10}
              color={colors.ink}
            />

            <Text style={styles.editTxt}>Ubah</Text>
          </Pressable>
        </View>

        <View style={styles.list}>
          {rows.map((r) => (
            <View key={r.label} style={styles.card}>
              <View style={styles.iconBox}>
                <Ionicons
                  name={r.icon}
                  size={16}
                  color={colors.green}
                />
              </View>

              <Text style={styles.cardLabel}>
                {r.label}
              </Text>

              <View style={styles.chip}>
                <Text style={styles.chipTxt}>
                  {r.value || '-'}
                </Text>
              </View>
            </View>
          ))}
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  root: {
    flex: 1,
    backgroundColor: colors.bg,
  },

  scroll: {
    paddingHorizontal: 20,
    paddingTop: 12,
    paddingBottom: 24,
  },

  header: {
    alignItems: 'center',
    justifyContent: 'center',
    height: 30,
    marginBottom: 20,
  },

  back: {
    position: 'absolute',
    left: 0,
  },

  pageTitle: {
    fontFamily: font.bold,
    fontSize: 18,
    color: colors.ink,
  },

  avatar: {
    width: 84,
    height: 84,
    borderRadius: 42,
    backgroundColor: colors.green,
    alignSelf: 'center',
    alignItems: 'center',
    justifyContent: 'center',
  },

  initial: {
    fontFamily: font.semibold,
    fontSize: 34,
    color: colors.white,
  },

  nameRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 8,
    marginTop: 14,
    marginBottom: 28,
    minHeight: 34,
  },

  name: {
    fontFamily: font.medium,
    fontSize: 18,
    color: colors.ink,
  },

  nameInput: {
    minWidth: 180,
    paddingVertical: 6,
    paddingHorizontal: 12,
    borderRadius: radius.md,
    borderWidth: 1,
    borderColor: colors.green,
    backgroundColor: colors.white,
    fontFamily: font.medium,
    fontSize: 16,
    color: colors.ink,
    textAlign: 'center',
  },

  nameOk: {
    width: 28,
    height: 28,
    borderRadius: 14,
    backgroundColor: colors.green,
    alignItems: 'center',
    justifyContent: 'center',
  },

  titleRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginBottom: 12,
  },

  sectionTitle: {
    fontFamily: font.semibold,
    fontSize: 14,
    color: colors.ink,
  },

  edit: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 5,
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: radius.sm,
    borderWidth: 1,
    borderColor: '#D5D0C4',
    backgroundColor: colors.white,
  },

  editTxt: {
    fontFamily: font.medium,
    fontSize: 10,
    color: colors.ink,
  },

  list: {
    gap: 10,
  },

  card: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: colors.white,
    borderRadius: radius.md,
    borderWidth: 1,
    borderColor: '#E4DFD2',
    paddingVertical: 14,
    paddingHorizontal: 14,
    gap: 12,
  },

  iconBox: {
    width: 32,
    height: 32,
    borderRadius: 10,
    backgroundColor: colors.chipBg,
    alignItems: 'center',
    justifyContent: 'center',
  },

  cardLabel: {
    flex: 1,
    fontFamily: font.medium,
    fontSize: 12,
    color: colors.ink,
  },

  chip: {
    backgroundColor: colors.chipBg,
    borderRadius: radius.pill,
    paddingHorizontal: 12,
    paddingVertical: 5,
  },

  chipTxt: {
    fontFamily: font.semibold,
    fontSize: 10,
    color: colors.chipText,
  },
});
