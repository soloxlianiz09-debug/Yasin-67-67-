import { Search } from 'lucide-react'
import type { Category } from '../types'

interface SearchFilterProps {
  query: string
  onQueryChange: (value: string) => void
  category: Category | 'Все'
  onCategoryChange: (value: Category | 'Все') => void
}

const categories: (Category | 'Все')[] = ['Все', 'Программирование', 'Дизайн', 'Языки', 'Маркетинг']

export default function SearchFilter({ query, onQueryChange, category, onCategoryChange }: SearchFilterProps) {
  return (
    <div className="flex flex-col md:flex-row gap-3 mb-6">
      <div className="relative flex-1">
        <Search size={18} className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" />
        <input
          type="search"
          value={query}
          onChange={(e) => onQueryChange(e.target.value)}
          placeholder="Найти курс по названию"
          className="w-full rounded-lg border border-slate-300 pl-10 pr-3 py-2 focus:outline-none focus:ring-2 focus:ring-teal-600"
        />
      </div>
      <div className="flex flex-wrap gap-2">
        {categories.map((c) => (
          <button
            key={c}
            onClick={() => onCategoryChange(c)}
            className={`px-3 py-2 rounded-lg text-sm border transition-colors focus:outline-none focus:ring-2 focus:ring-teal-600 ${
              category === c
                ? 'bg-teal-700 text-white border-teal-700'
                : 'bg-white border-slate-300 hover:bg-slate-100'
            }`}
          >
            {c}
          </button>
        ))}
      </div>
    </div>
  )
}
