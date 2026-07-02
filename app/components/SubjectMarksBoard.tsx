export default function SubjectMarksBoard() {
  const subjects = [
    { subject: 'Mathematics', avg: 88, high: 98, low: 72 },
    { subject: 'Science', avg: 84, high: 95, low: 68 },
    { subject: 'English', avg: 91, high: 99, low: 76 },
    { subject: 'Computer Networks', avg: 87, high: 97, low: 70 },
  ]

  return (
    <div className="bg-white overflow-hidden shadow rounded-lg">
      <div className="p-5">
        <div className="flex items-center justify-between">
          <div>
            <h3 className="text-lg leading-6 font-medium text-gray-900">Related Subject Marks</h3>
            <p className="mt-1 text-sm text-slate-500">Review average marks and score range for your subjects.</p>
          </div>
          <span className="rounded-full bg-indigo-100 px-3 py-1 text-xs font-semibold text-indigo-700">Class Overview</span>
        </div>

        <div className="mt-5 overflow-x-auto">
          <table className="min-w-full text-left text-sm">
            <thead>
              <tr className="border-b border-slate-200 bg-slate-100">
                <th className="py-3 px-3 font-medium text-slate-700">Subject</th>
                <th className="py-3 px-3 font-medium text-slate-700">Average</th>
                <th className="py-3 px-3 font-medium text-slate-700">High</th>
                <th className="py-3 px-3 font-medium text-slate-700">Low</th>
              </tr>
            </thead>
            <tbody>
              {subjects.map((item) => (
                <tr key={item.subject} className="border-b border-slate-200 last:border-b-0 hover:bg-slate-50">
                  <td className="py-3 px-3 text-slate-700">{item.subject}</td>
                  <td className="py-3 px-3 text-slate-700">{item.avg}%</td>
                  <td className="py-3 px-3 text-slate-700">{item.high}%</td>
                  <td className="py-3 px-3 text-slate-700">{item.low}%</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  )
}
