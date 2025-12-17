import { useState } from 'react';
import { useNavigate } from 'react-router';
import { useStudy } from '../context/StudyContext';
import { BookOpen, Calendar, Clock, TrendingUp } from 'lucide-react';

export default function AddSubject() {
  const navigate = useNavigate();
  const { addSubject } = useStudy();
  
  const [formData, setFormData] = useState({
    name: '',
    examDate: '',
    difficulty: 'Medium' as 'Easy' | 'Medium' | 'Hard',
    totalHoursRequired: 20,
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    
    addSubject({
      name: formData.name,
      examDate: new Date(formData.examDate),
      difficulty: formData.difficulty,
      totalHoursRequired: formData.totalHoursRequired,
    });
    
    navigate('/dashboard');
  };

  const minDate = new Date().toISOString().split('T')[0];

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-purple-50 py-12">
      <div className="container mx-auto px-4 max-w-2xl">
        <div className="mb-8">
          <button
            onClick={() => navigate('/dashboard')}
            className="text-blue-600 hover:text-blue-700 mb-4"
          >
            ← Back to Dashboard
          </button>
          <h1 className="text-3xl font-bold mb-2">Add New Subject</h1>
          <p className="text-gray-600">
            Fill in the details below to generate your personalized study plan
          </p>
        </div>

        <form onSubmit={handleSubmit} className="bg-white rounded-2xl shadow-sm p-8 space-y-6">
          {/* Subject Name */}
          <div>
            <label className="flex items-center gap-2 text-sm font-medium mb-2">
              <BookOpen className="w-4 h-4 text-blue-600" />
              Subject Name
            </label>
            <input
              type="text"
              value={formData.name}
              onChange={(e) => setFormData({ ...formData, name: e.target.value })}
              placeholder="e.g., Data Structures & Algorithms"
              className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all"
              required
            />
          </div>

          {/* Exam Date */}
          <div>
            <label className="flex items-center gap-2 text-sm font-medium mb-2">
              <Calendar className="w-4 h-4 text-purple-600" />
              Exam Date
            </label>
            <input
              type="date"
              value={formData.examDate}
              onChange={(e) => setFormData({ ...formData, examDate: e.target.value })}
              min={minDate}
              className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-transparent transition-all"
              required
            />
          </div>

          {/* Difficulty Level */}
          <div>
            <label className="flex items-center gap-2 text-sm font-medium mb-2">
              <TrendingUp className="w-4 h-4 text-orange-600" />
              Difficulty Level
            </label>
            <div className="grid grid-cols-3 gap-3">
              {(['Easy', 'Medium', 'Hard'] as const).map((level) => (
                <button
                  key={level}
                  type="button"
                  onClick={() => setFormData({ ...formData, difficulty: level })}
                  className={`py-3 px-4 rounded-lg border-2 transition-all ${
                    formData.difficulty === level
                      ? level === 'Easy'
                        ? 'border-green-500 bg-green-50 text-green-700'
                        : level === 'Medium'
                        ? 'border-yellow-500 bg-yellow-50 text-yellow-700'
                        : 'border-red-500 bg-red-50 text-red-700'
                      : 'border-gray-200 hover:border-gray-300'
                  }`}
                >
                  {level}
                </button>
              ))}
            </div>
          </div>

          {/* Required Study Hours */}
          <div>
            <label className="flex items-center gap-2 text-sm font-medium mb-2">
              <Clock className="w-4 h-4 text-blue-600" />
              Required Study Hours
            </label>
            <div className="flex items-center gap-4">
              <input
                type="range"
                min="5"
                max="100"
                step="5"
                value={formData.totalHoursRequired}
                onChange={(e) =>
                  setFormData({ ...formData, totalHoursRequired: parseInt(e.target.value) })
                }
                className="flex-1"
              />
              <div className="w-20 text-center">
                <span className="text-2xl font-bold text-blue-600">
                  {formData.totalHoursRequired}
                </span>
                <span className="text-sm text-gray-500"> hrs</span>
              </div>
            </div>
            <div className="flex justify-between text-xs text-gray-500 mt-2">
              <span>5 hrs</span>
              <span>100 hrs</span>
            </div>
          </div>

          {/* AI Prediction Preview */}
          <div className="bg-blue-50 rounded-lg p-4 border border-blue-100">
            <div className="flex items-start gap-3">
              <div className="w-8 h-8 bg-blue-600 rounded-lg flex items-center justify-center flex-shrink-0">
                <TrendingUp className="w-4 h-4 text-white" />
              </div>
              <div className="flex-1">
                <h4 className="font-medium text-blue-900 mb-1">AI Prediction</h4>
                <p className="text-sm text-blue-700">
                  Based on your inputs, you'll need approximately{' '}
                  <span className="font-semibold">
                    {Math.ceil(
                      formData.totalHoursRequired /
                        Math.max(
                          1,
                          Math.ceil(
                            (new Date(formData.examDate || Date.now()).getTime() - Date.now()) /
                              (1000 * 60 * 60 * 24)
                          )
                        )
                    )}{' '}
                    hours per day
                  </span>{' '}
                  to complete this subject before the exam.
                </p>
              </div>
            </div>
          </div>

          {/* Submit Button */}
          <div className="flex gap-3 pt-4">
            <button
              type="button"
              onClick={() => navigate('/dashboard')}
              className="flex-1 py-3 px-6 border border-gray-300 rounded-lg hover:bg-gray-50 transition-colors"
            >
              Cancel
            </button>
            <button
              type="submit"
              className="flex-1 py-3 px-6 bg-gradient-to-r from-blue-600 to-purple-600 text-white rounded-lg hover:shadow-lg transition-all hover:scale-105"
            >
              Generate Study Plan
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
