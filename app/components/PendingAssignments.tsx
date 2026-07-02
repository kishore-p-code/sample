export default function PendingAssignments() {
  const assignments = [
    { title: 'Database Project', subject: 'Database Systems', due: '2024-06-22', status: 'Pending' },
    { title: 'AI Lab Report', subject: 'Machine Learning', due: '2024-06-24', status: 'Pending' },
    { title: 'Networks Quiz', subject: 'Computer Networks', due: '2024-06-26', status: 'Pending' },
  ]

  return (
    <div className="bg-white overflow-hidden shadow rounded-lg">
      <div className="p-5">
        <div className="flex items-center justify-between">
          <h3 className="text-lg leading-6 font-medium text-gray-900">Pending Assignments</h3>
          <span className="rounded-full bg-yellow-100 px-3 py-1 text-xs font-semibold text-yellow-800">{assignments.length} pending</span>
        </div>
        <ul className="mt-4 space-y-3">
          {assignments.map((assignment, index) => (
            <li key={index} className="rounded-3xl border border-slate-200 bg-slate-50 p-4">
              <div className="flex items-center justify-between gap-3">
                <div>
                  <p className="font-semibold text-slate-900">{assignment.title}</p>
                  <p className="text-sm text-slate-500">{assignment.subject}</p>
                </div>
                <span className="text-sm text-slate-600">Due {assignment.due}</span>
              </div>
              <p className="mt-2 text-sm text-amber-700">Status: {assignment.status}</p>
            </li>
          ))}
        </ul>
      </div>
    </div>
  )
}
