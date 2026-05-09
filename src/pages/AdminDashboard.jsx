import { useState } from 'react';
import { useAuth } from '../hooks/useAuth';
import { useExams } from '../hooks/useExams';
import MessagePanel from '../components/MessagePanel';
import { 
  BookOpen, 
  Plus, 
  Calendar, 
  Clock, 
  Users, 
  MapPin,
  LogOut,
  ChevronRight,
  X,
  Check
} from 'lucide-react';

export default function AdminDashboard() {
  const { user, logout } = useAuth();
  const { exams, addExam, addSession, assignTeacher } = useExams();
  const [showAddExam, setShowAddExam] = useState(false);
  const [showAddSession, setShowAddSession] = useState(null);
  const [showMessages, setShowMessages] = useState(false);

  const [newExam, setNewExam] = useState({
    name: '',
    subject: '',
    date: '',
    startTime: '',
    endTime: '',
    duration: 120,
    location: '',
    totalStudents: 50,
  });

  const [newSession, setNewSession] = useState({
    room: '',
    studentCount: 50,
  });

  const handleAddExam = (e) => {
    e.preventDefault();
    addExam(newExam);
    setNewExam({
      name: '',
      subject: '',
      date: '',
      startTime: '',
      endTime: '',
      duration: 120,
      location: '',
      totalStudents: 50,
    });
    setShowAddExam(false);
  };

  const handleAddSession = (examId) => {
    addSession(examId, newSession);
    setNewSession({ room: '', studentCount: 50 });
    setShowAddSession(null);
  };

  return (
    <div className="min-h-screen bg-gray-100">
      <header className="bg-white shadow-sm border-b border-gray-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
          <div className="flex justify-between items-center">
            <div className="flex items-center space-x-4">
              <div className="flex items-center space-x-2">
                <BookOpen className="w-8 h-8 text-blue-600" />
                <h1 className="text-2xl font-bold text-gray-900">考务管理</h1>
              </div>
              <span className="px-3 py-1 bg-blue-100 text-blue-800 rounded-full text-sm font-medium">
                考务管理员
              </span>
            </div>
            <div className="flex items-center space-x-4">
              <button
                onClick={() => setShowMessages(!showMessages)}
                className="relative p-2 text-gray-600 hover:text-blue-600 transition-colors"
              >
                <MessagePanel userId={user.id} userName={user.name} />
              </button>
              <div className="flex items-center space-x-2">
                <div className="text-right">
                  <p className="text-sm font-medium text-gray-900">{user.name}</p>
                  <p className="text-xs text-gray-500">{user.email}</p>
                </div>
                <button
                  onClick={logout}
                  className="p-2 text-gray-600 hover:text-red-600 transition-colors"
                  title="退出登录"
                >
                  <LogOut className="w-5 h-5" />
                </button>
              </div>
            </div>
          </div>
        </div>
      </header>

      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="mb-6 flex justify-between items-center">
          <h2 className="text-xl font-semibold text-gray-900">考试列表</h2>
          <button
            onClick={() => setShowAddExam(true)}
            className="btn-primary flex items-center space-x-2"
          >
            <Plus className="w-5 h-5" />
            <span>添加考试</span>
          </button>
        </div>

        <div className="space-y-4">
          {exams.map((exam) => (
            <div key={exam.id} className="card">
              <div className="flex justify-between items-start mb-4">
                <div>
                  <h3 className="text-lg font-semibold text-gray-900 mb-2">{exam.name}</h3>
                  <div className="grid grid-cols-2 md:grid-cols-4 gap-3 text-sm text-gray-600">
                    <div className="flex items-center space-x-2">
                      <Calendar className="w-4 h-4" />
                      <span>{exam.date}</span>
                    </div>
                    <div className="flex items-center space-x-2">
                      <Clock className="w-4 h-4" />
                      <span>{exam.startTime} - {exam.endTime}</span>
                    </div>
                    <div className="flex items-center space-x-2">
                      <MapPin className="w-4 h-4" />
                      <span>{exam.location}</span>
                    </div>
                    <div className="flex items-center space-x-2">
                      <Users className="w-4 h-4" />
                      <span>{exam.totalStudents}人</span>
                    </div>
                  </div>
                </div>
                <span className={`px-3 py-1 rounded-full text-xs font-medium ${
                  exam.status === 'scheduled' ? 'bg-green-100 text-green-800' : 'bg-gray-100 text-gray-800'
                }`}>
                  {exam.status === 'scheduled' ? '已安排' : '待安排'}
                </span>
              </div>

              <div className="border-t border-gray-200 pt-4">
                <div className="flex justify-between items-center mb-3">
                  <h4 className="text-sm font-medium text-gray-900">监考场次</h4>
                  <button
                    onClick={() => setShowAddSession(exam.id)}
                    className="text-sm text-blue-600 hover:text-blue-800 flex items-center space-x-1"
                  >
                    <Plus className="w-4 h-4" />
                    <span>添加场次</span>
                  </button>
                </div>

                <div className="space-y-2">
                  {exam.sessions.map((session) => (
                    <div
                      key={session.id}
                      className="flex items-center justify-between p-3 bg-gray-50 rounded-lg"
                    >
                      <div className="flex items-center space-x-4">
                        <div>
                          <p className="text-sm font-medium text-gray-900">{session.room}</p>
                          <p className="text-xs text-gray-500">{session.studentCount}名学生</p>
                        </div>
                        <div className="text-sm text-gray-600">
                          监考：{session.teacherName}
                        </div>
                      </div>
                      <div className="flex items-center space-x-2">
                        {session.status === 'pending' && (
                          <button
                            onClick={() => assignTeacher(exam.id, session.id, 1, '考务管理员')}
                            className="text-sm text-blue-600 hover:text-blue-800"
                          >
                            分配监考
                          </button>
                        )}
                        <span className={`px-2 py-1 rounded text-xs ${
                          session.status === 'scheduled' ? 'bg-green-100 text-green-800' : 'bg-yellow-100 text-yellow-800'
                        }`}>
                          {session.status === 'scheduled' ? '已安排' : '待安排'}
                        </span>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          ))}
        </div>
      </main>

      {showAddExam && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50">
          <div className="bg-white rounded-lg shadow-xl max-w-2xl w-full max-h-[90vh] overflow-y-auto">
            <div className="flex justify-between items-center p-6 border-b border-gray-200">
              <h3 className="text-xl font-semibold text-gray-900">添加新考试</h3>
              <button onClick={() => setShowAddExam(false)} className="text-gray-400 hover:text-gray-600">
                <X className="w-6 h-6" />
              </button>
            </div>
            <form onSubmit={handleAddExam} className="p-6 space-y-4">
              <div className="grid grid-cols-2 gap-4">
                <div className="col-span-2">
                  <label className="block text-sm font-medium text-gray-700 mb-1">考试名称</label>
                  <input
                    type="text"
                    value={newExam.name}
                    onChange={(e) => setNewExam({ ...newExam, name: e.target.value })}
                    className="input-field"
                    required
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">科目</label>
                  <input
                    type="text"
                    value={newExam.subject}
                    onChange={(e) => setNewExam({ ...newExam, subject: e.target.value })}
                    className="input-field"
                    required
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">考试日期</label>
                  <input
                    type="date"
                    value={newExam.date}
                    onChange={(e) => setNewExam({ ...newExam, date: e.target.value })}
                    className="input-field"
                    required
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">开始时间</label>
                  <input
                    type="time"
                    value={newExam.startTime}
                    onChange={(e) => setNewExam({ ...newExam, startTime: e.target.value })}
                    className="input-field"
                    required
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">结束时间</label>
                  <input
                    type="time"
                    value={newExam.endTime}
                    onChange={(e) => setNewExam({ ...newExam, endTime: e.target.value })}
                    className="input-field"
                    required
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">时长（分钟）</label>
                  <input
                    type="number"
                    value={newExam.duration}
                    onChange={(e) => setNewExam({ ...newExam, duration: parseInt(e.target.value) })}
                    className="input-field"
                    required
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">地点</label>
                  <input
                    type="text"
                    value={newExam.location}
                    onChange={(e) => setNewExam({ ...newExam, location: e.target.value })}
                    className="input-field"
                    required
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">考生人数</label>
                  <input
                    type="number"
                    value={newExam.totalStudents}
                    onChange={(e) => setNewExam({ ...newExam, totalStudents: parseInt(e.target.value) })}
                    className="input-field"
                    required
                  />
                </div>
              </div>
              <div className="flex justify-end space-x-3 pt-4">
                <button
                  type="button"
                  onClick={() => setShowAddExam(false)}
                  className="btn-secondary"
                >
                  取消
                </button>
                <button type="submit" className="btn-primary">
                  添加考试
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {showAddSession && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50">
          <div className="bg-white rounded-lg shadow-xl max-w-md w-full">
            <div className="flex justify-between items-center p-6 border-b border-gray-200">
              <h3 className="text-xl font-semibold text-gray-900">添加监考场次</h3>
              <button onClick={() => setShowAddSession(null)} className="text-gray-400 hover:text-gray-600">
                <X className="w-6 h-6" />
              </button>
            </div>
            <div className="p-6 space-y-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">考场号</label>
                <input
                  type="text"
                  value={newSession.room}
                  onChange={(e) => setNewSession({ ...newSession, room: e.target.value })}
                  className="input-field"
                  placeholder="例如：A101-01"
                  required
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">考生人数</label>
                <input
                  type="number"
                  value={newSession.studentCount}
                  onChange={(e) => setNewSession({ ...newSession, studentCount: parseInt(e.target.value) })}
                  className="input-field"
                  required
                />
              </div>
              <div className="flex justify-end space-x-3 pt-4">
                <button
                  type="button"
                  onClick={() => setShowAddSession(null)}
                  className="btn-secondary"
                >
                  取消
                </button>
                <button
                  onClick={() => handleAddSession(showAddSession)}
                  className="btn-primary"
                >
                  添加场次
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
