import express from 'express';
import { GoogleGenAI } from '@google/genai';
import path from 'path';
import { fileURLToPath } from 'url';
import dotenv from 'dotenv';

// Load environment variables from .env.local or .env
dotenv.config({ path: '.env.local' });
dotenv.config();

const app = express();
app.use(express.json());

// Initialize Google Gen AI client
const ai = new GoogleGenAI();

// Structured output schema for the warm-up action plan
const actionPlanSchema = {
  type: 'OBJECT',
  properties: {
    analysis: {
      type: 'STRING',
      description: 'A 2-3 sentence strategic analysis of the bottlenecks faced by the company, explaining how branding/SEO/AI could help solve them.'
    },
    actionSteps: {
      type: 'ARRAY',
      items: { type: 'STRING' },
      description: 'Exactly 3 highly actionable, concrete warm-up preparation steps the founder should take before arriving at the mastermind.'
    },
    hotseatQuestion: {
      type: 'STRING',
      description: 'A high-status, sharp, personalized question tailored to their business bottlenecks that they can present to the panel hosts (Alekhya and Ravi) during the live hotseat audit.'
    }
  },
  required: ['analysis', 'actionSteps', 'hotseatQuestion']
};

app.post('/api/generate-action-plan', async (req: express.Request, res: express.Response) => {
  try {
    const { attendeeName, companyName, selectedProblems } = req.body;

    if (!companyName || !attendeeName || !selectedProblems || !Array.isArray(selectedProblems)) {
      res.status(400).json({ error: 'Missing required registration parameters.' });
      return;
    }

    const problemsListText = selectedProblems.join(', ');

    const prompt = `You are a world-class startup advisor, growth marketer, and AI consultant.
An attendee has registered for the "Brand & AI Accelerator Mastermind" on July 11th at Waltair Club, Vizag.
Here are their registration details:
- Name: ${attendeeName}
- Company: ${companyName}
- Submitted Challenges/Bottlenecks: ${problemsListText}

Generate a personalized "Warm-up Action Plan" to help them prepare. Maintain a high-status, direct, encouraging, and highly professional tone. Focus on practical growth tactics, modern personal branding engines, and generative AI automation.`;

    const response = await ai.models.generateContent({
      model: 'gemini-2.5-flash',
      contents: prompt,
      config: {
        responseMimeType: 'application/json',
        responseSchema: actionPlanSchema,
        systemInstruction: 'You are the automated mastermind director for the Brand & AI Accelerator. Your goal is to analyze delegate registrations and return a structured JSON action plan.'
      }
    });

    if (!response.text) {
      throw new Error('Gemini API returned an empty response.');
    }

    const actionPlan = JSON.parse(response.text);
    res.json(actionPlan);
  } catch (error: any) {
    console.error('Gemini Generation Error:', error);
    res.status(500).json({ 
      error: 'Failed to generate warm-up action plan.', 
      details: error.message || error 
    });
  }
});

// Serve Vite frontend in production mode
const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

if (process.env.NODE_ENV === 'production') {
  app.use(express.static(path.join(__dirname, 'dist')));
  app.get('*', (req, res) => {
    res.sendFile(path.join(__dirname, 'dist', 'index.html'));
  });
}

const PORT = process.env.PORT || 3001;
app.listen(PORT, () => {
  console.log(`[Server] Express running in ${process.env.NODE_ENV || 'development'} mode on port ${PORT}`);
});
