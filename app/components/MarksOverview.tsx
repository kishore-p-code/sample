import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts'

const data = [
  { subject: 'Math', marks: 90 },
  { subject: 'Science', marks: 80 },
  { subject: 'English', marks: 85 },
  { subject: 'History', marks: 75 },
]

export default function MarksOverview() {
  const average = data.reduce((sum, item) => sum + item.marks, 0) / data.length

  return (
    <div className="bg-white overflow-hidden shadow rounded-lg">
      <div className="p-5">
        <h3 className="text-lg leading-6 font-medium text-gray-900">Marks Overview</h3>
        <p className="mt-1 text-sm text-gray-500">Average: {average.toFixed(1)}%</p>
        <div className="mt-4 h-64">
          <ResponsiveContainer width="100%" height="100%">
            <BarChart data={data}>
              <CartesianGrid strokeDasharray="3 3" />
              <XAxis dataKey="subject" />
              <YAxis />
              <Tooltip />
              <Bar dataKey="marks" fill="#3b82f6" />
            </BarChart>
          </ResponsiveContainer>
        </div>
      </div>
    </div>
  )
}