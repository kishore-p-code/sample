export default function StudentAttendanceSummary() {
  const attendance = 92
  const absentDays = 8
  const lateEntries = 2
  const recentAbsences = ['2024-06-05', '2024-06-09', '2024-06-12']

  return (
    <div className="bg-white overflow-hidden shadow rounded-lg">
      <div className="p-5">
        <div className="flex items-center justify-between">
          <div>
            <h3 className="text-lg leading-6 font-medium text-gray-900">Student Attendance</h3>
            <p className="mt-1 text-sm text-slate-500">Monitor absence and punctuality trends for your pupils.</p>
          </div>
          <span className="rounded-full bg-green-100 px-3 py-1 text-xs font-semibold text-green-700">{attendance}%</span>
        </div>

        <div className="mt-5 grid gap-3 sm:grid-cols-3">
          <div className="rounded-3xl bg-slate-50 p-4">
            <p className="text-sm text-slate-500">Absent Days</p>
            <p className="mt-1 text-xl font-semibold text-slate-900">{absentDays}</p>
          </div>
          <div className="rounded-3xl bg-slate-50 p-4">
            <p className="text-sm text-slate-500">Late Entries</p>
            <p className="mt-1 text-xl font-semibold text-slate-900">{lateEntries}</p>
          </div>
          <div className="rounded-3xl bg-slate-50 p-4">
            <p className="text-sm text-slate-500">Recent Absences</p>
            <p className="mt-1 text-sm text-slate-700">{recentAbsences.join(', ')}</p>
          </div>
        </div>
      </div>
    </div>
  )
}
