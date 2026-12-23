// types.ts

export type Course = {
  id: string;
  title: string;
  chapters: Chapter[];
};

export type Chapter = {
  id: string;
  title: string;
  sourceText: string; // Extracted content from PDF/TXT/Image
  generatedContent: GeneratedContent;
};

// Defines the data structure for all AI-generated content
export type GeneratedContent = {
  summary: string;
  quiz: QuizQuestion[];
  flashcards: Flashcard[];
  mangaScript: MangaPanelScript[];
};

export type QuizQuestion = {
  id: number;
  question: string;
  options: string[];
  correctAnswer: string;
};

export type Flashcard = {
  id: number;
  term: string;
  definition: string;
};

export type MangaPanelScript = {
  panel: number;
  sceneDescription: string;
  dialogue: string;
  imageURL?: string; // Will hold the URL after image generation
};

export type AppView = 'DASHBOARD' | 'COURSE' | 'CHAPTER';