// services/geminiService.ts

import { QuizQuestion, Flashcard, MangaPanelScript } from "../types";

// Archived prototype. Never bundle a provider credential into a web client.
const ai = {
  models: {
    async generateContent(_request: unknown): Promise<{text: string}> {
      throw new Error("The legacy AI prototype is disabled. Open the binary search lesson.");
    }
  }
};

const modelText = "gemini-2.5-flash";
const modelImage = "gemini-2.5-flash-image";

// --- Helper Functions ---

// Function to safely parse the JSON output from the AI
const parseJsonResponse = <T>(text: string): T => {
  try {
    // Remove Markdown code fences often included by the model
    const cleanJson = text.replace(/```json\s*|```/g, '').trim();
    return JSON.parse(cleanJson) as T;
  } catch (error) {
    console.error("Failed to parse AI JSON response:", text, error);
    throw new Error("AI response was not in the expected JSON format.");
  }
};

// --- Core Generation Functions ---

export const generateSummary = async (sourceText: string): Promise<string> => {
  const prompt = `Generate a concise, easy-to-digest summary of the following text. Use clear headings and bullet points for maximum readability. Content: """${sourceText}"""`;

  const response = await ai.models.generateContent({
    model: modelText,
    contents: prompt,
  });

  return response.text;
};

export const generateQuiz = async (sourceText: string): Promise<QuizQuestion[]> => {
  const prompt = `Generate a multiple-choice quiz with 5 questions based on the key information in the following content. Provide 4 options for each question. Content: """${sourceText}"""`;

  // Use JSON mode to ensure a parsable array of QuizQuestion is returned
  const schema = {
      type: "array",
      items: {
          type: "object",
          properties: {
              id: { type: "integer" },
              question: { type: "string" },
              options: { type: "array", items: { type: "string" } },
              correctAnswer: { type: "string", description: "The single correct option." }
          },
          required: ["id", "question", "options", "correctAnswer"]
      }
  };

  const response = await ai.models.generateContent({
    model: modelText,
    contents: prompt,
    config: {
        responseMimeType: "application/json",
        responseSchema: schema,
    }
  });

  return parseJsonResponse<QuizQuestion[]>(response.text);
};

// Manga Script and Image generation functions would follow a similar pattern
// ...
