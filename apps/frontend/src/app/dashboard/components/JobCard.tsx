// dashboard/components/JobCard.tsx
import Card from '../../components/Card'
import Button from '../../components/Button'

interface JobCardProps {
  title: string
  company: string
  location: string
  type: string
  posted: string
}

export default function JobCard({ title, company, location, type, posted }: JobCardProps) {
  return (
    <Card hoverable padding="md">
      <div className="flex items-start justify-between mb-3">
        <h3 className="text-lg font-medium text-slate-900">{title}</h3>
        <span className="px-2 py-1 text-xs bg-slate-100 text-slate-700 rounded">{type}</span>
      </div>
      <p className="text-base text-slate-700 mb-2">{company}</p>
      <div className="flex items-center space-x-2 text-sm text-slate-600 mb-4">
        <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
        </svg>
        <span>{location}</span>
      </div>
      <div className="flex items-center justify-between">
        <span className="text-xs text-slate-500">Posted {posted}</span>
        <Button variant="primary" size="sm">
          Apply Now →
        </Button>
      </div>
    </Card>
  )
}