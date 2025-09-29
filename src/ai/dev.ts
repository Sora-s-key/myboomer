import { config } from 'dotenv';
config();

import '@/ai/flows/summarize-user-profile-social-score.ts';
import '@/ai/flows/generate-profile-interests.ts';
import '@/ai/flows/generate-topic-of-day.ts';