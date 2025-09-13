import { genkit } from 'genkit';
import { googleAI } from '@genkit-ai/googleai';

const plugins = [] as unknown[];

if (process.env.GEMINI_API_KEY && process.env.GEMINI_API_KEY !== 'YOUR_API_KEY_HERE') {
  plugins.push(googleAI({ apiKey: process.env.GEMINI_API_KEY }));
} else {
  console.warn(
    '\n\n💡 Genkit AI features are disabled. To enable them, add your Gemini API Key to the .env file.\n' +
      '➡️  Get a key at: https://aistudio.google.com/app/apikey\n'
  );
}

export const ai = genkit({
  plugins: plugins as any,
  model: 'googleai/gemini-2.5-pro-preview',
});
