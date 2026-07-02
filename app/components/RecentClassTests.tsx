export default function RecentClassTests() {
  const tests = [
    { title: 'Midterm Chemistry', subject: 'Chemistry', score: 88, date: '2024-06-10' },
    { title: 'Math Unit Test', subject: 'Mathematics', score: 82, date: '2024-06-12' },
    { title: 'Physics Practical', subject: 'Physics', score: 91, date: '2024-06-14' },
  ]

  return (
    <div className="bg-white overflow-hidden shadow rounded-lg">
      <div className="p-5">
        <div className="flex items-center justify-between">
          <h3 className="text-lg leading-6 font-medium text-gray-900">Recent Class Tests</h3>
          <span className="rounded-full bg-blue-100 px-3 py-1 text-xs font-semibold text-blue-800">{tests.length} results</span>
        </div>
        <ul className="mt-4 space-y-3">
          {tests.map((test, index) => (
            <li key={index} className="rounded-3xl border border-slate-200 bg-slate-50 p-4">
              <div className="flex items-center justify-between gap-3">
                <div>
                  <p className="font-semibold text-slate-900">{test.title}</p>
                  <p className="text-sm text-slate-500">{test.subject}</p>
                </div>
                <span className="text-sm font-semibold text-slate-900">{test.score}%</span>
              </div>
              <p className="mt-2 text-sm text-slate-600">Conducted on {test.date}</p>
            </li>
          ))}
        </ul>
      </div>
    </div>
  )
}
