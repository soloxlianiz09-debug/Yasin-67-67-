import { BookOpen, Clock, Code, Languages, Megaphone, Palette } from 'lucide-react'
import type { Category, Course } from '../types'
import Button from './Button'

interface CardProps {
  course: Course
  onAdd?: (id: number) => void
  enrolled?: boolean
}

const categoryStyle: Record<Category, { bg: string; icon: typeof Code }> = {
  Программирование: { bg: 'bg-sky-700', icon: Code },
  Дизайн: { bg: 'bg-rose-700', icon: Palette },
  Языки: { bg: 'bg-amber-600', icon: Languages },
  Маркетинг: { bg: 'bg-emerald-700', icon: Megaphone },
}

export default function Card({ course, onAdd, enrolled = false }: CardProps) {
  const { bg, icon: Icon } = categoryStyle[course.category]

  return (
    <article className="bg-white rounded-xl border border-slate-200 overflow-hidden flex flex-col hover:shadow-md transition-shadow">
      <div className={`${bg} h-32 flex items-center justify-center text-white`}>
        <Icon size={48} />
      </div>
      <div className="p-4 flex flex-col flex-1">
        <p className="text-sm text-slate-500">{course.category}</p>
        <h3 className="font-semibold mt-1">{course.title}</h3>
        <p className="mt-2 text-sm text-slate-600 flex items-center gap-4">
          <span className="flex items-center gap-1"><BookOpen size={14} />{course.lessons} уроков</span>
          <span className="flex items-center gap-1"><Clock size={14} />{course.level}</span>
        </p>
        <p className="mt-3 text-teal-800 font-semibold">{course.price} сом</p>
        {onAdd && (
          <Button
            className="mt-auto"
            onClick={() => onAdd(course.id)}
            disabled={enrolled}
          >
            {enrolled ? 'Вы записаны' : 'Записаться'}
          </Button>
        )}
      </div>
    </article>
  )
}
