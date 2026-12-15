import { useRef, useState } from 'react';
import { View, Text, Pressable, StyleSheet } from 'react-native';
import { Redirect, useRouter } from 'expo-router';
import { CameraView, useCameraPermissions } from 'expo-camera';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useProfile } from '../../store/profileStore';
import { colors, font, radius } from '../../theme';

export default function ScanScreen() {
  const profile = useProfile();
  const router = useRouter();
  const camRef = useRef(null);
  const [permission, requestPermission] = useCameraPermissions();
  const [busy, setBusy] = useState(false);

  if (!profile.done) return <Redirect href="/onboarding" />;

  const shoot = async () => {
    if (!camRef.current || busy) return;
    setBusy(true);
    try {
      const photo = await camRef.current.takePictureAsync({ quality: 0.7 });
      // TODO: kirim photo.uri ke src/services (model TFLite)
      router.push({ pathname: '/summary', params: { uri: photo.uri } });
    } finally {
      setBusy(false);
    }
  };

  return (
    <SafeAreaView style={styles.root} edges={['top']}>
      <Text style={styles.title}>Scan Sampah</Text>
      <Text style={styles.sub}>Arahkan kamera ke sampah yang ingin dicek.</Text>

      {/* Kamera mengisi seluruh panel sampai bawah */}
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

        {/* Blok bawah: tombol jepret, lalu tulisan tepat di bawahnya */}
        <View style={styles.bottom} pointerEvents="box-none">
          <Pressable
            onPress={shoot}
            disabled={!permission?.granted}
            style={[styles.shutter, !permission?.granted && { opacity: 0.5 }]}
          />
          <View style={styles.hintPill} pointerEvents="none">
            <Text style={styles.hint}>Pastikan sampah didalam kotak</Text>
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