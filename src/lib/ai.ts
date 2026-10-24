// src/lib/ai.ts
import { google } from '@ai-sdk/google';

// We use Gemini 2.5 Flash for its speed and generous free tier.
// The SDK will automatically read the GOOGLE_GENERATIVE_AI_API_KEY from your environment variables.
export const model = google('gemini-2.5-flash');
