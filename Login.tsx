import { useState } from 'react'
import type { FormEvent } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { getUsers, setCurrentUser } from '../auth'
import FormField from '../components/FormField'
import Button from '../components/Button'

export default function Login() {
  const [email, setEmail] = useState<string>('')
  const [password, setPassword] = useState<string>('')
  const [error, setError] = useState<string>('')
  const navigate = useNavigate()

  function handleSubmit(e: FormEvent) {
    e.preventDefault()
    if (!email || !password) {
      setError('Заполните e-mail и пароль')
      return
    }
    const user = getUsers().find((u) => u.email === email && u.password === password)
    if (!user) {
      setError('Неверный e-mail или пароль')
      return
    }
    setCurrentUser(user)
    navigate('/dashboard')
  }

  return (
    <div className="max-w-md mx-auto px-4 py-12">
      <h1 className="text-2xl font-bold mb-6">Вход</h1>
      <form onSubmit={handleSubmit} className="space-y-4 bg-white p-6 rounded-xl border border-slate-200">
        <FormField label="E-mail" type="email" value={email} onChange={setEmail} />
        <FormField label="Пароль" type="password" value={password} onChange={setPassword} />
        {error && <p className="text-red-600 text-sm">{error}</p>}
        <Button type="submit" className="w-full">Войти</Button>
      </form>
      <p className="mt-4 text-sm text-slate-600">
        Нет аккаунта? <Link to="/register" className="text-teal-700 underline">Зарегистрируйтесь</Link>
      </p>
    </div>
  )
}
