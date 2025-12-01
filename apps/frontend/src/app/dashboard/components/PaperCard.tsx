// dashboard/components/PaperCard.tsx
import Card from '../../components/Card'
import Button from '../../components/Button'

interface PaperCardProps {
  title: string
  authors: string
  venue: string
  citations: number
  summary: string
}

export default function PaperCard({ title, authors, venue, citations, summary }: PaperCardProps) {
  return (
    <Card hoverable padding="md">
      <h3 className="text-lg font-medium text-slate-900 mb-2 leading-snug">{title}</h3>
      <div className="flex items-center space-x-3 text-sm text-slate-600 mb-3">
        <span>{authors}</span>
        <span>•</span>
        <span>{venue}</span>
      </div>
      <p className="text-sm text-slate-600 mb-4 leading-relaxed">{summary}</p>
      <div className="flex items-center justify-between">
        <span className="text-xs text-slate-500">{citations.toLocaleString()} citations</span>
        <Button variant="outline" size="sm">
          View Details →
        </Button>
      </div>
    </Card>
  )
}