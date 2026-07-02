export default function AttendanceAlerts() {
  const attendance = 95
  const totalDays = 180
  const absentDays = 9
  const lastAbsentDate = '2024-06-05'
  const alert = attendance < 90 ? 'Low attendance! Please ensure regular attendance.' : 'Attendance is good.'

  return (
    <div className="bg-white overflow-hidden shadow rounded-lg">
      <div className="p-5">
        <div className="flex items-center justify-between">
          <h3 className="text-lg leading-6 font-medium text-gray-900">Attendance Alerts</h3>
          <span className="rounded-full bg-green-100 px-3 py-1 text-xs font-semibold text-green-700">{attendance}% Present</span>
        </div>
        <div className="mt-4 grid gap-3 sm:grid-cols-2">
          <div className="rounded-3xl bg-slate-50 p-4">
            <p className="text-sm text-slate-500">Total Days</p>
            <p className="mt-1 text-xl font-semibold text-slate-900">{totalDays}</p>
          </div>
          <div className="rounded-3xl bg-slate-50 p-4">
            <p className="text-sm text-slate-500">Days Absent</p>
            <p className="mt-1 text-xl font-semibold text-slate-900">{absentDays}</p>
          </div>
        </div>
        <p className="mt-4 text-sm text-gray-600">Current Attendance: {attendance}%</p>
        <p className={`mt-2 text-sm ${attendance < 90 ? 'text-red-600' : 'text-green-600'}`}>{alert}</p>
        <p className="mt-2 text-sm text-slate-500">Last absent date: {lastAbsentDate}</p>
      </div>
    </div>
  )
}