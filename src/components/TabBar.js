import { useEffect, useRef, useState } from 'react';
import { View, Text, Pressable, Animated, StyleSheet } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { useRouter } from 'expo-router';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { colors, font, radius } from '../theme';

const TABS = [
  { name: 'index', label: 'Scan', icon: 'scan-outline', href: '/(tabs)' },
  { name: 'profile', label: 'Profile', icon: 'person-outline', href: '/(tabs)/profile' },
];
const PAD = 6;

export default function TabBar({ state }) {
  const router = useRouter();
  const insets = useSafeAreaInsets();
  const [barW, setBarW] = useState(0);
  const slide = useRef(new Animated.Value(0)).current;

  const activeName = state.routes[state.index]?.name;
  const activeIdx = Math.max(0, TABS.findIndex((t) => t.name === activeName));
  const itemW = (barW - PAD * 2) / TABS.length;

  // Pil hijau muda bergeser kiri-kanan
  useEffect(() => {
    if (!barW) return;
    Animated.spring(slide, {
      toValue: activeIdx * itemW,
      useNativeDriver: true,
      friction: 8,
      tension: 70,
    }).start();
  }, [activeIdx, barW]);

  return (
    <View style={[styles.wrap, { paddingBottom: Math.max(insets.bottom, 8) }]}>
      <View style={styles.bar} onLayout={(e) => setBarW(e.nativeEvent.layout.width)}>
        {barW > 0 && (
          <Animated.View
            style={[styles.pill, { width: itemW, transform: [{ translateX: slide }] }]}
          />
        )}
        {TABS.map((t, i) => (
          <Pressable key={t.name} onPress={() => router.navigate(t.href)} style={styles.item}>
            <Ionicons name={t.icon} size={18} color={colors.brand} />
            <Text style={[styles.label, i === activeIdx && { fontFamily: font.bold }]}>
              {t.label}
            </Text>
          </Pressable>
        ))}
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  wrap: { backgroundColor: colors.bg, paddingHorizontal: 12, paddingTop: 4 },
  bar: {
    flexDirection: 'row',
    backgroundColor: colors.white,
    borderRadius: radius.xl,
    padding: PAD,
  },
  pill: {
    position: 'absolute',
    top: PAD,
    bottom: PAD,
    left: PAD,
    borderRadius: radius.lg,
    backgroundColor: colors.tabActive,
  },
  item: { flex: 1, alignItems: 'center', paddingVertical: 8, gap: 2 },
  label: { fontFamily: font.semibold, fontSize: 11, color: colors.ink },
});