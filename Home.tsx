import { useEffect, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { courses } from '../data/courses'
import type { Category } from '../types'
import { enroll, getCurrentUser, getEnrolled } from '../auth'
import Hero from '../components/Hero'
import Card from '../components/Card'
import SearchFilter from '../components/SearchFilter'

export default function Home() {
  const [query, setQuery] = useState<string>('')
  const [category, setCategory] = useState<Category | 'Все'>('Все')
  const [enrolled, setEnrolled] = useState<number[]>([])
  const navigate = useNavigate()

  // при открытии страницы читаем из localStorage записи текущего пользователя
  useEffect(() => {
    const user = getCurrentUser()
    if (user) setEnrolled(getEnrolled(user.email))
  }, [])

  function handleEnroll(id: number) {
    const user = getCurrentUser()
    if (!user) {
      navigate('/login')
      return
    }
    setEnrolled(enroll(user.email, id))
  }

  const filtered = courses.filter(
    (c) =>
      c.title.toLowerCase().includes(query.toLowerCase()) &&
      (category === 'Все' || c.category === category)
  )

  return (
    <>
      <Hero />
      <section className="max-w-6xl mx-auto px-4 py-10">
        <h2 className="text-2xl font-bold mb-6">Каталог курсов</h2>
        <SearchFilter
          query={query}
          onQueryChange={setQuery}
          category={category}
          onCategoryChange={setCategory}
        />
        {filtered.length === 0 ? (
          <p className="text-slate-500">Ничего не найдено. Измените запрос или выберите другую категорию.</p>
        ) : (
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {filtered.map((course) => (
              <Card
                key={course.id}
                course={course}
                onAdd={handleEnroll}
                enrolled={enrolled.includes(course.id)}
              />
            ))}
          </div>
        )}
      </section>
    </>
  )
}
