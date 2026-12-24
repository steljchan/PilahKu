const MODEL_SIZE = 640;
const NUM_CLASSES = 53;
const NUM_CANDIDATES = 8400;

export const CONFIDENCE_THRESHOLD = 0.40;
export const IOU_THRESHOLD = 0.45;

function calculateIoU(a, b) {
  const x1 = Math.max(a.x1, b.x1);
  const y1 = Math.max(a.y1, b.y1);
  const x2 = Math.min(a.x2, b.x2);
  const y2 = Math.min(a.y2, b.y2);

  const intersection =
    Math.max(0, x2 - x1) *
    Math.max(0, y2 - y1);

  const areaA = (a.x2 - a.x1) * (a.y2 - a.y1);
  const areaB = (b.x2 - b.x1) * (b.y2 - b.y1);

  const union = areaA + areaB - intersection;

  return union > 0 ? intersection / union : 0;
}

function nms(detections) {
  const result = [];

  const classIds = [...new Set(
    detections.map((d) => d.classId)
  )];

  for (const classId of classIds) {
    const candidates = detections
      .filter((d) => d.classId === classId)
      .sort((a, b) => b.confidence - a.confidence);

    while (candidates.length > 0) {
      const best = candidates.shift();
      result.push(best);

      for (let i = candidates.length - 1; i >= 0; i--) {
        if (calculateIoU(best, candidates[i]) > IOU_THRESHOLD) {
          candidates.splice(i, 1);
        }
      }
    }
  }

  return result;
}

export function decodeYoloOutput(
  outputBuffer,
  labels,
  imageInfo
) {
  const output = new Float32Array(outputBuffer);

  // 4 koordinat + 53 kelas = 57 baris
  const expectedLength =
    (4 + NUM_CLASSES) * NUM_CANDIDATES;

  if (output.length !== expectedLength) {
    throw new Error(
      `Output YOLO tidak sesuai. Ditemukan ${output.length}, diharapkan ${expectedLength}.`
    );
  }

  if (labels.length !== NUM_CLASSES) {
    throw new Error(
      `Jumlah label tidak sesuai: ${labels.length}, diharapkan ${NUM_CLASSES}.`
    );
  }

  const detections = [];
  const plane = NUM_CANDIDATES;

  for (let i = 0; i < NUM_CANDIDATES; i++) {
    let bestClass = -1;
    let bestScore = 0;

    for (let c = 0; c < NUM_CLASSES; c++) {
      const score = output[(4 + c) * plane + i];

      if (score > bestScore) {
        bestScore = score;
        bestClass = c;
      }
    }

    if (bestScore < CONFIDENCE_THRESHOLD) {
      continue;
    }

    // Koordinat model bernilai 0-1, ubah ke piksel 640
    const cx = output[i] * MODEL_SIZE;
    const cy = output[plane + i] * MODEL_SIZE;
    const w = output[2 * plane + i] * MODEL_SIZE;
    const h = output[3 * plane + i] * MODEL_SIZE;

    detections.push({
      classId: bestClass,
      label: labels[bestClass],
      confidence: bestScore,
      x1: cx - w / 2,
      y1: cy - h / 2,
      x2: cx + w / 2,
      y2: cy + h / 2,
    });
  }

  const filtered = nms(detections);

  const {
    scale,
    offsetX,
    offsetY,
    originalWidth,
    originalHeight,
  } = imageInfo;

  return filtered.map((d) => {
    // Mengembalikan koordinat ke ukuran foto asli
    const left = Math.max(0, (d.x1 - offsetX) / scale);
    const top = Math.max(0, (d.y1 - offsetY) / scale);
    const right = Math.min(originalWidth, (d.x2 - offsetX) / scale);
    const bottom = Math.min(originalHeight, (d.y2 - offsetY) / scale);

    return {
      ...d,
      bbox: {
        x: left,
        y: top,
        width: Math.max(0, right - left),
        height: Math.max(0, bottom - top),
      },
    };
  }).filter((d) => d.bbox.width > 0 && d.bbox.height > 0);
}