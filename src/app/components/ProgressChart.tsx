import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer, PieChart, Pie, Cell } from 'recharts';
import { Subject } from '../context/StudyContext';

interface ProgressChartProps {
  subjects: Subject[];
}

const COLORS = ['#3b82f6', '#8b5cf6', '#ec4899', '#10b981', '#f59e0b', '#6366f1'];

export function ProgressChart({ subjects }: ProgressChartProps) {
  const barData = subjects.map((subject) => ({
    name: subject.name,
    completed: subject.completedHours,
    remaining: subject.totalHoursRequired - subject.completedHours,
  }));

  const pieData = subjects.map((subject) => ({
    name: subject.name,
    value: subject.totalHoursRequired,
  }));

  if (subjects.length === 0) {
    return (
      <div className="bg-white rounded-xl p-8 text-center shadow-sm">
        <p className="text-gray-500">No subjects added yet. Add your first subject to see progress charts!</p>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      {/* Progress Bar Chart */}
      <div className="bg-white rounded-xl p-6 shadow-sm">
        <h3 className="text-lg font-semibold mb-6">Study Hours Progress</h3>
        <ResponsiveContainer width="100%" height={300}>
          <BarChart data={barData}>
            <CartesianGrid strokeDasharray="3 3" stroke="#f0f0f0" />
            <XAxis dataKey="name" />
            <YAxis />
            <Tooltip />
            <Legend />
            <Bar dataKey="completed" stackId="a" fill="#3b82f6" name="Completed Hours" />
            <Bar dataKey="remaining" stackId="a" fill="#e5e7eb" name="Remaining Hours" />
          </BarChart>
        </ResponsiveContainer>
      </div>

      {/* Pie Chart for Distribution */}
      <div className="bg-white rounded-xl p-6 shadow-sm">
        <h3 className="text-lg font-semibold mb-6">Subject Time Distribution</h3>
        <ResponsiveContainer width="100%" height={300}>
          <PieChart>
            <Pie
              data={pieData}
              cx="50%"
              cy="50%"
              labelLine={false}
              label={({ name, percent }) => `${name}: ${(percent * 100).toFixed(0)}%`}
              outerRadius={80}
              fill="#8884d8"
              dataKey="value"
            >
              {pieData.map((entry, index) => (
                <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
              ))}
            </Pie>
            <Tooltip />
          </PieChart>
        </ResponsiveContainer>
      </div>

      {/* Statistics Cards */}
      <div className="grid md:grid-cols-3 gap-4">
        <div className="bg-gradient-to-br from-blue-500 to-blue-600 text-white rounded-xl p-6">
          <div className="text-sm opacity-90 mb-1">Total Subjects</div>
          <div className="text-3xl font-bold">{subjects.length}</div>
        </div>
        
        <div className="bg-gradient-to-br from-purple-500 to-purple-600 text-white rounded-xl p-6">
          <div className="text-sm opacity-90 mb-1">Total Study Hours</div>
          <div className="text-3xl font-bold">
            {subjects.reduce((sum, s) => sum + s.totalHoursRequired, 0)}h
          </div>
        </div>
        
        <div className="bg-gradient-to-br from-green-500 to-green-600 text-white rounded-xl p-6">
          <div className="text-sm opacity-90 mb-1">Hours Completed</div>
          <div className="text-3xl font-bold">
            {subjects.reduce((sum, s) => sum + s.completedHours, 0)}h
          </div>
        </div>
      </div>
    </div>
  );
}
