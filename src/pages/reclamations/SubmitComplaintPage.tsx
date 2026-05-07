import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { AlertCircle, FileText, Zap, DollarSign, WifiOff } from 'lucide-react'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { Textarea } from '@/components/ui/textarea'
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select'
import { toast } from 'sonner'
import { useAuth } from '@/hooks/useAuth'

const categories = [
  { value: 'overbilling', label: 'Surfacturation / Frais Incorrects', icon: DollarSign },
  { value: 'outage', label: 'Panne de Courant', icon: WifiOff },
  { value: 'meter', label: 'Erreur de Compteur / Relevé', icon: Zap },
  { value: 'billing', label: 'Erreur de Facture', icon: FileText },
  { value: 'other', label: 'Autres Problèmes', icon: AlertCircle },
]

export function SubmitComplaintPage() {
  const navigate = useNavigate()
  const { user } = useAuth()
  const [formData, setFormData] = useState({
    category: '',
    subject: '',
    description: '',
    priority: 'medium',
  })

  const set = (field: string, value: string) =>
    setFormData((prev) => ({ ...prev, [field]: value }))

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    toast.success('Réclamation soumise avec succès!', {
      description: "Votre réclamation a été enregistrée sur la blockchain.",
    })
    setTimeout(() => navigate('/my-complaints'), 1500)
  }

  return (
    <div className="p-8">
      <div className="mb-8">
        <h1 className="text-3xl font-bold mb-2">Soumettre une Réclamation</h1>
        <p className="text-gray-600">
          Signalez tout problème avec votre service. Toutes les réclamations sont vérifiées sur blockchain.
        </p>
      </div>

      <div className="grid lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2">
          <Card>
            <CardHeader>
              <CardTitle>Détails de la Réclamation</CardTitle>
              <CardDescription>
                Fournissez autant de détails que possible pour accélérer la résolution
              </CardDescription>
            </CardHeader>
            <CardContent>
              <form onSubmit={handleSubmit} className="space-y-6">

                <div className="space-y-2">
                  <Label>Catégorie *</Label>
                  <Select value={formData.category} onValueChange={(v) => set('category', v)} required>
                    <SelectTrigger><SelectValue placeholder="Sélectionner une catégorie" /></SelectTrigger>
                    <SelectContent>
                      {categories.map((cat) => {
                        const Icon = cat.icon
                        return (
                          <SelectItem key={cat.value} value={cat.value}>
                            <div className="flex items-center gap-2">
                              <Icon className="w-4 h-4" />
                              {cat.label}
                            </div>
                          </SelectItem>
                        )
                      })}
                    </SelectContent>
                  </Select>
                </div>

                <div className="grid md:grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <Label>Email de Contact</Label>
                    <Input value={user?.email ?? ''} disabled />
                  </div>
                  <div className="space-y-2">
                    <Label>Niveau de Priorité</Label>
                    <Select value={formData.priority} onValueChange={(v) => set('priority', v)}>
                      <SelectTrigger><SelectValue /></SelectTrigger>
                      <SelectContent>
                        <SelectItem value="low">Faible</SelectItem>
                        <SelectItem value="medium">Moyen</SelectItem>
                        <SelectItem value="high">Élevé</SelectItem>
                        <SelectItem value="urgent">Urgent</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                </div>

                <div className="space-y-2">
                  <Label htmlFor="subject">Objet *</Label>
                  <Input
                    id="subject"
                    placeholder="Résumé bref de votre réclamation"
                    value={formData.subject}
                    onChange={(e) => set('subject', e.target.value)}
                    required
                  />
                </div>

                <div className="space-y-2">
                  <Label htmlFor="description">Description Détaillée *</Label>
                  <Textarea
                    id="description"
                    placeholder="Fournissez des informations détaillées incluant les dates, montants, ou tout autre détail pertinent..."
                    value={formData.description}
                    onChange={(e) => set('description', e.target.value)}
                    rows={6}
                    required
                  />
                  <p className="text-xs text-gray-500">Minimum 20 caractères.</p>
                </div>

                <div className="flex gap-3 pt-2">
                  <Button type="submit" className="bg-slate-700 hover:bg-slate-600">
                    Soumettre la Réclamation
                  </Button>
                  <Button type="button" variant="outline" onClick={() => navigate('/my-complaints')}>
                    Annuler
                  </Button>
                </div>

              </form>
            </CardContent>
          </Card>
        </div>

        <div className="space-y-6">
          <Card className="bg-slate-50 border-slate-200">
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <AlertCircle className="w-5 h-5 text-slate-700" />
                Informations Importantes
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-3 text-sm">
              <div>
                <p className="font-medium mb-1">Délai de Réponse</p>
                <p className="text-gray-600">Nous répondons à toutes les réclamations dans 24 à 48 heures.</p>
              </div>
              <div>
                <p className="font-medium mb-1">Vérifié sur Blockchain</p>
                <p className="text-gray-600">Toutes les réclamations sont enregistrées sur la blockchain et ne peuvent pas être modifiées.</p>
              </div>
              <div>
                <p className="font-medium mb-1">Suivre votre Réclamation</p>
                <p className="text-gray-600">Consultez le statut dans la section "Mes Réclamations".</p>
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardHeader><CardTitle>Conseils Pratiques</CardTitle></CardHeader>
            <CardContent className="space-y-2 text-sm text-gray-600">
              <p>• Incluez des dates et heures spécifiques</p>
              <p>• Joignez des numéros de facture si applicable</p>
              <p>• Mentionnez toute référence de réclamation antérieure</p>
              <p>• Soyez clair et concis dans votre description</p>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  )
}