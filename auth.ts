import type { User } from './types'

export function getUsers(): User[] {
  return JSON.parse(localStorage.getItem('users') || '[]') as User[]
}

export function saveUsers(users: User[]): void {
  localStorage.setItem('users', JSON.stringify(users))
}

export function getCurrentUser(): User | null {
  const raw = localStorage.getItem('currentUser')
  return raw ? (JSON.parse(raw) as User) : null
}

export function setCurrentUser(user: User): void {
  localStorage.setItem('currentUser', JSON.stringify(user))
}

export function logout(): void {
  localStorage.removeItem('currentUser')
}

export function getEnrolled(email: string): number[] {
  return JSON.parse(localStorage.getItem(`enrolled:${email}`) || '[]') as number[]
}

export function enroll(email: string, courseId: number): number[] {
  const list = getEnrolled(email)
  if (!list.includes(courseId)) list.push(courseId)
  localStorage.setItem(`enrolled:${email}`, JSON.stringify(list))
  return list
}
