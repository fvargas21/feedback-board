import { useDroppable } from '@dnd-kit/core'
import { SortableContext, verticalListSortingStrategy } from '@dnd-kit/sortable'
import SortableKanbanCard from './SortableKanbanCard'

export default function KanbanColumn({ title, status, items }) {
  const { setNodeRef, isOver } = useDroppable({
    id: status,
  })

  const itemIds = items.map(item => item.id)

  return (
    <div className="flex-1 min-w-[260px]">
      <div className="mb-3 flex items-center justify-between">
        <h2 className="text-sm font-semibold uppercase tracking-wide text-slate-500">{title}</h2>
        <span className="bg-slate-200 dark:bg-slate-700 text-slate-600 dark:text-slate-300 text-xs font-medium px-2 py-1 rounded-full">
          {items.length}
        </span>
      </div>
      <div 
        ref={setNodeRef}
        className={`space-y-3 min-h-[200px] p-2 rounded-lg border-2 border-dashed transition-all duration-200 ease-out ${
          isOver 
            ? 'border-indigo-400 bg-indigo-50/80 dark:border-indigo-500 dark:bg-indigo-900/30 scale-[1.02]' 
            : 'border-transparent'
        }`}
      >
        <SortableContext items={itemIds} strategy={verticalListSortingStrategy}>
          {items.map((item) => (
            <SortableKanbanCard key={item.id} item={item} />
          ))}
        </SortableContext>
      </div>
    </div>
  )
}
