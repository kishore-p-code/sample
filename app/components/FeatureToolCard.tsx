type FeatureToolCardProps = {
  title: string
  description: string
  accent: string
}

export default function FeatureToolCard({ title, description, accent }: FeatureToolCardProps) {
  return (
    <div className={`rounded-3xl border border-gray-200 bg-white p-5 shadow-sm transition hover:-translate-y-1 hover:shadow-lg ${accent}`}>
      <div className="text-sm font-semibold text-slate-700">{title}</div>
      <p className="mt-3 text-sm leading-6 text-slate-500">{description}</p>
    </div>
  )
}
