export const users = [
  {
    id: 1,
    username: 'admin',
    password: 'admin123',
    role: 'admin',
    name: '考务管理员',
    email: 'admin@example.com',
  },
  {
    id: 2,
    username: 'teacher',
    password: 'teacher123',
    role: 'teacher',
    name: '监考老师',
    email: 'teacher@example.com',
  },
];

export const initialExams = [
  {
    id: 'exam-1',
    name: '高等数学期末考试',
    subject: '数学',
    date: '2026-06-15',
    startTime: '09:00',
    endTime: '11:00',
    duration: 120,
    location: '教学楼A101',
    totalStudents: 50,
    sessions: [
      {
        id: 'session-1',
        examId: 'exam-1',
        teacherId: 2,
        teacherName: '监考老师',
        room: 'A101-01',
        studentCount: 25,
        status: 'scheduled',
      },
      {
        id: 'session-2',
        examId: 'exam-1',
        teacherId: null,
        teacherName: '待分配',
        room: 'A101-02',
        studentCount: 25,
        status: 'pending',
      },
    ],
    status: 'scheduled',
  },
  {
    id: 'exam-2',
    name: '大学物理期中考试',
    subject: '物理',
    date: '2026-06-16',
    startTime: '14:00',
    endTime: '15:30',
    duration: 90,
    location: '教学楼B201',
    totalStudents: 40,
    sessions: [
      {
        id: 'session-3',
        examId: 'exam-2',
        teacherId: 2,
        teacherName: '监考老师',
        room: 'B201-01',
        studentCount: 40,
        status: 'scheduled',
      },
    ],
    status: 'scheduled',
  },
];

export const getStorageKey = (userId, type) => {
  return `exam_proctor_${type}_${userId}`;
};
