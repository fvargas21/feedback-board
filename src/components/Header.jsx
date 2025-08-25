import { useState } from 'react'
import { useFeedbackActions, useFeedbackState } from '../context/FeedbackContext'
import CreateFeedbackModal from './CreateFeedbackModal'
import CustomSelect from './CustomSelect'

export default function Header() {
    const { filters } = useFeedbackState()
    const { setFilter } = useFeedbackActions()
    const [isModalOpen, setIsModalOpen] = useState(false)
    
    const categoryOptions = [
        { value: 'all', label: 'Todas las categorías' },
        { value: 'bug', label: 'Bug', category: 'bug' },
        { value: 'feature', label: 'Feature', category: 'feature' },
        { value: 'enhancement', label: 'Enhancement', category: 'enhancement' },
        { value: 'ui', label: 'UI', category: 'ui' },
        { value: 'ux', label: 'UX', category: 'ux' },
    ]
    
    return (
        <>
            <header className="mb-6 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
                <div>
                    <h1 className="text-2xl font-bold tracking-tight">Feedback Board</h1>
                    <p className='text-sm text-slate-600 dark:text-slate-300'>Share ideas, vote on suggestions, and help improve our platform</p>
                </div>
                <div className="flex flex-wrap gap-2">
                    <div className="min-w-[200px]">
                        <CustomSelect
                            value={filters.category}
                            onChange={(value) => setFilter({ category: value })}
                            options={categoryOptions}
                            placeholder="Filtrar por categoría"
                        />
                    </div>
                    <button
                        onClick={() => setIsModalOpen(true)}
                        className="px-4 py-2 bg-indigo-600 text-white rounded-lg hover:bg-indigo-700 transition-colors text-sm font-medium whitespace-nowrap"
                    >
                        + Create Feedback
                    </button>
                </div>
            </header>
            
            <CreateFeedbackModal 
                isOpen={isModalOpen} 
                onClose={() => setIsModalOpen(false)} 
            />
        </>
    )
}
