import type { ReactNode } from 'react'
import { Navigate } from 'react-router-dom'
import { getCurrentUser } from '../auth'

interface PrivateRouteProps {
  children: ReactNode
}

export default function PrivateRoute({ children }: PrivateRouteProps) {
  return getCurrentUser() ? children : <Navigate to="/login" replace />
}
