export type Category = 'Программирование' | 'Дизайн' | 'Языки' | 'Маркетинг'

export interface Course {
  id: number
  title: string
  category: Category
  level: 'Новичок' | 'Средний' | 'Продвинутый'
  lessons: number
  price: number
}

export interface User {
  name: string
  email: string
  password: string
}
