type PortalCardProps = {
  title: string
  description: string
  status: 'Selected' | 'Open'
  selected?: boolean
  onClick?: () => void
}

export default function PortalCard({ title, description, status, selected, onClick }: PortalCardProps) {
  return (
    <button
      type="button"
      onClick={onClick}
      className={`text-left rounded-3xl border p-5 transition hover:-translate-y-0.5 hover:shadow-lg ${
        selected ? 'border-indigo-300 bg-indigo-50 shadow-sm' : 'border-slate-200 bg-white'
      }`}
    >
      <div className="flex items-center justify-between">
        <div>
          <h3 className="text-base font-semibold text-slate-900">{title}</h3>
          <p className="mt-2 text-sm leading-6 text-slate-500">{description}</p>
        </div>
        <span
          className={`rounded-full px-3 py-1 text-xs font-semibold uppercase ${
            selected ? 'bg-indigo-600 text-white' : 'bg-slate-100 text-slate-600'
          }`}
        >
          {status}
        </span>
      </div>
    </button>
  )
}
