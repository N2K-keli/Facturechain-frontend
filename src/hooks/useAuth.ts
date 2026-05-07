import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { authApi } from '../api/auth.api'
import { useAuthContext } from '../context/AuthContext'
import type { LoginPayload, RegisterPayload } from '../types/user.types'

export function useAuth() {
  const { login, logout, user, isAuthenticated, isLoading } = useAuthContext()
  const navigate = useNavigate()
  const [error, setError] = useState<string | null>(null)
  const [isPending, setIsPending] = useState(false)

  const handleLogin = async (payload: LoginPayload) => {
    try {
      setIsPending(true)
      setError(null)
      const { user, token } = await authApi.login(payload)
      login(user, token)
      // Redirect based on role
      if (user.role === 'OPERATEUR') {
        navigate('/operator')
      } else {
        navigate('/')
      }
    } catch (err: unknown) {
      const message =
        err instanceof Error ? err.message : 'Identifiants incorrects'
      setError(message)
    } finally {
      setIsPending(false)
    }
  }

  const handleRegister = async (payload: RegisterPayload) => {
    try {
      setIsPending(true)
      setError(null)
      const { user, token } = await authApi.register(payload)
      login(user, token)
      navigate('/')
    } catch (err: unknown) {
      const message =
        err instanceof Error ? err.message : 'Erreur lors de la création du compte'
      setError(message)
    } finally {
      setIsPending(false)
    }
  }

  const handleLogout = () => {
    logout()
    navigate('/login')
  }

  return {
    user,
    isAuthenticated,
    isLoading,
    isPending,
    error,
    handleLogin,
    handleRegister,
    handleLogout,
  }
}