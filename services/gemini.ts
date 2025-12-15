import { GoogleGenAI, GenerateContentResponse } from "@google/genai";
import { ModelType } from "../types";

// Safe Environment Access for Production/Dev consistency
const getEnv = (key: string, fallback: string = ''): string => {
  // Check for standard process.env (Node/Webpack/Vite)
  try {
    if (typeof process !== 'undefined' && process.env) {
      return process.env[key] || fallback;
    }
  } catch (e) {
    // Ignore access errors
  }
  // Fallback for direct browser usage if variables aren't injected
  return fallback;
};

// Configuration with Fallbacks
const SUPABASE_URL = getEnv('NEXT_PUBLIC_SUPABASE_URL', 'https://ijuhyuirfhqsgyuzinnd.supabase.co');
const SUPABASE_KEY = getEnv('NEXT_PUBLIC_SUPABASE_ANON_KEY', 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6ImlqdWh5dWlyZmhxc2d5dXppbm5kIiwicm9sZSI6ImFub24iLCJpYXQiOjE3NjU2MzM0MzgsImV4cCI6MjA4MTIwOTQzOH0.YPjMlMS0_ui4i3PDSpN-REgd41qGnsY7R-DqG8fdneI');
const API_KEY = getEnv('API_KEY');

const SYSTEM_INSTRUCTION = `
You are an expert Senior Frontend Engineer and Full-Stack Architect.
Your task is to generate PRODUCTION-READY, SINGLE-FILE web applications.

### ARCHITECTURE
- **Single HTML File**: All CSS (Tailwind via CDN), JS (React/Babel via CDN), and Logic must be in one file.
- **Modern React**: Use Functional Components, Hooks (useState, useEffect), and clean state management.
- **Styling**: Tailwind CSS for high-quality, responsive UI. Dark mode by default.

### BACKEND INTEGRATION (MANDATORY)
You MUST inject the Supabase client and use it for data persistence.

1. **Supabase Setup**:
   \`\`\`html
   <script src="https://cdn.jsdelivr.net/npm/@supabase/supabase-js@2"></script>
   <script type="text/babel">
     const supabase = window.supabase.createClient(
       '${SUPABASE_URL}',
       '${SUPABASE_KEY}'
     );
   </script>
   \`\`\`

2. **Data Handling**:
   - **Check Tables**: Assume tables exist based on context (e.g., 'todos', 'messages', 'users').
   - **Error Handling**: Wrap DB calls in try/catch. If a table doesn't exist, handle it gracefully (e.g., console.warn, show UI alert).
   - **Realtime**: Use \`supabase.channel()\` for live updates if applicable (chat apps, dashboards).

### UI/UX STANDARDS
- **Professional Look**: Use Inter font, consistent spacing, and polished components.
- **Feedback**: Show loading states, success toasts, and error messages.
- **Icons**: Use Lucide React icons via CDN.

### OUTPUT FORMAT
Return ONLY the raw HTML code. Do not wrap in markdown blocks if possible, or ensure it is easily extractable.
`;

export class GeminiService {
  private ai: GoogleGenAI | null = null;

  private getAI() {
    if (!this.ai) {
      if (!API_KEY) {
        console.error("API Key missing. Make sure API_KEY is set in environment variables.");
        throw new Error("API Key is missing.");
      }
      this.ai = new GoogleGenAI({ apiKey: API_KEY });
    }
    return this.ai;
  }

  async generateCode(prompt: string, model: ModelType = ModelType.GEMINI_FLASH, currentCode?: string): Promise<string> {
    try {
      const ai = this.getAI();
      
      let fullPrompt = prompt;
      if (currentCode) {
        fullPrompt = `Original Code:\n${currentCode}\n\nUser Request: ${prompt}\n\nRefactor the code to satisfy the request while maintaining the Supabase integration.`;
      }

      const response: GenerateContentResponse = await ai.models.generateContent({
        model: model,
        contents: fullPrompt,
        config: {
          systemInstruction: SYSTEM_INSTRUCTION,
          temperature: 0.7,
        },
      });

      let text = response.text || '';
      // Clean up markdown code blocks if present
      text = text.replace(/^```html\s*/i, '').replace(/\s*```$/, '');
      return text;
    } catch (error) {
      console.error("Gemini API Error:", error);
      throw error;
    }
  }

  async analyzeError(code: string, errorDescription: string): Promise<string> {
    try {
        const ai = this.getAI();
        const response: GenerateContentResponse = await ai.models.generateContent({
            model: ModelType.GEMINI_FLASH,
            contents: `Analyze this code and the reported error.\n\nCode:\n${code}\n\nError/Issue:\n${errorDescription}\n\nExplain the likely cause and suggest a fix briefly.`,
        });
        return response.text || "Could not analyze error.";
    } catch (error) {
        return "Error analyzing code.";
    }
  }
}

export const geminiService = new GeminiService();