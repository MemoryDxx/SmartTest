import { useState, useEffect } from 'react';
import { initialExams } from '../data/mockData';

export function useExams() {
  const [exams, setExams] = useState([]);

  useEffect(() => {
    const storedExams = localStorage.getItem('exams');
    if (storedExams) {
      setExams(JSON.parse(storedExams));
    } else {
      setExams(initialExams);
      localStorage.setItem('exams', JSON.stringify(initialExams));
    }
  }, []);

  const addExam = (exam) => {
    const newExam = {
      ...exam,
      id: `exam-${Date.now()}`,
      sessions: [],
      status: 'scheduled',
    };
    const updatedExams = [...exams, newExam];
    setExams(updatedExams);
    localStorage.setItem('exams', JSON.stringify(updatedExams));
    return newExam;
  };

  const updateExam = (examId, updates) => {
    const updatedExams = exams.map((exam) =>
      exam.id === examId ? { ...exam, ...updates } : exam
    );
    setExams(updatedExams);
    localStorage.setItem('exams', JSON.stringify(updatedExams));
  };

  const deleteExam = (examId) => {
    const updatedExams = exams.filter((exam) => exam.id !== examId);
    setExams(updatedExams);
    localStorage.setItem('exams', JSON.stringify(updatedExams));
  };

  const addSession = (examId, session) => {
    const newSession = {
      ...session,
      id: `session-${Date.now()}`,
      examId,
      status: 'pending',
    };
    const updatedExams = exams.map((exam) => {
      if (exam.id === examId) {
        return {
          ...exam,
          sessions: [...exam.sessions, newSession],
        };
      }
      return exam;
    });
    setExams(updatedExams);
    localStorage.setItem('exams', JSON.stringify(updatedExams));
    return newSession;
  };

  const updateSession = (examId, sessionId, updates) => {
    const updatedExams = exams.map((exam) => {
      if (exam.id === examId) {
        return {
          ...exam,
          sessions: exam.sessions.map((session) =>
            session.id === sessionId ? { ...session, ...updates } : session
          ),
        };
      }
      return exam;
    });
    setExams(updatedExams);
    localStorage.setItem('exams', JSON.stringify(updatedExams));
  };

  const assignTeacher = (examId, sessionId, teacherId, teacherName) => {
    updateSession(examId, sessionId, {
      teacherId,
      teacherName,
      status: 'scheduled',
    });
  };

  return {
    exams,
    addExam,
    updateExam,
    deleteExam,
    addSession,
    updateSession,
    assignTeacher,
  };
}
