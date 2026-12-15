import { useEffect, useRef } from 'react';
import { Animated, Easing, View, StyleSheet, useWindowDimensions } from 'react-native';
import Logo from './Logo';
import { colors } from '../theme';

const LOGO_SCALE = 1.2;                 // ukuran logo di splash
const LOGO_HALF = (160 * LOGO_SCALE) / 2; // setengah tinggi logo = 96

export default function SplashView({ onDone }) {
  const { height } = useWindowDimensions();
  const fade = useRef(new Animated.Value(0)).current;
  const line = useRef(new Animated.Value(0)).current;

  // Garis mulai tepat di bawah logo, turun sampai dasar layar
  const lineTop = height / 2 + LOGO_HALF + 4;
  const lineMax = height - lineTop;

  useEffect(() => {
    Animated.sequence([
      Animated.timing(fade, { toValue: 1, duration: 700, useNativeDriver: true }),
      Animated.delay(500),
      Animated.timing(line, {
        toValue: lineMax,
        duration: 800,
        easing: Easing.inOut(Easing.cubic),
        useNativeDriver: false,
      }),
    ]).start(() => onDone());
  }, []);

  return (
    <View style={styles.root}>
      <Animated.View style={{ opacity: fade }}>
        <Logo size={LOGO_SCALE} />
      </Animated.View>
      <Animated.View style={[styles.line, { top: lineTop, height: line }]}>
        <View style={styles.dot} />
      </Animated.View>
    </View>
  );
}

const styles = StyleSheet.create({
  root: { flex: 1, backgroundColor: colors.bg, alignItems: 'center', justifyContent: 'center' },
  line: { position: 'absolute', width: 3, backgroundColor: colors.brand, alignItems: 'center' },
  dot: {
    position: 'absolute',
    bottom: -6,
    width: 16,
    height: 16,
    borderRadius: 8,
    backgroundColor: colors.brand,
  },
});