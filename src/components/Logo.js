import { Image } from 'react-native';

export default function Logo({ size = 1 }) {
  return (
    <Image
      source={require('../../assets/images/logo.png')}
      style={{ width: 160 * size, height: 160 * size }}
      resizeMode="contain"
    />
  );
}