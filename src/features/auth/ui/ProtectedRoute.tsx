import { Navigate, useLocation } from "react-router-dom"
import type { ReactNode } from "react"
import { useAppSelector } from "@app/store"

interface Props {
  children: ReactNode
}

export const ProtectedRoute = ({ children }: Props) => {
  const isAuth = useAppSelector((s) => Boolean(s.auth.user))
  const location = useLocation()

  if (!isAuth) {
    return <Navigate to="/auth/login" state={{ from: location.pathname }} replace />
  }

  return <>{children}</>
}
