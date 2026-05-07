import { AuthProvider } from './context/AuthContext'
import { AppRouter } from './routes/AppRouter'
import { Toaster } from 'sonner'

export default function App() {
  return (
    <AuthProvider>
      <AppRouter />
      <Toaster richColors position="top-right" />
    </AuthProvider>
  )
}