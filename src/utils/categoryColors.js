// Configuración de colores para categorías
export const CATEGORY_COLORS = {
  bug: {
    bg: 'bg-red-100 dark:bg-red-900/30',
    text: 'text-red-700 dark:text-red-300',
    border: 'border-red-200 dark:border-red-800'
  },
  feature: {
    bg: 'bg-blue-100 dark:bg-blue-900/30',
    text: 'text-blue-700 dark:text-blue-300',
    border: 'border-blue-200 dark:border-blue-800'
  },
  enhancement: {
    bg: 'bg-green-100 dark:bg-green-900/30',
    text: 'text-green-700 dark:text-green-300',
    border: 'border-green-200 dark:border-green-800'
  },
  ui: {
    bg: 'bg-purple-100 dark:bg-purple-900/30',
    text: 'text-purple-700 dark:text-purple-300',
    border: 'border-purple-200 dark:border-purple-800'
  },
  ux: {
    bg: 'bg-amber-100 dark:bg-amber-900/30',
    text: 'text-amber-700 dark:text-amber-300',
    border: 'border-amber-200 dark:border-amber-800'
  }
}

// Función helper para obtener los colores de una categoría
export function getCategoryColors(category) {
  return CATEGORY_COLORS[category] || CATEGORY_COLORS.feature // fallback a feature si no existe
}

// Función para obtener el emoji/icono de una categoría
export function getCategoryIcon(category) {
  const icons = {
    bug: '🐛',
    feature: '✨',
    enhancement: '🚀',
    ui: '🎨',
    ux: '👥'
  }
  return icons[category] || '📝'
}
