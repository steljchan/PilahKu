import { View, Text, Pressable, StyleSheet } from 'react-native';
import { colors, font, radius } from '../theme';

// Tombol sejajar satu baris dan sama lebar, seperti di mockup
export default function ChoiceGroup({ options, value, onChange }) {
  const compact = options.length > 2;
  return (
    <View style={styles.row}>
      {options.map((opt) => {
        const active = value === opt;
        return (
          <Pressable
            key={opt}
            onPress={() => onChange(opt)}
            style={[styles.btn, active && styles.btnActive]}
          >
            <Text
              numberOfLines={1}
              style={[styles.txt, compact && styles.txtCompact, active && styles.txtActive]}
            >
              {opt}
            </Text>
          </Pressable>
        );
      })}
    </View>
  );
}

const styles = StyleSheet.create({
  row: { flexDirection: 'row', gap: 10 },
  btn: {
    flex: 1,
    paddingVertical: 11,
    paddingHorizontal: 6,
    borderRadius: radius.md,
    borderWidth: 1,
    borderColor: colors.border,
    backgroundColor: colors.white,
    alignItems: 'center',
    justifyContent: 'center',
  },
  btnActive: { backgroundColor: colors.green, borderColor: colors.green },
  txt: { fontFamily: font.medium, fontSize: 13, color: colors.ink },
  txtCompact: { fontSize: 11 },
  txtActive: { color: colors.white },
});