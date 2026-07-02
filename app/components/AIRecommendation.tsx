export default function AIRecommendation() {
  const plans = ['Focus on Science topics', 'Practice History essays', 'Review Math formulas']

  return (
    <div className="bg-white overflow-hidden shadow rounded-lg">
      <div className="p-5">
        <h3 className="text-lg leading-6 font-medium text-gray-900">AI Study Recommendations</h3>
        <ul className="mt-4 space-y-2">
          {plans.map(plan => (
            <li key={plan} className="text-sm text-blue-600">
              {plan}
            </li>
          ))}
        </ul>
      </div>
    </div>
  )
}