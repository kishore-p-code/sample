export default function StudentAssignmentSummary() {
  const assignments = [
    { title: 'Database Report', status: 'Pending', due: '2024-06-22', completion: '60%' },
    { title: 'ML Homework', status: 'Submitted', due: '2024-06-18', completion: '100%' },
    { title: 'Network Lab', status: 'Pending', due: '2024-06-24', completion: '40%' },
  ]

  return (
    <div className="bg-white overflow-hidden shadow rounded-lg">
      <div className="p-5">
        <div className="flex items-center justify-between">
          <div>
            <h3 className="text-lg leading-6 font-medium text-gray-900">Student Assignments</h3>
            <p className="mt-1 text-sm text-slate-500">Track submissions and pending tasks for the class.</p>
          </div>
          <span className="rounded-full bg-yellow-100 px-3 py-1 text-xs font-semibold text-yellow-800">{assignments.filter(a => a.status === 'Pending').length} pending</span>
        </div>

        <div className="mt-5 space-y-3">
          {assignments.map((item) => (
            <div key={item.title} className="rounded-3xl border border-slate-200 bg-slate-50 p-4">
              <div className="flex items-center justify-between gap-4">
                <div>
                  <p className="font-semibold text-slate-900">{item.title}</p>
                  <p className="text-sm text-slate-500">Due {item.due}</p>
                </div>
                <span className={`rounded-full px-3 py-1 text-xs font-semibold ${item.status === 'Pending' ? 'bg-amber-100 text-amber-800' : 'bg-emerald-100 text-emerald-700'}`}>
                  {item.status}
                </span>
              </div>
              <p className="mt-3 text-sm text-slate-600">Progress: {item.completion}</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}
