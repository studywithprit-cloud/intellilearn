// App.tsx
import React, { useState, useEffect } from 'react';
import { Course, Chapter, AppView, GeneratedContent } from './types';
// Import component views (you will create these later)
// import Dashboard from './components/Dashboard'; 
// import CourseView from './components/CourseView';
// import ChapterView from './components/ChapterView';

const LOCAL_STORAGE_KEY = 'intellilearn_courses';

// Helper to load data from localStorage
const loadCourses = (): Course[] => {
  const data = localStorage.getItem(LOCAL_STORAGE_KEY);
  return data ? JSON.parse(data) : [];
};

const App: React.FC = () => {
  const [courses, setCourses] = useState<Course[]>(loadCourses);
  const [currentView, setCurrentView] = useState<AppView>('DASHBOARD');
  const [selectedCourseId, setSelectedCourseId] = useState<string | null>(null);
  const [selectedChapterId, setSelectedChapterId] = useState<string | null>(null);

  // Effect to save state to localStorage whenever courses change
  useEffect(() => {
    localStorage.setItem(LOCAL_STORAGE_KEY, JSON.stringify(courses));
  }, [courses]);

  // --- Example Handlers (You will implement the full logic) ---
  
  const handleCreateCourse = (title: string) => {
    const newCourse: Course = {
      id: Date.now().toString(),
      title,
      chapters: [],
    };
    setCourses([...courses, newCourse]);
  };

  const navigateToChapter = (courseId: string, chapterId: string) => {
    setSelectedCourseId(courseId);
    setSelectedChapterId(chapterId);
    setCurrentView('CHAPTER');
  };

  // --- Main Render Logic (Simple Router) ---

  const renderView = () => {
    if (currentView === 'DASHBOARD') {
      return (
        <div className="p-8">
          <h1 className="text-3xl font-bold">Dashboard</h1>
          <button onClick={() => handleCreateCourse("New Course " + (courses.length + 1))}>
             Create Sample Course
          </button>
          <p className="mt-4">Total Courses: {courses.length}</p>
          {/* In the final app, this is where you render the Dashboard component */}
        </div>
      );
    }
    // ... logic for 'COURSE' and 'CHAPTER' views would go here ...
    return <div>View Not Found</div>;
  };

  return (
    <div className="min-h-screen bg-slate-50">
      <header className="bg-sky-700 text-white p-4">
        <h1 className="text-xl cursor-pointer" onClick={() => setCurrentView('DASHBOARD')}>
          IntelliLearn
        </h1>
      </header>
      {renderView()}
    </div>
  );
};

export default App;