export type Quadrant = 1 | 2 | 3 | 4;

export interface FlashcardData {
  id: string;
  quadrant: Quadrant;
  angleRange: string;
  functions: {
    sin: 'positive' | 'negative';
    cos: 'positive' | 'negative';
    tan: 'positive' | 'negative';
  };
  explanation: string;
  mnemonic?: string;
}

export interface Question {
  id: string;
  text: string;
  options: string[];
  correctAnswer: number;
  explanation: string;
}
