import { View, Text, StyleSheet } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { colors, font, radius } from '../theme';

export default function TimbangTip() {
  return (
    <View style={styles.tip}>
      <Ionicons name="scale-outline" size={18} color={colors.brand} />
      <Text style={styles.txt}>
        Tips: coba timbang sendiri dengan timbangan dapur sebelum disetor, supaya perkiraan nilainya lebih tepat.
      </Text>
    </View>
  );
}

const styles = StyleSheet.create({
  tip: {
    flexDirection: 'row',
    gap: 8,
    alignItems: 'flex-start',
    backgroundColor: colors.tabActive,
    borderRadius: radius.sm,
    padding: 10,
  },
  txt: { flex: 1, fontFamily: font.regular, fontSize: 12, color: colors.brand, lineHeight: 18 },
});
