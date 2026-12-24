import { manipulateAsync, SaveFormat } from 'expo-image-manipulator';
import jpeg from 'jpeg-js';
import { toByteArray } from 'base64-js';

const SIZE = 640;

export async function preprocessImage(uri) {
  // Menghasilkan JPEG base64 dari foto
  const result = await manipulateAsync(
    uri,
    [],
    {
      compress: 0.95,
      format: SaveFormat.JPEG,
      base64: true,
    }
  );

  if (!result.base64) {
    throw new Error('Gagal membaca data foto.');
  }

  const jpegBytes = toByteArray(result.base64);

  const decoded = jpeg.decode(
    jpegBytes,
    { useTArray: true }
  );

  const { width, height, data } = decoded;

  // Letterbox: mempertahankan rasio gambar dan mengisi padding 114
  const scale = Math.min(SIZE / width, SIZE / height);

  const resizedWidth = Math.round(width * scale);
  const resizedHeight = Math.round(height * scale);

  const offsetX = Math.floor((SIZE - resizedWidth) / 2);
  const offsetY = Math.floor((SIZE - resizedHeight) / 2);

  // YOLO input: [1, 640, 640, 3]
  const tensor = new Float32Array(SIZE * SIZE * 3);

  tensor.fill(114 / 255);

  for (let y = 0; y < resizedHeight; y++) {
    for (let x = 0; x < resizedWidth; x++) {
      const sourceX = Math.min(
        width - 1,
        Math.floor(x / scale)
      );

      const sourceY = Math.min(
        height - 1,
        Math.floor(y / scale)
      );

      const sourceIndex =
        (sourceY * width + sourceX) * 4;

      const targetIndex =
        ((y + offsetY) * SIZE + (x + offsetX)) * 3;

      tensor[targetIndex] = data[sourceIndex] / 255;
      tensor[targetIndex + 1] = data[sourceIndex + 1] / 255;
      tensor[targetIndex + 2] = data[sourceIndex + 2] / 255;
    }
  }

  return {
    tensor,
    originalWidth: width,
    originalHeight: height,
    scale,
    offsetX,
    offsetY,
  };
}