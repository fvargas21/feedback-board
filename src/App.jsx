import { FeedbackProvider } from './context/FeedbackContext'
import Header from './components/Header'
import KanbanBoard from './components/KanbanBoard'

export default function App() {
  return (
    <FeedbackProvider>
      <div className="min-h-screen bg-slate-100 text-slate-900 dark:bg-slate-900 dark:text-slate-100">
        <div className="max-w-7xl mx-auto px-4 py-8">
          <Header />
          <KanbanBoard />
        </div>
      </div>
    </FeedbackProvider>
  )
}
