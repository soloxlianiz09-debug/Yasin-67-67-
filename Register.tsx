import { useState } from 'react'
import type { FormEvent } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { getUsers, saveUsers } from '../auth'
import FormField from '../components/FormField'
import Button from '../components/Button'

export default function Register() {
  const [name, setName] = useState<string>('')
  const [email, setEmail] = useState<string>('')
  const [password, setPassword] = useState<string>('')
  const [repeat, setRepeat] = useState<string>('')
  const [error, setError] = useState<string>('')
  const navigate = useNavigate()

  function handleSubmit(e: FormEvent) {
    e.preventDefault()
    if (!name || !email || !password || !repeat) {
      setError('Заполните все поля')
      return
    }
    if (password.length < 6) {
      setError('Пароль должен быть не короче 6 символов')
      return
    }
    if (password !== repeat) {
      setError('Пароли не совпадают')
      return
    }
    const users = getUsers()
    if (users.some((u) => u.email === email)) {
      setError('Пользователь с таким e-mail уже существует')
      return
    }
    users.push({ name, email, password })
    saveUsers(users)
    navigate('/login')
  }

  return (
    <div className="max-w-md mx-auto px-4 py-12">
      <h1 className="text-2xl font-bold mb-6">Регистрация</h1>
      <form onSubmit={handleSubmit} className="space-y-4 bg-white p-6 rounded-xl border border-slate-200">
        <FormField label="Имя" value={name} onChange={setName} />
        <FormField label="E-mail" type="email" value={email} onChange={setEmail} />
        <FormField label="Пароль" type="password" value={password} onChange={setPassword} />
        <FormField label="Повторите пароль" type="password" value={repeat} onChange={setRepeat} />
        {error && <p className="text-red-600 text-sm">{error}</p>}
        <Button type="submit" className="w-full">Создать аккаунт</Button>
      </form>
      <p className="mt-4 text-sm text-slate-600">
        Уже есть аккаунт? <Link to="/login" className="text-teal-700 underline">Войдите</Link>
      </p>
    </div>
  )
}
