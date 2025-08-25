import { useSortable } from '@dnd-kit/sortable'
import { CSS } from '@dnd-kit/utilities'
import VoteButton from './VoteButton'
import CategoryBadge from './CategoryBadge'

export default function SortableKanbanCard({ item }) {
  const {
    attributes,
    listeners,
    setNodeRef,
    transform,
    isDragging,
  } = useSortable({
    id: item.id,
    transition: {
      duration: 150,
      easing: 'ease-out',
    },
  })

  const style = {
    transform: CSS.Transform.toString(transform),
  }

  return (
    <div 
      ref={setNodeRef} 
      style={style}
      {...listeners} 
      {...attributes}
      className={`rounded-lg bg-white shadow p-4 border border-slate-200 dark:bg-slate-800 dark:border-slate-700 cursor-grab will-change-transform ${
        isDragging 
          ? 'opacity-30 z-50' 
          : 'hover:shadow-md transition-shadow duration-150 ease-out'
      }`}
    >
      <div className="flex items-start justify-between gap-2 mb-2">
        <h3 className="font-semibold text-slate-800 dark:text-slate-100 leading-tight">{item.title}</h3>
        <CategoryBadge category={item.category} />
      </div>
      <p className="text-sm text-slate-600 dark:text-slate-300 mb-3 leading-relaxed">{item.description}</p>
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-3">
          <span className="text-xs uppercase tracking-wide text-slate-500 font-medium">{item.status}</span>
          <div className="flex items-center gap-1 text-slate-500">
            <svg className="w-3 h-3" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 12h.01M12 12h.01M16 12h.01M21 12c0 4.418-4.03 8-9 8a9.863 9.863 0 01-4.255-.949L3 20l1.395-3.72C3.512 15.042 3 13.574 3 12c0-4.418 4.03-8 9-8s9 3.582 9 8z" />
            </svg>
            <span className="text-xs font-medium">{item.comments?.length || 0}</span>
          </div>
        </div>
        <VoteButton item={item} />
      </div>
    </div>
  )
}
