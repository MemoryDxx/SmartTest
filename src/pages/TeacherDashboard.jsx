import { useState } from 'react';
import { useAuth } from '../hooks/useAuth';
import { useExams } from '../hooks/useExams';
import { useMessages } from '../hooks/useMessages';
import MessagePanelTeacher from '../components/MessagePanelTeacher';
import Countdown from '../components/Countdown';
import {
  BookOpen,
  Calendar,
  Clock,
  MapPin,
  Users,
  LogOut,
  MessageCircle,
  AlertCircle,
} from 'lucide-react';

export default function TeacherDashboard() {
  const { user, logout } = useAuth();
  const { exams } = useExams();
  const { messages, sendMessage, getUnreadCount } = useMessages(user.id);
  const [showMessages, setShowMessages] = useState(false);

  const teacherSessions = exams.flatMap((exam) =>
    exam.sessions
      .filter((session) => session.teacherId === user.id)
      .map((session) => ({
        ...session,
        examName: exam.name,
        examDate: exam.date,
        examTime: `${exam.startTime} - ${exam.endTime}`,
        duration: exam.duration,
        location: exam.location,
      }))
  );

  const unreadCount = getUnreadCount();

  return (
    <div className="min-h-screen bg-gray-100">
      <header className="bg-white shadow-sm border-b border-gray-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
          <div className="flex justify-between items-center">
            <div className="flex items-center space-x-4">
              <div className="flex items-center space-x-2">
                <BookOpen className="w-8 h-8 text-blue-600" />
                <h1 className="text-2xl font-bold text-gray-900">监考端</h1>
              </div>
              <span className="px-3 py-1 bg-green-100 text-green-800 rounded-full text-sm font-medium">
                监考老师
              </span>
            </div>
            <div className="flex items-center space-x-4">
              <button
                onClick={() => setShowMessages(!showMessages)}
                className="relative p-2 text-gray-600 hover:text-blue-600 transition-colors"
              >
                <MessageCircle className="w-6 h-6" />
                {unreadCount > 0 && (
                  <span className="absolute top-0 right-0 bg-red-500 text-white text-xs rounded-full w-5 h-5 flex items-center justify-center">
                    {unreadCount}
                  </span>
                )}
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
        {teacherSessions.length > 0 ? (
          <div className="space-y-6">
            {teacherSessions.map((session) => (
              <div key={session.id} className="card">
                <div className="mb-6">
                  <h2 className="text-2xl font-bold text-gray-900 mb-2">{session.examName}</h2>
                  <div className="flex items-center space-x-4 text-gray-600">
                    <div className="flex items-center space-x-2">
                      <Calendar className="w-5 h-5" />
                      <span>{session.examDate}</span>
                    </div>
                    <div className="flex items-center space-x-2">
                      <Clock className="w-5 h-5" />
                      <span>{session.examTime}</span>
                    </div>
                    <div className="flex items-center space-x-2">
                      <MapPin className="w-5 h-5" />
                      <span>{session.location}</span>
                    </div>
                  </div>
                </div>

                <div className="grid md:grid-cols-3 gap-6 mb-6">
                  <div className="bg-blue-50 rounded-lg p-4">
                    <div className="flex items-center space-x-3 mb-2">
                      <Users className="w-6 h-6 text-blue-600" />
                      <h3 className="font-semibold text-gray-900">考生人数</h3>
                    </div>
                    <p className="text-2xl font-bold text-blue-600">{session.studentCount}</p>
                  </div>

                  <div className="bg-green-50 rounded-lg p-4">
                    <div className="flex items-center space-x-3 mb-2">
                      <MapPin className="w-6 h-6 text-green-600" />
                      <h3 className="font-semibold text-gray-900">监考考场</h3>
                    </div>
                    <p className="text-2xl font-bold text-green-600">{session.room}</p>
                  </div>

                  <div className="bg-purple-50 rounded-lg p-4">
                    <div className="flex items-center space-x-3 mb-2">
                      <Clock className="w-6 h-6 text-purple-600" />
                      <h3 className="font-semibold text-gray-900">考试时长</h3>
                    </div>
                    <p className="text-2xl font-bold text-purple-600">{session.duration}分钟</p>
                  </div>
                </div>

                <div className="bg-yellow-50 border border-yellow-200 rounded-lg p-4 mb-6">
                  <div className="flex items-start space-x-3">
                    <AlertCircle className="w-6 h-6 text-yellow-600 mt-1" />
                    <div>
                      <h3 className="font-semibold text-gray-900 mb-1">考试倒计时</h3>
                      <Countdown examDate={session.examDate} examTime={session.startTime} />
                    </div>
                  </div>
                </div>

                <div className="border-t border-gray-200 pt-4">
                  <button className="w-full btn-primary py-3 text-lg flex items-center justify-center space-x-2">
                    <MessageCircle className="w-5 h-5" />
                    <span>联系巡考</span>
                  </button>
                </div>
              </div>
            ))}
          </div>
        ) : (
          <div className="card text-center py-12">
            <BookOpen className="w-16 h-16 text-gray-400 mx-auto mb-4" />
            <h2 className="text-xl font-semibold text-gray-900 mb-2">暂无监考任务</h2>
            <p className="text-gray-600">当前没有分配给您的监考任务</p>
          </div>
        )}
      </main>

      {showMessages && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50">
          <div className="bg-white rounded-lg shadow-xl max-w-2xl w-full max-h-[90vh] overflow-hidden">
            <div className="flex justify-between items-center p-6 border-b border-gray-200">
              <h3 className="text-xl font-semibold text-gray-900">消息中心</h3>
              <button
                onClick={() => setShowMessages(false)}
                className="text-gray-400 hover:text-gray-600"
              >
                ✕
              </button>
            </div>
            <div className="p-6">
              <MessagePanelTeacher userId={user.id} userName={user.name} />
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
