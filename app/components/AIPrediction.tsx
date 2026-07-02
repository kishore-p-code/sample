export default function AIPrediction() {
  const rank = 5
  const futureScore = 88

  return (
    <div className="bg-white overflow-hidden shadow rounded-lg">
      <div className="p-5">
        <h3 className="text-lg leading-6 font-medium text-gray-900">AI Performance Prediction</h3>
        <div className="mt-4 space-y-2">
          <p className="text-sm text-gray-600">Predicted Rank: {rank}th</p>
          <p className="text-sm text-gray-600">Future Exam Score: {futureScore}%</p>
        </div>
      </div>
    </div>
  )
}