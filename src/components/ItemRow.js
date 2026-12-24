
import { View, Text, Image, Pressable, StyleSheet } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import CategoryBadge from './CategoryBadge';
import { statusKebersihan } from '../store/sessionStore';
import { colors, font, radius } from '../theme';

export default function ItemRow({ item, onPress }) {
  const hasCategory = Boolean(item.kategori);

  return (
    <Pressable
      onPress={onPress}
      style={({ pressed }) => [
        styles.row,
        pressed && styles.pressed,
      ]}
    >
      {/* Foto sampah */}
      <Image
        source={{ uri: item.photoUri }}
        style={styles.thumb}
        resizeMode="cover"
      />

      {/* Informasi hasil deteksi */}
      <View style={styles.mid}>
        <Text style={styles.name} numberOfLines={1}>
          {item.nama || item.label || 'Objek tidak dikenal'}
        </Text>

        <Text style={styles.qty}>
          {item.jumlah || 1}x terdeteksi
        </Text>

        {/* Confidence YOLO */}
        {typeof item.confidence === 'number' && (
          <Text style={styles.confidence}>
            Akurasi: {(item.confidence * 100).toFixed(1)}%
          </Text>
        )}

        {/* Status kebersihan untuk kategori anorganik */}
        {item.kategori === 'anorganik' && (
          <Text
            style={[
              styles.cond,
              {
                color:
                  statusKebersihan(item) === 'bilas'
                    ? colors.warn
                    : colors.ok,
              },
            ]}
          >
            {statusKebersihan(item) === 'bilas'
              ? 'Perlu dibilas'
              : item.dibilas === true
                ? 'Sudah dibilas'
                : 'Bersih'}
          </Text>
        )}
      </View>

      {/* Badge kategori atau YOLO */}
      <View style={styles.right}>
        {hasCategory ? (
          <CategoryBadge kategori={item.kategori} small />
        ) : (
          <View style={styles.yoloBadge}>
            <Text style={styles.yoloText}>YOLO</Text>
          </View>
        )}

        <Ionicons
          name="chevron-forward"
          size={16}
          color={colors.muted}
        />
      </View>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  row: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: 12,
    paddingHorizontal: 12,
    backgroundColor: colors.card,
    borderRadius: radius.md,
    marginBottom: 8,
  },

  pressed: {
    opacity: 0.6,
  },

  thumb: {
    width: 58,
    height: 58,
    borderRadius: radius.sm,
    backgroundColor: colors.background,
  },

  mid: {
    flex: 1,
    marginLeft: 12,
    marginRight: 8,
  },

  name: {
    fontFamily: font.bold,
    fontSize: 14,
    color: colors.text,
  },

  qty: {
    fontFamily: font.regular,
    fontSize: 12,
    color: colors.muted,
    marginTop: 3,
  },

  confidence: {
    fontFamily: font.medium,
    fontSize: 11,
    color: colors.ok,
    marginTop: 3,
  },

  cond: {
    fontFamily: font.medium,
    fontSize: 11,
    marginTop: 3,
  },

  right: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
  },

  yoloBadge: {
    backgroundColor: '#E8F0FE',
    paddingHorizontal: 9,
    paddingVertical: 5,
    borderRadius: 8,
  },

  yoloText: {
    color: '#2457A7',
    fontFamily: font.bold,
    fontSize: 10,
  },
});
