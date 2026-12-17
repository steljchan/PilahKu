import { View, Text, StyleSheet } from 'react-native';
import BackButton from './BackButton';
import { colors, font } from '../theme';

export default function ScreenHeader({ title, backTo, right }) {
  return (
    <View style={styles.row}>
      <BackButton to={backTo} />
      <Text style={styles.title} numberOfLines={1}>
        {title}
      </Text>
      {right ?? <View style={{ width: 26 }} />}
    </View>
  );
}

const styles = StyleSheet.create({
  row: { flexDirection: 'row', alignItems: 'center', gap: 12, paddingVertical: 14 },
  title: { flex: 1, fontFamily: font.semibold, fontSize: 18, color: colors.ink },
});
