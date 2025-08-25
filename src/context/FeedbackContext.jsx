import { createContext, useContext, useEffect, useReducer, useMemo } from 'react'
import { nanoid } from 'nanoid'

const FeedbackStateContext = createContext(null)
const FeedbackDispatchContext = createContext(null)

// Datos iniciales que siempre se mantienen al refrescar
const MOCK_DATA = [
  {
    id: "demo-1",
    title: "Mejorar el rendimiento de la página de inicio",
    description: "La página tarda mucho en cargar, especialmente las imágenes. Sería genial optimizar esto para mejorar la experiencia del usuario.",
    category: "enhancement",
    status: "open",
    votes: 12,
    comments: [
      {
        id: "c1",
        author: "Ana García",
        message: "Totalmente de acuerdo, es muy lento en móviles"
      }
    ]
  },
  {
    id: "demo-2",
    title: "Añadir modo oscuro",
    description: "Implementar tema oscuro para mejorar la experiencia de usuario durante la noche y reducir el cansancio visual.",
    category: "feature",
    status: "in-progress",
    votes: 8,
    comments: [
      {
        id: "c2",
        author: "Carlos López",
        message: "¡Excelente idea! Lo necesitamos urgentemente"
      },
      {
        id: "c3",
        author: "María Rodríguez",
        message: "¿Tendrá toggle automático según la hora del día?"
      }
    ]
  },
  {
    id: "demo-3",
    title: "Bug en el formulario de contacto",
    description: "El botón de envío no funciona correctamente en dispositivos móviles cuando se usa Safari.",
    category: "bug",
    status: "completed",
    votes: 15,
    comments: []
  }
]

const initialState = {
  items: MOCK_DATA,
  categories: ['bug', 'feature', 'enhancement', 'ui', 'ux'],
  statuses: ['open', 'in-progress', 'completed'],
  filters: { category: 'all', status: 'all' },
  loading: false,
  error: null,
}

function reducer(state, action) {
  switch (action.type) {
    case 'loading':
      return { ...state, loading: true, error: null }
    case 'error':
      return { ...state, loading: false, error: action.error }
    case 'reset-to-mock':
      return { ...state, loading: false, items: MOCK_DATA }
    case 'set-data':
      return { ...state, loading: false, items: action.items }
    case 'create':
      return { ...state, items: [action.item, ...state.items] }
    case 'vote':
      return {
        ...state,
        items: state.items.map((it) => (it.id === action.id ? { ...it, votes: (it.votes ?? 0) + action.delta } : it)),
      }
    case 'update':
      return { ...state, items: state.items.map((it) => (it.id === action.item.id ? action.item : it)) }
    case 'reorder':
      return {
        ...state,
        items: action.items,
      }
    case 'filter':
      return { ...state, filters: { ...state.filters, ...action.patch } }
    default:
      return state
  }
}

export function FeedbackProvider({ children }) {
  const [state, dispatch] = useReducer(reducer, initialState)

  useEffect(() => {
    //inicializar con datos mock
    dispatch({ type: 'reset-to-mock' })
  }, [])

  const value = useMemo(() => state, [state])
  return (
    <FeedbackDispatchContext.Provider value={dispatch}>
      <FeedbackStateContext.Provider value={value}>{children}</FeedbackStateContext.Provider>
    </FeedbackDispatchContext.Provider>
  )
}

export function useFeedbackState() {
  const ctx = useContext(FeedbackStateContext)
  if (!ctx) throw new Error('useFeedbackState must be used within FeedbackProvider')
  return ctx
}

export function useFeedbackDispatch() {
  const ctx = useContext(FeedbackDispatchContext)
  if (!ctx) throw new Error('useFeedbackDispatch must be used within FeedbackProvider')
  return ctx
}

export function useFeedbackActions() {
  const dispatch = useFeedbackDispatch()
  const state = useFeedbackState()
  
  return {
    async create(data) {
      const item = {
        id: nanoid(6),
        votes: 0,
        comments: [],
        status: 'open',
        ...data,
      }
      dispatch({ type: 'create', item })
    },
    async vote(id, delta) {
      dispatch({ type: 'vote', id, delta })
    },
    async move(id, status) {
      const currentItems = state?.items || []
      const current = currentItems.find(item => item.id === id)
      if (current) {
        const updated = { ...current, status }
        dispatch({ type: 'update', item: updated })
      }
    },
    reorderItems(newItems) {
      dispatch({ type: 'reorder', items: newItems })
    },
    async addComment(id, comment) {
      const currentItems = state?.items || []
      const current = currentItems.find(item => item.id === id)
      if (current) {
        const updated = { ...current, comments: [...(current.comments ?? []), { id: nanoid(6), ...comment }] }
        dispatch({ type: 'update', item: updated })
      }
    },
    setFilter(patch) {
      dispatch({ type: 'filter', patch })
    },
    resetToMockData() {
      dispatch({ type: 'reset-to-mock' })
    }
  }
}