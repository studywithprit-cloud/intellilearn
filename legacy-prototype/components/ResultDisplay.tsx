// components/ResultDisplay.tsx
import React, { useState } from 'react';
import { GeneratedContent } from '../types';

interface ResultDisplayProps {
  content: GeneratedContent;
}

type Tab = 'Summary' | 'Quiz' | 'Flashcards' | 'Manga';

const ResultDisplay: React.FC<ResultDisplayProps> = ({ content }) => {
  const [activeTab, setActiveTab] = useState<Tab>('Summary');

  // Helper function to render the content for the selected tab
  const renderContent = () => {
    switch (activeTab) {
      case 'Summary':
        return (
          <div className="prose max-w-none p-4">
            {/* The summary will be raw text with markdown, so we use dangerouslySetInnerHTML */}
            <h2 className="text-2xl font-semibold mb-3">Summary</h2>
            <div dangerouslySetInnerHTML={{ __html: content.summary || "Summary not yet generated." }} />
          </div>
        );
      case 'Quiz':
        // Placeholder: Will render the Quiz.tsx component
        return <div>{/* <Quiz questions={content.quiz} /> */} Quiz Questions: {content.quiz.length}</div>;
      case 'Flashcards':
        // Placeholder: Will render the FlashcardViewer.tsx component
        return <div>Flashcards: {content.flashcards.length}</div>;
      case 'Manga':
        // Placeholder: Will render the MangaViewer.tsx component
        return <div>Manga Panels: {content.mangaScript.length}</div>;
      default:
        return null;
    }
  };

  const tabs: Tab[] = ['Summary', 'Quiz', 'Flashcards', 'Manga'];

  return (
    <div className="mt-6 bg-white border border-slate-200 rounded-lg shadow-lg">
      <div className="flex border-b border-slate-200">
        {tabs.map((tab) => (
          <button
            key={tab}
            onClick={() => setActiveTab(tab)}
            className={`py-3 px-4 text-sm font-medium transition-colors duration-150 ${
              activeTab === tab
                ? 'border-b-2 border-sky-600 text-sky-700'
                : 'text-slate-500 hover:bg-slate-50'
            }`}
          >
            {tab}
          </button>
        ))}
      </div>
      <div className="p-4">
        {renderContent()}
      </div>
    </div>
  );
};

export default ResultDisplay;