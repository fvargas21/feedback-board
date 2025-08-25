import { useMemo, useState } from 'react'
import { DndContext, DragOverlay, closestCorners, useSensor, useSensors, PointerSensor } from '@dnd-kit/core'
import { arrayMove } from '@dnd-kit/sortable'
import { useFeedbackState, useFeedbackActions } from '../context/FeedbackContext'
import KanbanColumn from './KanbanColumn'
import SortableKanbanCard from './SortableKanbanCard'

const STATUS_LABELS = {
  open: 'Open',
  'in-progress': 'In Progress',
  completed: 'Completed',
}

export default function KanbanBoard() {
  const { items, filters } = useFeedbackState()
  const { move, reorderItems } = useFeedbackActions()
  const [activeId, setActiveId] = useState(null)
  
  const sensors = useSensors(
    useSensor(PointerSensor, {
      activationConstraint: {
        distance: 3, // Reducido para ser más responsivo
      },
    })
  )

  const filtered = useMemo(() => {
    let list = items
    if (filters.category && filters.category !== 'all') {
      list = list.filter((i) => i.category === filters.category)
    }
    return list
  }, [items, filters])

  const byStatus = useMemo(() => {
    return Object.keys(STATUS_LABELS).reduce((acc, s) => {
      acc[s] = filtered.filter((i) => (filters.status && filters.status !== 'all' ? i.status === filters.status : i.status === s))
      return acc
    }, {})
  }, [filtered, filters])

  return (
    <DndContext 
      sensors={sensors}
      collisionDetection={closestCorners}
      onDragStart={handleDragStart}
      onDragOver={handleDragOver}
      onDragEnd={handleDragEnd}
    >
      <div className="grid gap-6 md:grid-cols-3">
        {Object.entries(STATUS_LABELS).map(([key, label]) => (
          <div key={key} className="bg-slate-50 dark:bg-slate-900/40 rounded-xl p-4 border border-slate-200 dark:border-slate-700">
            <KanbanColumn title={label} status={key} items={byStatus[key] || []} />
          </div>
        ))}
      </div>
      
      <DragOverlay 
        dropAnimation={{
          duration: 150,
          easing: 'ease-out',
        }}
      >
        {activeId ? (
          <div className="rotate-2 scale-105 shadow-xl opacity-95">
            <SortableKanbanCard item={items.find(item => item.id === activeId)} />
          </div>
        ) : null}
      </DragOverlay>
    </DndContext>
  )

  function handleDragStart(event) {
    setActiveId(event.active.id)
  }

  function handleDragOver(event) {
    const { active, over } = event
    
    if (!over) return
    
    const activeId = active.id
    const overId = over.id
    
    const activeItem = items.find(item => item.id === activeId)
    if (!activeItem) return

    // Si el over es un status (columna), no hacer nada aquí
    if (Object.keys(STATUS_LABELS).includes(overId)) {
      return
    }

    // Solo hacer optimistic updates si es reordenamiento dentro de la misma columna
    const overItem = items.find(item => item.id === overId)
    if (!overItem) return
    
    // Solo reordenar si están en la misma columna
    if (activeItem.status === overItem.status) {
      const activeIndex = items.findIndex(item => item.id === activeId)
      const overIndex = items.findIndex(item => item.id === overId)
      
      if (activeIndex !== overIndex) {
        const newItems = arrayMove(items, activeIndex, overIndex)
        reorderItems(newItems)
      }
    }
  }

  async function handleDragEnd(event) {
    const { active, over } = event
    
    setActiveId(null)
    
    if (!over) return
    
    const activeId = active.id
    const overId = over.id
    
    const activeItem = items.find(item => item.id === activeId)
    if (!activeItem) return

    // Caso 1: Drop directo en una columna (status)
    if (Object.keys(STATUS_LABELS).includes(overId)) {
      if (activeItem.status !== overId) {
        await move(activeId, overId)
      }
      return
    }

    // Caso 2: Drop en otro item
    const overItem = items.find(item => item.id === overId)
    if (!overItem) return

    // Si están en diferentes columnas, mover a la nueva columna
    if (activeItem.status !== overItem.status) {
      await move(activeId, overItem.status)
      return
    }
  }
}
