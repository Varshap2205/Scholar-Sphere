// dashboard/components/ModuleCard.tsx
import Card from '../../components/Card'
import Tooltip from '../../components/Tooltip'

interface ModuleCardProps {
  title: string
  description: string
  icon: string
  color: string
}

export default function ModuleCard({ title, description, icon, color }: ModuleCardProps) {
  return (
    <Card hoverable padding="lg" className={color}>
      <div className="flex items-start justify-between mb-4">
        <div className="text-4xl">{icon}</div>
        <Tooltip content="Click to open module">
          <button className="p-1 rounded hover:bg-white/50 transition">
            <svg className="w-5 h-5 text-slate-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 7l5 5m0 0l-5 5m5-5H6" />
            </svg>
          </button>
        </Tooltip>
      </div>
      <h3 className="text-xl font-medium text-slate-900 mb-2">{title}</h3>
      <p className="text-sm text-slate-600 leading-relaxed">{description}</p>
    </Card>
  )
}