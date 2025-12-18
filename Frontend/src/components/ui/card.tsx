import type { ReactNode } from 'react'

interface CardProps {
  children: ReactNode
  className?: string
  onClick?: () => void
  interactive?: boolean
  hover?: 'subtle' | 'lift' | 'glow'
}

export function Card({
  children,
  className = '',
  onClick,
  interactive = false,
  hover = 'subtle'
}: CardProps) {
  const baseClasses = 'bg-white dark:bg-slate-950 rounded-xl border border-slate-200 dark:border-slate-800 p-6 transition-all duration-300'

  const hoverStyles = {
    subtle: 'hover:shadow-lg hover:border-slate-300 dark:hover:border-slate-700',
    lift: 'hover:shadow-2xl hover:-translate-y-1 hover:border-slate-300 dark:hover:border-slate-700',
    glow: 'hover:shadow-2xl hover:shadow-blue-500/20 dark:hover:shadow-blue-500/30 hover:border-blue-300 dark:hover:border-blue-700'
  }

  const interactiveClasses = interactive ? `cursor-pointer ${hoverStyles[hover]}` : ''

  return (
    <div className={`${baseClasses} ${interactiveClasses} ${className}`} onClick={onClick}>
      {children}
    </div>
  )
}
