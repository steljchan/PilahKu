
import { loadTensorflowModel } from 'react-native-fast-tflite';

import labelsData from '../../assets/models/labels.json';

import { preprocessImage } from './imagePreprocessing';
import { decodeYoloOutput } from './postprocessing';

const MODEL = require('../../assets/models/yolo.tflite');

const INPUT_SIZE = 640;
const INPUT_CHANNELS = 3;
const FLOAT32_BYTES = 4;

const EXPECTED_INPUT_BYTES =
  1 *
  INPUT_CHANNELS *
  INPUT_SIZE *
  INPUT_SIZE *
  FLOAT32_BYTES;

let modelPromise = null;
let itemCounter = 0;

// Memuat model YOLO TFLite
async function getModel() {
  if (!modelPromise) {
    modelPromise = loadTensorflowModel(MODEL, []);
  }

  try {
    return await modelPromise;
  } catch (error) {
    modelPromise = null;
    throw error;
  }
}

// Mengubah tensor menjadi ArrayBuffer yang tepat
function toArrayBuffer(tensor) {
  if (tensor instanceof ArrayBuffer) {
    return tensor;
  }

  if (ArrayBuffer.isView(tensor)) {
    return tensor.buffer.slice(
      tensor.byteOffset,
      tensor.byteOffset + tensor.byteLength
    );
  }

  throw new Error('Format tensor input tidak valid.');
}

async function runInference(model, inputBuffer) {
  if (typeof model.runSync === 'function') {
    try {
      return model.runSync([inputBuffer]);
    } catch (syncError) {
      console.warn(
        'Inferensi sinkron gagal, mencoba metode asinkron:',
        syncError?.message
      );
    }
  }

  let lastError = null;

  for (let attempt = 1; attempt <= 2; attempt++) {
    try {
      return await model.run([inputBuffer]);
    } catch (error) {
      lastError = error;
      console.warn(`Percobaan inferensi ${attempt} gagal:`, error?.message);

      if (attempt === 1) {
        await new Promise((resolve) => setTimeout(resolve, 150));
      }
    }
  }

  throw lastError;
}

// Fungsi utama deteksi foto
export async function detectPhoto(photo) {
  try {
    if (!photo?.uri) {
      throw new Error('Foto tidak ditemukan.');
    }

    console.log('========== YOLO SCAN ==========');

    // 1. Memuat model
    console.log('Memuat model YOLOv8 TFLite...');

    const model = await getModel();

    console.log('Model berhasil dimuat.');
    console.log('MODEL INPUT:', model.inputs);
    console.log('MODEL OUTPUT:', model.outputs);
    console.log('MODEL DELEGATES:', model.delegates);

    // 2. Preprocessing foto
    console.log('Memproses foto:', photo.uri);

    const imageInfo = await preprocessImage(photo.uri);

    if (!imageInfo?.tensor) {
      throw new Error('Preprocessing tidak menghasilkan tensor.');
    }

    // 3. Mengubah tensor menjadi ArrayBuffer
    const inputBuffer = toArrayBuffer(imageInfo.tensor);

    console.log('Ukuran input:', inputBuffer.byteLength);
    console.log('Ukuran input yang diharapkan:', EXPECTED_INPUT_BYTES);

    // Validasi ukuran input: [1, 3, 640, 640], float32
    if (inputBuffer.byteLength !== EXPECTED_INPUT_BYTES) {
      throw new Error(
        `Ukuran input tidak sesuai. ` +
        `Diterima: ${inputBuffer.byteLength} bytes, ` +
        `diharapkan: ${EXPECTED_INPUT_BYTES} bytes.`
      );
    }

    // 4. Inferensi YOLO
    console.log('Menjalankan inferensi YOLO...');

    const outputs = await runInference(model, inputBuffer);

    if (!outputs || !outputs[0]) {
      throw new Error('Model tidak menghasilkan output.');
    }

    console.log('Inferensi berhasil.');
    console.log('Ukuran output:', outputs[0].byteLength);

    // Output model: [1, 57, 8400], float32
    const expectedOutputBytes = 57 * 8400 * FLOAT32_BYTES;

    if (outputs[0].byteLength !== expectedOutputBytes) {
      throw new Error(
        `Ukuran output tidak sesuai. ` +
        `Diterima: ${outputs[0].byteLength} bytes, ` +
        `diharapkan: ${expectedOutputBytes} bytes.`
      );
    }

    // 5. Decode hasil YOLO
    const detections = decodeYoloOutput(
      outputs[0],
      labelsData,
      imageInfo
    );

    console.log('Jumlah deteksi:', detections.length);

    // 6. Kelompokkan objek dengan kelas yang sama
    const grouped = new Map();

    for (const detection of detections) {
      const key = detection.classId;

      if (!grouped.has(key)) {
        grouped.set(key, {
          id: `item-${++itemCounter}`,
          nama: detection.label,
          label: detection.label,
          kategori: null,
          jumlah: 0,
          confidence: 0,
          confidenceTotal: 0,
          photoId: photo.id,
          photoUri: photo.uri,
          detections: [],
        });
      }

      const item = grouped.get(key);

      item.jumlah += 1;
      item.confidenceTotal += detection.confidence;

      item.detections.push({
        confidence: detection.confidence,
        bbox: detection.bbox,
      });
    }

    // 7. Hitung rata-rata confidence setiap kelas
    const results = [...grouped.values()].map((item) => ({
      ...item,
      confidence: item.confidenceTotal / item.jumlah,
      confidenceTotal: undefined,
    }));

    console.log('Hasil akhir:', results);
    console.log('========== YOLO SELESAI ==========');

    return results;

  } catch (error) {
    console.error('========== YOLO ERROR ==========');
    console.error('Gagal melakukan scan:', error);
    console.error('Pesan:', error?.message);
    console.error('Stack:', error?.stack);

    throw error;
  }
}

// Pastikan aplikasi menggunakan model asli, bukan mock
export const MOCK_MODE = false;
