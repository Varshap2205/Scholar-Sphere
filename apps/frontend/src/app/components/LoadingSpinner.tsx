// components/LoadingSpinner.tsx
interface LoadingSpinnerProps {
    size?: 'sm' | 'md' | 'lg'
    color?: 'blue' | 'slate' | 'white'
    centered?: boolean
  }
  
  export default function LoadingSpinner({
    size = 'md',
    color = 'blue',
    centered = true
  }: LoadingSpinnerProps) {
    const sizes = {
      sm: 'w-5 h-5',
      md: 'w-8 h-8',
      lg: 'w-12 h-12'
    }
  
    const colors = {
      blue: 'border-blue-600',
      slate: 'border-slate-600',
      white: 'border-white'
    }
  
    const spinner = (
      <div
        className={`${sizes[size]} border-4 ${colors[color]} border-t-transparent rounded-full animate-spin`}
      ></div>
    )
  
    if (centered) {
      return (
        <div className="flex items-center justify-center w-full h-full min-h-[200px]">
          {spinner}
        </div>
      )
    }
  
    return spinner
  }