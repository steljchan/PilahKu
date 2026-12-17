import { View, Text, Image, Pressable, StyleSheet } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import CategoryBadge from './CategoryBadge';
import { statusKebersihan } from '../store/sessionStore';
import { colors, font, radius } from '../theme';

export default function ItemRow({ item, onPress }) {
  return (
    <Pressable onPress={onPress} style={({ pressed }) => [styles.row, pressed && { opacity: 0.6 }]}>
      <Image source={{ uri: item.photoUri }} style={styles.thumb} />
      <View style={styles.mid}>
        <Text style={styles.name} numberOfLines={1}>{item.nama}</Text>
        <Text style={styles.qty}>{item.jumlah}x</Text>
        {item.kategori === 'anorganik' && (
          <Text style={[styles.cond, { color: statusKebersihan(item) === 'bilas' ? colors.warn : colors.ok }]}>
            {statusKebersihan(item) === 'bilas'
              ? 'Perlu dibilas'
              : item.dibilas === true
              ? 'Sudah dibilas'
              : 'Bersih'}
          </Text>
        )}
      </View>
      <View style={styles.right}>
        <CategoryBadge kategori={item.kategori} small />
        <Ionicons name="chevron-forward" size={16} color={colors.muted} />
      </View>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  row: { flexDirection: 'row', alignItems: 'center', gap: 12, paddingVertical: 10 },
  thumb: { width: 52, height: 52, borderRadius: radius.md, backgroundColor: colors.tabActive },
  mid: { flex: 1, gap: 1 },
  name: { fontFamily: font.semibold, fontSize: 14, color: colors.ink },
  qty: { fontFamily: font.regular, fontSize: 12, color: colors.muted },
  cond: { fontFamily: font.medium, fontSize: 12 },
  right: { flexDirection: 'row', alignItems: 'center', gap: 4 },
});
