export default function AssignmentStatus() {
  const pending = 5
  const completed = 10

  return (
    <div className="bg-white overflow-hidden shadow rounded-lg">
      <div className="p-5">
        <h3 className="text-lg leading-6 font-medium text-gray-900">Assignment Status</h3>
        <div className="mt-4">
          <div className="flex justify-between text-sm">
            <span>Pending: {pending}</span>
            <span>Completed: {completed}</span>
          </div>
          <div className="mt-2 bg-gray-200 rounded-full h-2">
            <div className="bg-blue-600 h-2 rounded-full" style={{ width: `${(completed / (pending + completed)) * 100}%` }}></div>
          </div>
        </div>
      </div>
    </div>
  )
}