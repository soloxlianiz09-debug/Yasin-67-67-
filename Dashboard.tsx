import { useEffect, useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { courses } from '../data/courses'
import type { User } from '../types'
import { getCurrentUser, getEnrolled, logout } from '../auth'
import Card from '../components/Card'
import Button from '../components/Button'

export default function Dashboard() {
  const [user, setUser] = useState<User | null>(null)
  const [enrolled, setEnrolled] = useState<number[]>([])
  const navigate = useNavigate()

  useEffect(() => {
    const current = getCurrentUser()
    setUser(current)
    if (current) setEnrolled(getEnrolled(current.email))
  }, [])

  function handleLogout() {
    logout()
    navigate('/')
  }

  const myCourses = courses.filter((c) => enrolled.includes(c.id))
  const total = myCourses.reduce((sum, c) => sum + c.price, 0)

  return (
    <div className="max-w-6xl mx-auto px-4 py-10">
      <div className="flex flex-wrap items-center justify-between gap-4 mb-8">
        <div>
          <h1 className="text-2xl font-bold">Здравствуйте, {user?.name}!</h1>
          <p className="text-slate-600">
            Курсов: {myCourses.length}. Общая стоимость: {total} сом.
          </p>
        </div>
        <Button variant="outline" onClick={handleLogout}>Выйти</Button>
      </div>

      <h2 className="text-xl font-semibold mb-4">Мои курсы</h2>
      {myCourses.length === 0 ? (
        <p className="text-slate-500">
          Вы пока не записаны ни на один курс.{' '}
          <Link to="/" className="text-teal-700 underline">Выберите курс в каталоге</Link>
        </p>
      ) : (
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {myCourses.map((course) => (
            <Card key={course.id} course={course} />
          ))}
        </div>
      )}
    </div>
  )
}
