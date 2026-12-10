import { Link } from 'react-router-dom'
import Button from './Button'

export default function Hero() {
  return (
    <section className="bg-teal-800 text-white">
      <div className="max-w-6xl mx-auto px-4 py-16 md:py-24">
        <h1 className="text-3xl md:text-5xl font-bold max-w-2xl leading-tight">
          Учитесь в своём темпе: от первого урока до первого проекта
        </h1>
        <p className="mt-4 text-teal-100 max-w-xl">
          Восемь курсов по программированию, дизайну, языкам и маркетингу. Запишитесь на нужный и следите за прогрессом в личном кабинете.
        </p>
        <Link to="/register" className="inline-block mt-8">
          <Button className="bg-amber-400 text-slate-900 hover:bg-amber-300 focus:ring-amber-300">
            Создать аккаунт
          </Button>
        </Link>
      </div>
    </section>
  )
}
