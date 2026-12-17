import { View, Text, StyleSheet } from 'react-native';
import { category, font, radius } from '../theme';

export default function CategoryBadge({ kategori, count, small }) {
  const c = category[kategori];
  if (!c) return null;
  return (
    <View style={[styles.badge, { backgroundColor: c.color }, small && styles.small]}>
      <Text style={[styles.txt, small && styles.txtSmall]}>
        {count != null ? `${count} ${c.label}` : c.label}
      </Text>
    </View>
  );
}

const styles = StyleSheet.create({
  badge: {
    height: 28,
    paddingHorizontal: 12,
    borderRadius: radius.pill,
    alignSelf: 'flex-start',
    alignItems: 'center',
    justifyContent: 'center',
  },
  small: { height: 24, paddingHorizontal: 10 },
  txt: {
    fontFamily: font.semibold,
    fontSize: 12,
    lineHeight: 16,
    color: '#FFFFFF',
    includeFontPadding: false,
    textAlignVertical: 'center',
  },
  txtSmall: { fontSize: 11, lineHeight: 15 },
});
