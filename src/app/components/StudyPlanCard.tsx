import { Calendar, Clock, Trash2, TrendingUp } from 'lucide-react';
import { Subject } from '../context/StudyContext';
import { format } from 'date-fns';

interface StudyPlanCardProps {
  subject: Subject;
  onDelete: (id: string) => void;
  onUpdateProgress: (id: string, hours: number) => void;
}

export function StudyPlanCard({ subject, onDelete, onUpdateProgress }: StudyPlanCardProps) {
  const progressPercentage = Math.round(
    (subject.completedHours / subject.totalHoursRequired) * 100
  );

  const daysUntilExam = Math.ceil(
    (subject.examDate.getTime() - new Date().getTime()) / (1000 * 60 * 60 * 24)
  );

  const getDifficultyColor = (difficulty: string) => {
    switch (difficulty) {
      case 'Easy':
        return 'bg-green-100 text-green-700';
      case 'Medium':
        return 'bg-yellow-100 text-yellow-700';
      case 'Hard':
        return 'bg-red-100 text-red-700';
      default:
        return 'bg-gray-100 text-gray-700';
    }
  };

  const getProgressColor = (percentage: number) => {
    if (percentage >= 75) return 'bg-green-500';
    if (percentage >= 50) return 'bg-blue-500';
    if (percentage >= 25) return 'bg-yellow-500';
    return 'bg-red-500';
  };

  return (
    <div className="bg-white rounded-xl p-6 shadow-sm hover:shadow-md transition-shadow border border-gray-100">
      <div className="flex items-start justify-between mb-4">
        <div className="flex-1">
          <div className="flex items-center gap-3 mb-2">
            <h3 className="text-xl font-semibold">{subject.name}</h3>
            <span className={`px-3 py-1 rounded-full text-xs ${getDifficultyColor(subject.difficulty)}`}>
              {subject.difficulty}
            </span>
          </div>
          
          <div className="flex items-center gap-4 text-sm text-gray-600">
            <div className="flex items-center gap-1">
              <Calendar className="w-4 h-4" />
              <span>{format(subject.examDate, 'MMM dd, yyyy')}</span>
            </div>
            <div className="flex items-center gap-1">
              <Clock className="w-4 h-4" />
              <span>{daysUntilExam} days left</span>
            </div>
          </div>
        </div>
        
        <button
          onClick={() => onDelete(subject.id)}
          className="text-gray-400 hover:text-red-500 transition-colors p-2"
        >
          <Trash2 className="w-5 h-5" />
        </button>
      </div>

      {/* Progress Bar */}
      <div className="mb-4">
        <div className="flex items-center justify-between mb-2">
          <span className="text-sm text-gray-600">Progress</span>
          <span className="text-sm font-semibold">{progressPercentage}%</span>
        </div>
        <div className="w-full bg-gray-200 rounded-full h-3 overflow-hidden">
          <div
            className={`h-full rounded-full transition-all duration-500 ${getProgressColor(progressPercentage)}`}
            style={{ width: `${progressPercentage}%` }}
          />
        </div>
      </div>

      {/* Study Hours */}
      <div className="flex items-center justify-between mb-4">
        <div className="text-sm">
          <span className="text-gray-600">Completed: </span>
          <span className="font-semibold">{subject.completedHours}h</span>
          <span className="text-gray-400"> / {subject.totalHoursRequired}h</span>
        </div>
        <div className="flex items-center gap-1 text-sm text-blue-600">
          <TrendingUp className="w-4 h-4" />
          <span>
            {subject.dailySchedule.filter((s) => !s.completed).length} sessions left
          </span>
        </div>
      </div>

      {/* Today's Recommendation */}
      {subject.dailySchedule.length > 0 && (
        <div className="bg-blue-50 rounded-lg p-4 border border-blue-100">
          <div className="flex items-center justify-between mb-2">
            <span className="text-sm font-medium text-blue-900">Today's Recommendation</span>
            <span className="text-sm px-2 py-1 bg-blue-100 text-blue-700 rounded">
              {subject.dailySchedule[0]?.hours || 0}h
            </span>
          </div>
          <div className="flex gap-2">
            <button
              onClick={() => onUpdateProgress(subject.id, 0.5)}
              className="flex-1 py-2 text-sm bg-white border border-blue-200 text-blue-700 rounded hover:bg-blue-50 transition-colors"
            >
              +0.5h
            </button>
            <button
              onClick={() => onUpdateProgress(subject.id, 1)}
              className="flex-1 py-2 text-sm bg-white border border-blue-200 text-blue-700 rounded hover:bg-blue-50 transition-colors"
            >
              +1h
            </button>
            <button
              onClick={() => onUpdateProgress(subject.id, 2)}
              className="flex-1 py-2 text-sm bg-blue-600 text-white rounded hover:bg-blue-700 transition-colors"
            >
              +2h
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
