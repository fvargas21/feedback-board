import { useState, useEffect } from 'react'
import { useFeedbackActions } from '../context/FeedbackContext'

export default function VoteButton({ item }) {
  const { vote } = useFeedbackActions()
  const [isVoted, setIsVoted] = useState(false)
  const [isLoading, setIsLoading] = useState(false)

  // Cargar estado del voto desde localStorage
  useEffect(() => {
    const votedItems = JSON.parse(localStorage.getItem('votedItems') || '[]')
    setIsVoted(votedItems.includes(item.id))
  }, [item.id])

  const handleVote = async (e) => {
    e.stopPropagation() // Evitar que active el drag
    
    if (isLoading) return
    
    setIsLoading(true)
    
    try {
      const delta = isVoted ? -1 : 1
      await vote(item.id, delta)
      
      // Actualizar localStorage
      const votedItems = JSON.parse(localStorage.getItem('votedItems') || '[]')
      if (isVoted) {
        // Remover voto
        const newVotedItems = votedItems.filter(id => id !== item.id)
        localStorage.setItem('votedItems', JSON.stringify(newVotedItems))
      } else {
        // Agregar voto
        votedItems.push(item.id)
        localStorage.setItem('votedItems', JSON.stringify(votedItems))
      }
      
      setIsVoted(!isVoted)
    } catch (error) {
      console.error('Error voting:', error)
    } finally {
      setIsLoading(false)
    }
  }

  return (
    <button
      onClick={handleVote}
      disabled={isLoading}
      className={`text-xs font-medium rounded px-2 py-0.5 transition-all duration-200 transform hover:scale-105 active:scale-95 ${
        isVoted
          ? 'bg-indigo-100 text-indigo-700 dark:bg-indigo-800 dark:text-indigo-200 shadow-sm'
          : 'bg-slate-100 text-slate-600 dark:bg-slate-700 dark:text-slate-300 hover:bg-indigo-50 hover:text-indigo-600 dark:hover:bg-indigo-900/20 dark:hover:text-indigo-400'
      } ${isLoading ? 'opacity-50 cursor-not-allowed' : 'cursor-pointer'}`}
      title={isVoted ? 'Remove vote' : 'Vote for this feedback'}
    >
      <span className={`inline-block transition-transform duration-200 ${isVoted ? 'scale-110' : ''}`}>
        ▲
      </span>
      {' '}
      {item.votes ?? 0}
    </button>
  )
}
