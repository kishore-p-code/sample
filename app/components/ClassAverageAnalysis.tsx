import { PieChart, Pie, Cell, ResponsiveContainer, Tooltip } from 'recharts'

type ClassAverageAnalysisProps = {
  course?: string
  subject?: string
}

const subjectMap: Record<string, string[]> = {
  'Aeronautical Engineering': ['Flight Mechanics', 'Aerodynamics', 'Propulsion', 'Aircraft Structures'],
  'Computer Science Engineering (CSE)': ['Data Structures', 'Algorithms', 'Operating Systems', 'Database Networks'],
  'Information Technology (IT)': ['Web Technologies', 'Cloud Computing', 'Cyber Security', 'Database Management'],
  'Artificial Intelligence & Data Science': ['Machine Learning', 'Data Mining', 'Python Programming', 'AI Ethics'],
  'Electronics and Communication Engineering (ECE)': ['Analog Circuits', 'Digital Electronics', 'Signal Processing', 'Communication Systems'],
}

const genericData = [
  { name: 'Math', value: 85 },
  { name: 'Science', value: 80 },
  { name: 'English', value: 90 },
  { name: 'History', value: 75 },
]

const COLORS = ['#0088FE', '#00C49F', '#FFBB28', '#FF8042']

export default function ClassAverageAnalysis({ course, subject }: ClassAverageAnalysisProps) {
  const chartData = course && subjectMap[course]
    ? subjectMap[course].map((name, index) => ({ name, value: 75 + index * 5 }))
    : genericData

  return (
    <div className="bg-white overflow-hidden shadow rounded-lg">
      <div className="p-5">
        <h3 className="text-lg leading-6 font-medium text-gray-900">Class Average Analysis</h3>
        {course && subject && (
          <p className="mt-2 text-sm text-slate-500">Showing average performance for {subject} and related {course} topics.</p>
        )}
        <div className="mt-4 h-64">
          <ResponsiveContainer width="100%" height="100%">
            <PieChart>
              <Pie
                data={chartData}
                cx="50%"
                cy="50%"
                labelLine={false}
                label={({ name, percent }) => `${name} ${percent ? (percent * 100).toFixed(0) : 0}%`}
                outerRadius={80}
                fill="#8884d8"
                dataKey="value"
              >
                {chartData.map((entry, index) => (
                  <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                ))}
              </Pie>
              <Tooltip />
            </PieChart>
          </ResponsiveContainer>
        </div>
      </div>
    </div>
  )
}