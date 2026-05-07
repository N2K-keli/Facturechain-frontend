import { useState } from 'react'
import { Link } from 'react-router-dom'
import { Lock, Mail, Eye, EyeOff } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { useAuth } from '@/hooks/useAuth'
import logo from '@/assets/logo.png'

export function LoginPage() {
  const { handleLogin, isPending, error } = useAuth()
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [showPassword, setShowPassword] = useState(false)

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    handleLogin({ email, password })
  }

  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-slate-700 via-slate-600 to-slate-700 p-4">
      <div className="w-full max-w-md">

        {/* Logo */}
        <div className="text-center mb-8">
          <div className="inline-flex flex-col items-center gap-3">
            <img src={logo} alt="FactureChain" className="w-24 h-24 object-contain" />
            <div>
              <h1 className="text-3xl font-bold text-white">FactureChain</h1>
              <p className="text-slate-300 text-sm">Portail Blockchain ENEO</p>
            </div>
          </div>
        </div>

        {/* Card */}
        <Card className="shadow-2xl">
          <CardHeader className="space-y-1">
            <CardTitle className="text-2xl">Bon Retour</CardTitle>
            <CardDescription>
              Connectez-vous pour accéder à votre compte électricité
            </CardDescription>
          </CardHeader>

          <CardContent>
            <form onSubmit={handleSubmit} className="space-y-4">

              {/* Error message */}
              {error && (
                <div className="bg-red-50 text-red-600 text-sm px-4 py-3 rounded-md border border-red-200">
                  {error}
                </div>
              )}

              {/* Email */}
              <div className="space-y-2">
                <Label htmlFor="email">Email</Label>
                <div className="relative">
                  <Mail className="absolute left-3 top-3 h-4 w-4 text-gray-400" />
                  <Input
                    id="email"
                    type="email"
                    placeholder="jean@example.com"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    className="pl-10"
                    required
                    disabled={isPending}
                  />
                </div>
              </div>

              {/* Password */}
              <div className="space-y-2">
                <Label htmlFor="password">Mot de Passe</Label>
                <div className="relative">
                  <Lock className="absolute left-3 top-3 h-4 w-4 text-gray-400" />
                  <Input
                    id="password"
                    type={showPassword ? 'text' : 'password'}
                    placeholder="••••••••"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    className="pl-10 pr-10"
                    required
                    disabled={isPending}
                  />
                  <button
                    type="button"
                    onClick={() => setShowPassword(!showPassword)}
                    className="absolute right-3 top-3 text-gray-400 hover:text-gray-600"
                  >
                    {showPassword ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
                  </button>
                </div>
              </div>

              {/* Remember me + Forgot */}
              <div className="flex items-center justify-between text-sm">
                <label className="flex items-center gap-2 cursor-pointer">
                  <input type="checkbox" className="rounded" />
                  <span className="text-gray-600">Se souvenir de moi</span>
                </label>
                <a href="#" className="text-slate-700 hover:underline">
                  Mot de passe oublié?
                </a>
              </div>

              {/* Submit */}
              <Button
                type="submit"
                className="w-full bg-slate-700 hover:bg-slate-600"
                disabled={isPending}
              >
                {isPending ? 'Connexion...' : 'Se Connecter'}
              </Button>

              {/* Register link */}
              <p className="text-center text-sm text-gray-600">
                Vous n'avez pas de compte?{' '}
                <Link to="/register" className="text-slate-700 hover:underline font-medium">
                  Inscrivez-vous ici
                </Link>
              </p>

            </form>
          </CardContent>
        </Card>

        <p className="text-center text-slate-300 text-sm mt-6">
          Sécurisé avec la technologie blockchain pour une transparence maximale
        </p>

      </div>
    </div>
  )
}