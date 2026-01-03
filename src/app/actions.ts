'use server';

import { generateCyberpunkWord } from '@/ai/flows/generate-cyberpunk-words';

export async function getNewWord(difficulty: number): Promise<string> {
  let theme = 'a standard cyberpunk term';
  if (difficulty > 5 && difficulty <= 10) {
    theme = 'a longer or more complex cyberpunk term';
  } else if (difficulty > 10) {
    theme = 'an obscure or highly technical piece of cyberpunk jargon';
  }

  try {
    const result = await generateCyberpunkWord({ theme });
    return result.word;
  } catch (error) {
    console.error('Error generating cyberpunk word:', error);
    // Fallback words in case of AI failure
    const fallbackWords = ['neomancer', 'data-heist', 'chroma', 'neuro-link', 'synth-soul', 'grid-runner', 'cryo-sleep', 'bio-aug', 'glitch-witch', 'techno-pagan'];
    return fallbackWords[Math.floor(Math.random() * fallbackWords.length)];
  }
}
