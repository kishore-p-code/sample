export default function TopperTracking() {
  const toppers = [
    { name: 'Alice', score: 95 },
    { name: 'Bob', score: 92 },
    { name: 'Charlie', score: 90 },
  ]

  return (
    <div className="bg-white overflow-hidden shadow rounded-lg">
      <div className="p-5">
        <h3 className="text-lg leading-6 font-medium text-gray-900">Topper Tracking</h3>
        <ul className="mt-4 space-y-2">
          {toppers.map((student, index) => (
            <li key={student.name} className="flex justify-between text-sm">
              <span className="font-semibold text-slate-900">{index + 1}. {student.name}</span>
              <span className="font-semibold text-slate-900">{student.score}%</span>
            </li>
          ))}
        </ul>
      </div>
    </div>
  )
}