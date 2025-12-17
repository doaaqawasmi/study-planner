import { useNavigate, useLocation } from 'react-router';
import { useStudy } from '../context/StudyContext';
import { StudyPlanCard } from '../components/StudyPlanCard';
import { ProgressChart } from '../components/ProgressChart';
import { Plus, TrendingUp, Calendar, BookOpen } from 'lucide-react';

export default function Dashboard() {
  const navigate = useNavigate();
  const location = useLocation();
  const { subjects, deleteSubject, updateProgress, getOverallProgress } = useStudy();
  
  const isProgressView = location.pathname === '/dashboard/progress';

  const overallProgress = getOverallProgress();

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-purple-50">
      <div className="container mx-auto px-4 py-8">
        {/* Header Stats */}
        <div className="mb-8">
          <h1 className="text-3xl font-bold mb-6">Study Dashboard</h1>
          
          <div className="grid md:grid-cols-4 gap-4">
            <div className="bg-white rounded-xl p-6 shadow-sm">
              <div className="flex items-center gap-3 mb-2">
                <BookOpen className="w-5 h-5 text-blue-600" />
                <span className="text-sm text-gray-600">Active Subjects</span>
              </div>
              <div className="text-3xl font-bold">{subjects.length}</div>
            </div>
            
            <div className="bg-white rounded-xl p-6 shadow-sm">
              <div className="flex items-center gap-3 mb-2">
                <TrendingUp className="w-5 h-5 text-green-600" />
                <span className="text-sm text-gray-600">Overall Progress</span>
              </div>
              <div className="text-3xl font-bold">{overallProgress}%</div>
            </div>
            
            <div className="bg-white rounded-xl p-6 shadow-sm">
              <div className="flex items-center gap-3 mb-2">
                <Calendar className="w-5 h-5 text-purple-600" />
                <span className="text-sm text-gray-600">Upcoming Exams</span>
              </div>
              <div className="text-3xl font-bold">
                {subjects.filter((s) => s.examDate > new Date()).length}
              </div>
            </div>
            
            <div className="bg-white rounded-xl p-6 shadow-sm">
              <div className="flex items-center gap-3 mb-2">
                <TrendingUp className="w-5 h-5 text-orange-600" />
                <span className="text-sm text-gray-600">Study Streak</span>
              </div>
              <div className="text-3xl font-bold">0 days</div>
            </div>
          </div>
        </div>

        {/* Tab Navigation */}
        <div className="flex items-center gap-2 mb-6 border-b">
          <button
            onClick={() => navigate('/dashboard')}
            className={`px-6 py-3 font-medium transition-colors border-b-2 ${
              !isProgressView
                ? 'border-blue-600 text-blue-600'
                : 'border-transparent text-gray-600 hover:text-gray-900'
            }`}
          >
            Study Plans
          </button>
          <button
            onClick={() => navigate('/dashboard/progress')}
            className={`px-6 py-3 font-medium transition-colors border-b-2 ${
              isProgressView
                ? 'border-blue-600 text-blue-600'
                : 'border-transparent text-gray-600 hover:text-gray-900'
            }`}
          >
            Progress & Statistics
          </button>
        </div>

        {/* Content Area */}
        {!isProgressView ? (
          <div>
            {/* Add Subject Button */}
            <div className="mb-6">
              <button
                onClick={() => navigate('/dashboard/add')}
                className="inline-flex items-center gap-2 px-6 py-3 bg-gradient-to-r from-blue-600 to-purple-600 text-white rounded-lg hover:shadow-lg transition-all hover:scale-105"
              >
                <Plus className="w-5 h-5" />
                Add New Subject
              </button>
            </div>

            {/* Study Plan Cards */}
            {subjects.length === 0 ? (
              <div className="bg-white rounded-2xl p-12 text-center shadow-sm">
                <div className="w-20 h-20 bg-blue-100 rounded-full flex items-center justify-center mx-auto mb-6">
                  <BookOpen className="w-10 h-10 text-blue-600" />
                </div>
                <h3 className="text-2xl font-semibold mb-3">No subjects yet</h3>
                <p className="text-gray-600 mb-6 max-w-md mx-auto">
                  Get started by adding your first subject. Our AI will generate a personalized study
                  schedule optimized for your success!
                </p>
                <button
                  onClick={() => navigate('/dashboard/add')}
                  className="inline-flex items-center gap-2 px-6 py-3 bg-gradient-to-r from-blue-600 to-purple-600 text-white rounded-lg hover:shadow-lg transition-all hover:scale-105"
                >
                  <Plus className="w-5 h-5" />
                  Add Your First Subject
                </button>
              </div>
            ) : (
              <div className="grid md:grid-cols-2 gap-6">
                {subjects.map((subject) => (
                  <StudyPlanCard
                    key={subject.id}
                    subject={subject}
                    onDelete={deleteSubject}
                    onUpdateProgress={updateProgress}
                  />
                ))}
              </div>
            )}
          </div>
        ) : (
          <div>
            <ProgressChart subjects={subjects} />
          </div>
        )}
      </div>
    </div>
  );
}
