import { useState } from 'react'
import { Link } from 'react-router-dom'
import { Lock, Mail, User, Phone, MapPin, Zap, CreditCard, Eye, EyeOff } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { useAuth } from '@/hooks/useAuth'
import logo from '@/assets/logo.png'

export function RegisterPage() {
  const { handleRegister, isPending, error } = useAuth()
  const [showPassword, setShowPassword] = useState(false)
  const [showConfirm, setShowConfirm] = useState(false)
  const [passwordError, setPasswordError] = useState('')
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    address: '',
    meterNumber: '',
    idCard: '',
    password: '',
    confirmPassword: '',
  })

  const handleChange = (field: string, value: string) => {
    setFormData((prev) => ({ ...prev, [field]: value }))
    if (field === 'confirmPassword' || field === 'password') {
      setPasswordError('')
    }
  }

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    if (formData.password !== formData.confirmPassword) {
      setPasswordError('Les mots de passe ne correspondent pas')
      return
    }
    const { confirmPassword: _, ...payload } = formData
    handleRegister(payload)
  }

  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-slate-700 via-slate-600 to-slate-700 p-4">
      <div className="w-full max-w-2xl">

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
            <CardTitle className="text-2xl">Créer un Compte</CardTitle>
            <CardDescription>
              Inscrivez-vous pour commencer à surveiller votre consommation d'électricité
            </CardDescription>
          </CardHeader>

          <CardContent>
            <form onSubmit={handleSubmit} className="space-y-4">

              {/* API error */}
              {error && (
                <div className="bg-red-50 text-red-600 text-sm px-4 py-3 rounded-md border border-red-200">
                  {error}
                </div>
              )}

              <div className="grid md:grid-cols-2 gap-4">

                {/* Name */}
                <div className="space-y-2">
                  <Label htmlFor="name">Nom Complet</Label>
                  <div className="relative">
                    <User className="absolute left-3 top-3 h-4 w-4 text-gray-400" />
                    <Input
                      id="name"
                      placeholder="Jean Dupont"
                      value={formData.name}
                      onChange={(e) => handleChange('name', e.target.value)}
                      className="pl-10"
                      required
                      disabled={isPending}
                    />
                  </div>
                </div>

                {/* Email */}
                <div className="space-y-2">
                  <Label htmlFor="email">Adresse Email</Label>
                  <div className="relative">
                    <Mail className="absolute left-3 top-3 h-4 w-4 text-gray-400" />
                    <Input
                      id="email"
                      type="email"
                      placeholder="jean@example.com"
                      value={formData.email}
                      onChange={(e) => handleChange('email', e.target.value)}
                      className="pl-10"
                      required
                      disabled={isPending}
                    />
                  </div>
                </div>

                {/* Phone */}
                <div className="space-y-2">
                  <Label htmlFor="phone">Numéro de Téléphone</Label>
                  <div className="relative">
                    <Phone className="absolute left-3 top-3 h-4 w-4 text-gray-400" />
                    <Input
                      id="phone"
                      type="tel"
                      placeholder="+237 6XX XXX XXX"
                      value={formData.phone}
                      onChange={(e) => handleChange('phone', e.target.value)}
                      className="pl-10"
                      required
                      disabled={isPending}
                    />
                  </div>
                </div>

                {/* Address */}
                <div className="space-y-2">
                  <Label htmlFor="address">Adresse de Service</Label>
                  <div className="relative">
                    <MapPin className="absolute left-3 top-3 h-4 w-4 text-gray-400" />
                    <Input
                      id="address"
                      placeholder="Douala, Cameroun"
                      value={formData.address}
                      onChange={(e) => handleChange('address', e.target.value)}
                      className="pl-10"
                      required
                      disabled={isPending}
                    />
                  </div>
                </div>

                {/* Meter number */}
                <div className="space-y-2">
                  <Label htmlFor="meterNumber">Numéro de Compteur</Label>
                  <div className="relative">
                    <Zap className="absolute left-3 top-3 h-4 w-4 text-gray-400" />
                    <Input
                      id="meterNumber"
                      placeholder="MTR-123456789"
                      value={formData.meterNumber}
                      onChange={(e) => handleChange('meterNumber', e.target.value)}
                      className="pl-10"
                      required
                      disabled={isPending}
                    />
                  </div>
                </div>

                {/* ID card */}
                <div className="space-y-2">
                  <Label htmlFor="idCard">Carte d'Identité</Label>
                  <div className="relative">
                    <CreditCard className="absolute left-3 top-3 h-4 w-4 text-gray-400" />
                    <Input
                      id="idCard"
                      placeholder="CNI ou Numéro de Passeport"
                      value={formData.idCard}
                      onChange={(e) => handleChange('idCard', e.target.value)}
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
                      value={formData.password}
                      onChange={(e) => handleChange('password', e.target.value)}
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

                {/* Confirm password */}
                <div className="space-y-2">
                  <Label htmlFor="confirmPassword">Confirmer le Mot de Passe</Label>
                  <div className="relative">
                    <Lock className="absolute left-3 top-3 h-4 w-4 text-gray-400" />
                    <Input
                      id="confirmPassword"
                      type={showConfirm ? 'text' : 'password'}
                      placeholder="••••••••"
                      value={formData.confirmPassword}
                      onChange={(e) => handleChange('confirmPassword', e.target.value)}
                      className="pl-10 pr-10"
                      required
                      disabled={isPending}
                    />
                    <button
                      type="button"
                      onClick={() => setShowConfirm(!showConfirm)}
                      className="absolute right-3 top-3 text-gray-400 hover:text-gray-600"
                    >
                      {showConfirm ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
                    </button>
                  </div>
                </div>

              </div>

              {/* Password mismatch error */}
              {passwordError && (
                <p className="text-red-500 text-sm">{passwordError}</p>
              )}

              {/* Terms */}
              <div className="flex items-start gap-2 text-sm">
                <input type="checkbox" className="mt-1 rounded" required />
                <span className="text-gray-600">
                  J'accepte les{' '}
                  <a href="#" className="text-slate-700 hover:underline">
                    Conditions d'Utilisation
                  </a>{' '}
                  et la{' '}
                  <a href="#" className="text-slate-700 hover:underline">
                    Politique de Confidentialité
                  </a>
                </span>
              </div>

              {/* Submit */}
              <Button
                type="submit"
                className="w-full bg-slate-700 hover:bg-slate-600"
                disabled={isPending}
              >
                {isPending ? 'Création en cours...' : 'Créer un Compte'}
              </Button>

              {/* Login link */}
              <p className="text-center text-sm text-gray-600">
                Vous avez déjà un compte?{' '}
                <Link to="/login" className="text-slate-700 hover:underline font-medium">
                  Connectez-vous ici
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