import { getCategoryColors, getCategoryIcon } from '../utils/categoryColors'

export default function CategoryBadge({ category, size = 'sm', showIcon = true }) {
  const colors = getCategoryColors(category)
  const icon = getCategoryIcon(category)
  
  const sizeClasses = {
    xs: 'text-xs px-1.5 py-0.5',
    sm: 'text-xs px-2 py-0.5',
    md: 'text-sm px-2.5 py-1',
    lg: 'text-base px-3 py-1.5'
  }

  return (
    <span className={`
      inline-flex items-center gap-1 rounded-full font-medium capitalize
      ${colors.bg} ${colors.text} ${sizeClasses[size]}
      transition-colors duration-200
    `}>
      {showIcon && <span className="text-xs">{icon}</span>}
      {category}
    </span>
  )
}
