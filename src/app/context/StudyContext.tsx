import React, { createContext, useContext, useState, useEffect, ReactNode } from 'react';

export interface Subject {
  id: string;
  name: string;
  examDate: Date;
  difficulty: 'Easy' | 'Medium' | 'Hard';
  totalHoursRequired: number;
  completedHours: number;
  dailySchedule: DailySession[];
}

export interface DailySession {
  date: Date;
  hours: number;
  completed: boolean;
}

interface StudyContextType {
  subjects: Subject[];
  addSubject: (subject: Omit<Subject, 'id' | 'completedHours' | 'dailySchedule'>) => void;
  updateProgress: (subjectId: string, hours: number) => void;
  deleteSubject: (subjectId: string) => void;
  getOverallProgress: () => number;
}

const StudyContext = createContext<StudyContextType | undefined>(undefined);

// Smart algorithm to generate daily study schedule
const generateDailySchedule = (
  examDate: Date,
  totalHours: number,
  difficulty: string
): DailySession[] => {
  const today = new Date();
  today.setHours(0, 0, 0, 0);
  const exam = new Date(examDate);
  exam.setHours(0, 0, 0, 0);
  
  const daysUntilExam = Math.max(1, Math.ceil((exam.getTime() - today.getTime()) / (1000 * 60 * 60 * 24)));
  
  // Adjust hours based on difficulty
  const difficultyMultiplier = difficulty === 'Hard' ? 1.2 : difficulty === 'Medium' ? 1.0 : 0.8;
  const adjustedHours = totalHours * difficultyMultiplier;
  
  // Calculate hours per day, with diminishing returns closer to exam
  const schedule: DailySession[] = [];
  let remainingHours = adjustedHours;
  
  for (let i = 0; i < daysUntilExam; i++) {
    const currentDate = new Date(today);
    currentDate.setDate(today.getDate() + i);
    
    // Distribute hours with more intensity closer to exam
    const daysLeft = daysUntilExam - i;
    const intensityFactor = Math.max(0.5, 1 - (daysLeft / daysUntilExam) * 0.5);
    
    let dailyHours = (remainingHours / daysLeft) * intensityFactor;
    dailyHours = Math.min(4, Math.max(0.5, dailyHours)); // Cap between 0.5 and 4 hours
    dailyHours = Math.round(dailyHours * 2) / 2; // Round to nearest 0.5
    
    if (remainingHours > 0) {
      schedule.push({
        date: currentDate,
        hours: Math.min(dailyHours, remainingHours),
        completed: false,
      });
      
      remainingHours -= dailyHours;
    }
  }
  
  return schedule;
};

export const StudyProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
  const [subjects, setSubjects] = useState<Subject[]>(() => {
    const saved = localStorage.getItem('studyPlannerSubjects');
    if (saved) {
      const parsed = JSON.parse(saved);
      return parsed.map((subject: Subject) => ({
        ...subject,
        examDate: new Date(subject.examDate),
        dailySchedule: subject.dailySchedule.map((session: DailySession) => ({
          ...session,
          date: new Date(session.date),
        })),
      }));
    }
    return [];
  });

  useEffect(() => {
    localStorage.setItem('studyPlannerSubjects', JSON.stringify(subjects));
  }, [subjects]);

  const addSubject = (subjectData: Omit<Subject, 'id' | 'completedHours' | 'dailySchedule'>) => {
    const newSubject: Subject = {
      ...subjectData,
      id: Date.now().toString(),
      completedHours: 0,
      dailySchedule: generateDailySchedule(
        subjectData.examDate,
        subjectData.totalHoursRequired,
        subjectData.difficulty
      ),
    };
    
    setSubjects((prev) => [...prev, newSubject]);
  };

  const updateProgress = (subjectId: string, hours: number) => {
    setSubjects((prev) =>
      prev.map((subject) => {
        if (subject.id === subjectId) {
          const newCompletedHours = Math.min(
            subject.totalHoursRequired,
            subject.completedHours + hours
          );
          return { ...subject, completedHours: newCompletedHours };
        }
        return subject;
      })
    );
  };

  const deleteSubject = (subjectId: string) => {
    setSubjects((prev) => prev.filter((subject) => subject.id !== subjectId));
  };

  const getOverallProgress = () => {
    if (subjects.length === 0) return 0;
    
    const totalRequired = subjects.reduce((sum, s) => sum + s.totalHoursRequired, 0);
    const totalCompleted = subjects.reduce((sum, s) => sum + s.completedHours, 0);
    
    return totalRequired > 0 ? Math.round((totalCompleted / totalRequired) * 100) : 0;
  };

  return (
    <StudyContext.Provider
      value={{
        subjects,
        addSubject,
        updateProgress,
        deleteSubject,
        getOverallProgress,
      }}
    >
      {children}
    </StudyContext.Provider>
  );
};

export const useStudy = () => {
  const context = useContext(StudyContext);
  if (context === undefined) {
    throw new Error('useStudy must be used within a StudyProvider');
  }
  return context;
};
