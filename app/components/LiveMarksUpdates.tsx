export default function LiveMarksUpdates() {
  const marks = [
    { subject: 'Mathematics', mark: 92, date: '2024-06-14' },
    { subject: 'Science', mark: 88, date: '2024-06-13' },
    { subject: 'English', mark: 90, date: '2024-06-12' },
    { subject: 'Social Studies', mark: 84, date: '2024-06-11' },
    { subject: 'Computer Networks', mark: 89, date: '2024-06-10' },
  ]

  const average = Math.round(marks.reduce((sum, item) => sum + item.mark, 0) / marks.length)

  return (
    <div className="bg-white overflow-hidden shadow rounded-lg">
      <div className="p-5">
        <div className="flex items-center justify-between">
          <div>
            <h3 className="text-lg leading-6 font-medium text-gray-900">Subject Marks</h3>
            <p className="mt-1 text-sm text-slate-500">Latest marks for the student’s academic subjects.</p>
          </div>
          <div className="rounded-full bg-indigo-100 px-3 py-1 text-xs font-semibold text-indigo-700">Avg {average}%</div>
        </div>
        <ul className="mt-4 space-y-3">
          {marks.map((item, index) => (
            <li key={index} className="rounded-3xl border border-slate-200 bg-slate-50 p-4">
              <div className="flex items-center justify-between gap-3">
                <div>
                  <p className="font-semibold text-slate-900">{item.subject}</p>
                  <p className="text-sm text-slate-500">Updated {item.date}</p>
                </div>
                <span className="text-sm font-semibold text-slate-900">{item.mark}%</span>
              </div>
            </li>
          ))}
        </ul>
      </div>
    </div>
  )
}