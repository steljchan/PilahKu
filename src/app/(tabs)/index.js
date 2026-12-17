import { useRef, useState } from 'react';
import { View, Text, Image, Pressable, StyleSheet } from 'react-native';
import { Redirect, useRouter } from 'expo-router';
import { CameraView, useCameraPermissions } from 'expo-camera';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Ionicons } from '@expo/vector-icons';
import { useAudioPlayer } from 'expo-audio';
import { useProfile } from '../../store/profileStore';
import { useSession, addPhoto } from '../../store/sessionStore';
import { detectPhoto } from '../../services/detector';
import { colors, font, radius } from '../../theme';

const BIP = require('../../../assets/sounds/bip.wav');

export default function ScanScreen() {
  const profile = useProfile();
  const router = useRouter();
  const camRef = useRef(null);
  const [permission, requestPermission] = useCameraPermissions();
  const [busy, setBusy] = useState(false);
  const session = useSession();
  const bip = useAudioPlayer(BIP);

  if (!profile.done) return <Redirect href="/onboarding" />;

  const count = session.photos.length;
  const lastPhoto = session.photos[count - 1];

  const shoot = async () => {
    if (!camRef.current || busy) return;
    setBusy(true);
    try {
      const pic = await camRef.current.takePictureAsync({ quality: 0.7 });
      bip.seekTo(0);
      bip.play();
      const photo = { id: `photo-${Date.now()}`, uri: pic.uri };
      const items = await detectPhoto(photo); // backend: model TFLite di src/services
      addPhoto(photo, items);
    } finally {
      setBusy(false);
    }
  };

  return (
    <SafeAreaView style={styles.root} edges={['top']}>
      <Text style={styles.title}>Scan Sampah</Text>
      <Text style={styles.sub}>Arahkan kamera ke sampah yang ingin dicek.</Text>

      <View style={styles.panel}>
        {permission?.granted ? (
          <CameraView ref={camRef} style={StyleSheet.absoluteFill} facing="back" />
        ) : (
          <View style={styles.perm}>
            <Text style={styles.permTxt}>Kamera belum diizinkan</Text>
            <Pressable onPress={requestPermission} style={styles.permBtn}>
              <Text style={styles.permBtnTxt}>Izinkan kamera</Text>
            </Pressable>
          </View>
        )}

        <View style={styles.bottom} pointerEvents="box-none">
          <View style={styles.controls}>
            <View style={styles.side}>
              {count > 0 ? (
                <View>
                  <Image source={{ uri: lastPhoto.uri }} style={styles.thumb} />
                  <View style={styles.countBadge}>
                    <Text style={styles.countTxt}>{count}</Text>
                  </View>
                </View>
              ) : (
                <View style={[styles.thumb, styles.thumbEmpty]}>
                  <Text style={styles.countTxt}>0</Text>
                </View>
              )}
              <Text style={styles.sideLabel}>Terscan</Text>
            </View>

            <Pressable
              onPress={shoot}
              disabled={!permission?.granted || busy}
              accessibilityLabel="Ambil foto sampah"
              style={[styles.shutter, (!permission?.granted || busy) && { opacity: 0.5 }]}
            />

            <View style={styles.side}>
              <Pressable
                onPress={() => router.push('/hasil')}
                disabled={count === 0}
                accessibilityLabel="Selesai, lihat hasil"
                style={[styles.doneBtn, count === 0 && { opacity: 0.4 }]}
              >
                <Ionicons name="checkmark" size={24} color={colors.white} />
              </Pressable>
              <Text style={styles.sideLabel}>Selesai</Text>
            </View>
          </View>
          <View style={styles.hintPill} pointerEvents="none">
            <Text style={styles.hint}>
              {count === 0 ? 'Pastikan sampah didalam kotak' : 'Foto sampah berikutnya, atau tekan Selesai'}
            </Text>
          </View>
        </View>
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  root: { flex: 1, backgroundColor: colors.bg, alignItems: 'center', paddingHorizontal: 14 },
  title: { fontFamily: font.medium, fontSize: 16, color: colors.ink, marginTop: 14 },
  sub: { fontFamily: font.regular, fontSize: 10, color: colors.muted, marginTop: 4, marginBottom: 14 },

  panel: {
    flex: 1,
    width: '100%',
    marginBottom: 8,
    borderRadius: radius.xl,
    overflow: 'hidden',
    backgroundColor: colors.panel,
  },

  bottom: {
    position: 'absolute',
    left: 0,
    right: 0,
    bottom: 0,
    paddingBottom: 18,
    alignItems: 'center',
  },
  controls: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    width: '100%',
    paddingHorizontal: 24,
  },
  side: { width: 64, alignItems: 'center', gap: 4 },
  sideLabel: { fontFamily: font.semibold, fontSize: 10, color: colors.white },
  thumb: { width: 48, height: 48, borderRadius: radius.md, borderWidth: 2, borderColor: colors.white },
  thumbEmpty: { backgroundColor: 'rgba(255,255,255,0.15)', alignItems: 'center', justifyContent: 'center' },
  countBadge: {
    position: 'absolute',
    top: -6,
    right: -6,
    minWidth: 22,
    height: 22,
    paddingHorizontal: 5,
    borderRadius: 11,
    backgroundColor: colors.shutter,
    alignItems: 'center',
    justifyContent: 'center',
    borderWidth: 2,
    borderColor: colors.white,
  },
  countTxt: { fontFamily: font.bold, fontSize: 11, lineHeight: 14, color: colors.white, includeFontPadding: false },
  doneBtn: {
    width: 48,
    height: 48,
    borderRadius: 24,
    backgroundColor: colors.shutter,
    alignItems: 'center',
    justifyContent: 'center',
    borderWidth: 2,
    borderColor: colors.white,
  },
  shutter: {
    width: 70,
    height: 70,
    borderRadius: 35,
    backgroundColor: colors.shutter,
    borderWidth: 4,
    borderColor: '#F3EFE6',
    shadowColor: '#000',
    shadowOpacity: 0.35,
    shadowRadius: 6,
    shadowOffset: { width: 0, height: 3 },
    elevation: 6,
  },
  hintPill: {
    marginTop: 12,
    paddingHorizontal: 14,
    paddingVertical: 6,
    borderRadius: radius.pill,
    backgroundColor: 'rgba(0,0,0,0.45)',
  },
  hint: { fontFamily: font.semibold, fontSize: 10, color: colors.white },

  perm: { flex: 1, alignItems: 'center', justifyContent: 'center', gap: 10 },
  permTxt: { fontFamily: font.regular, fontSize: 12, color: colors.white },
  permBtn: { backgroundColor: colors.shutter, paddingHorizontal: 16, paddingVertical: 9, borderRadius: radius.md },
  permBtnTxt: { fontFamily: font.semibold, fontSize: 12, color: colors.white },
});