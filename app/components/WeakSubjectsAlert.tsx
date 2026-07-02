export default function WeakSubjectsAlert() {
  const weakSubjects = ['Science', 'History']

  return (
    <div className="bg-white overflow-hidden shadow rounded-lg">
      <div className="p-5">
        <h3 className="text-lg leading-6 font-medium text-gray-900">Weak Subject Alerts</h3>
        <ul className="mt-4 space-y-2">
          {weakSubjects.map(subject => (
            <li key={subject} className="text-sm text-red-600">
              Improve in {subject}
            </li>
          ))}
        </ul>
      </div>
    </div>
  )
}