import { FlashcardData, Question } from './types';

export const FLASHCARDS: FlashcardData[] = [
  {
    id: 'q1',
    quadrant: 1,
    angleRange: '0° - 90°',
    functions: { sin: 'positive', cos: 'positive', tan: 'positive' },
    explanation: 'Di Kuadran I, semua nilai fungsi trigonometri (Sin, Cos, Tan) bernilai POSITIF.',
    mnemonic: 'SEMUA'
  },
  {
    id: 'q2',
    quadrant: 2,
    angleRange: '90° - 180°',
    functions: { sin: 'positive', cos: 'negative', tan: 'negative' },
    explanation: 'Di Kuadran II, hanya SIN (dan cosecan) yang bernilai POSITIF.',
    mnemonic: 'SINDIKAT'
  },
  {
    id: 'q3',
    quadrant: 3,
    angleRange: '180° - 270°',
    functions: { sin: 'negative', cos: 'negative', tan: 'positive' },
    explanation: 'Di Kuadran III, hanya TAN (dan cotangen) yang bernilai POSITIF.',
    mnemonic: 'TANGANNYA'
  },
  {
    id: 'q4',
    quadrant: 4,
    angleRange: '270° - 360°',
    functions: { sin: 'negative', cos: 'positive', tan: 'negative' },
    explanation: 'Di Kuadran IV, hanya COS (dan secan) yang bernilai POSITIF.',
    mnemonic: 'KOSONG'
  }
];

export const QUESTIONS: Question[] = [
  {
    id: '1',
    text: 'Nilai Sin 120° berada di kuadran berapa?',
    options: ['Kuadran I', 'Kuadran II', 'Kuadran III', 'Kuadran IV'],
    correctAnswer: 1,
    explanation: '120° berada di antara 90° dan 180°, maka ia berada di Kuadran II.'
  },
  {
    id: '2',
    text: 'Manakah fungsi yang bernilai positif di Kuadran III?',
    options: ['Sin saja', 'Cos saja', 'Tan saja', 'Semua positif'],
    correctAnswer: 2,
    explanation: 'Di Kuadran III (180°-270°), hanya Tan dan Cotangen yang positif.'
  },
  {
    id: '3',
    text: 'Jika Cos x bernilai positif dan Sin x bernilai negatif, maka x berada di kuadran...',
    options: ['Kuadran I', 'Kuadran II', 'Kuadran III', 'Kuadran IV'],
    correctAnswer: 3,
    explanation: 'Cos positif dan Sin negatif hanya terjadi di Kuadran IV.'
  },
  {
    id: '4',
    text: 'Berapakah batas sudut untuk Kuadran I?',
    options: ['0° - 90°', '90° - 180°', '180° - 270°', '270° - 360°'],
    correctAnswer: 0,
    explanation: 'Kuadran I dimulai dari 0° sampai 90°.'
  }
];
