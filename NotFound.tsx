import { Link } from 'react-router-dom'

export default function NotFound() {
  return (
    <div className="max-w-md mx-auto px-4 py-20 text-center">
      <h1 className="text-5xl font-bold text-teal-800">404</h1>
      <p className="mt-4 text-slate-600">Такой страницы нет. Возможно, ссылка устарела.</p>
      <Link to="/" className="inline-block mt-6 text-teal-700 underline">Вернуться на главную</Link>
    </div>
  )
}
