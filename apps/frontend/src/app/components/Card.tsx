// components/Card.tsx
interface CardProps {
    children: React.ReactNode
    className?: string
    padding?: 'none' | 'sm' | 'md' | 'lg'
    hoverable?: boolean
  }
  
  export default function Card({
    children,
    className = '',
    padding = 'md',
    hoverable = false
  }: CardProps) {
    const paddingStyles = {
      none: '',
      sm: 'p-4',
      md: 'p-6',
      lg: 'p-8'
    }
  
    return (
      <div
        className={`bg-white rounded-lg border border-slate-200 ${paddingStyles[padding]} ${
          hoverable ? 'hover:shadow-lg hover:-translate-y-1 transition-all duration-200 cursor-pointer' : 'shadow-sm'
        } ${className}`}
      >
        {children}
      </div>
    )
  }