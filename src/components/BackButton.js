import { Pressable, StyleSheet } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { useRouter } from 'expo-router';
import { colors } from '../theme';

export default function BackButton({ to }) {
  const router = useRouter();
  const onPress = () => {
    if (to) router.replace(to);
    else if (router.canGoBack()) router.back();
  };
  return (
    <Pressable onPress={onPress} style={styles.btn} hitSlop={8}>
      <Ionicons name="chevron-back" size={16} color={colors.white} />
    </Pressable>
  );
}

const styles = StyleSheet.create({
  btn: {
    width: 26,
    height: 26,
    borderRadius: 13,
    backgroundColor: colors.green,
    alignItems: 'center',
    justifyContent: 'center',
  },
});