export default function AttendanceCard() {
  const attendance = 95 // mock

  return (
    <div className="bg-white overflow-hidden shadow rounded-lg">
      <div className="p-5">
        <div className="flex items-center">
          <div className="flex-shrink-0">
            <div className="w-8 h-8 bg-green-500 rounded-full flex items-center justify-center">
              <span className="text-white text-sm font-medium">A</span>
            </div>
          </div>
          <div className="ml-5 w-0 flex-1">
            <dl>
              <dt className="text-sm font-medium text-gray-500 truncate">Attendance</dt>
              <dd className="text-lg font-medium text-gray-900">{attendance}%</dd>
            </dl>
          </div>
        </div>
      </div>
    </div>
  )
}