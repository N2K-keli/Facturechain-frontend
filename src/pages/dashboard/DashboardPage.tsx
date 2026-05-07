import { useNavigate } from 'react-router-dom'
import {
  Zap, TrendingUp, TrendingDown, FileText,
  Activity, Clock, CheckCircle2, AlertCircle, Shield,
} from 'lucide-react'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Progress } from '@/components/ui/progress'
import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
import { useAuth } from '@/hooks/useAuth'

const recentActivity = [
  { id: 1, description: 'Pic de consommation enregistré', time: 'Il y a 2 heures', icon: TrendingUp, color: 'text-orange-500' },
  { id: 2, description: 'Paiement traité', time: 'Il y a 1 jour', icon: CheckCircle2, color: 'text-green-500' },
  { id: 3, description: 'Réclamation résolue', time: 'Il y a 2 jours', icon: AlertCircle, color: 'text-slate-500' },
  { id: 4, description: 'Nouvelle facture générée', time: 'Il y a 3 jours', icon: FileText, color: 'text-purple-500' },
]

export function DashboardPage() {
  const navigate = useNavigate()
  const { user } = useAuth()

  const currentUsage = 342
  const maxUsage = 500
  const usagePercent = (currentUsage / maxUsage) * 100

  return (
    <div className="p-8">

      {/* Header */}
      <div className="mb-8">
        <h1 className="text-3xl font-bold mb-2">Tableau de Bord</h1>
        <p className="text-gray-600">
          Bon retour, {user?.name ?? 'Utilisateur'} ! Voici un aperçu de votre consommation.
        </p>
      </div>

      {/* Stats Grid */}
      <div className="grid md:grid-cols-4 gap-6 mb-8">
        <Card>
          <CardHeader className="flex flex-row items-center justify-between pb-2">
            <CardTitle className="text-sm font-medium text-gray-600">Facture Actuelle</CardTitle>
            <FileText className="h-5 w-5 text-gray-400" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">45 800 FCFA</div>
            <p className="text-xs text-green-600 flex items-center gap-1 mt-1">
              <TrendingDown className="h-3 w-3" />
              12% inférieur au mois dernier
            </p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between pb-2">
            <CardTitle className="text-sm font-medium text-gray-600">Consommation du Jour</CardTitle>
            <Activity className="h-5 w-5 text-gray-400" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">23.4 kWh</div>
            <p className="text-xs text-orange-600 flex items-center gap-1 mt-1">
              <TrendingUp className="h-3 w-3" />
              8% supérieur à la moyenne
            </p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between pb-2">
            <CardTitle className="text-sm font-medium text-gray-600">Réclamations Actives</CardTitle>
            <AlertCircle className="h-5 w-5 text-gray-400" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">2</div>
            <p className="text-xs text-gray-500 mt-1">1 en attente de révision</p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between pb-2">
            <CardTitle className="text-sm font-medium text-gray-600">Prochaine Facturation</CardTitle>
            <Clock className="h-5 w-5 text-gray-400" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">30 Avr</div>
            <p className="text-xs text-gray-500 mt-1">8 jours restants</p>
          </CardContent>
        </Card>
      </div>

      {/* Anomaly Alert */}
      <Card className="mb-6 border-orange-200 bg-orange-50">
        <CardHeader>
          <div className="flex items-center gap-3">
            <AlertCircle className="w-6 h-6 text-orange-600" />
            <div>
              <CardTitle>Anomalie Détectée</CardTitle>
              <CardDescription>
                Différence entre consommation blockchain et facture reçue
              </CardDescription>
            </div>
          </div>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            <div className="p-4 bg-white rounded-lg border border-orange-200">
              <div className="grid md:grid-cols-2 gap-6 mb-4">
                <div>
                  <p className="text-sm text-gray-600 mb-1">Consommation Enregistrée (Blockchain)</p>
                  <p className="text-2xl font-bold text-green-700">342 kWh</p>
                  <p className="text-xs text-gray-500 mt-1">Montant attendu: 45 800 FCFA</p>
                </div>
                <div>
                  <p className="text-sm text-gray-600 mb-1">Montant Facturé Reçu</p>
                  <p className="text-2xl font-bold text-red-700">52 100 FCFA</p>
                  <p className="text-xs text-gray-500 mt-1">Différence: +6 300 FCFA</p>
                </div>
              </div>
              <div className="p-3 bg-orange-50 rounded border border-orange-200">
                <p className="text-sm font-medium text-orange-900 mb-1">Type d'anomalie détectée:</p>
                <p className="text-sm text-orange-800">
                  Consommation facturée supérieure à celle enregistrée sur la blockchain
                </p>
              </div>
            </div>

            <div className="flex items-start gap-3 p-3 bg-blue-50 rounded-lg border border-blue-200">
              <Shield className="w-5 h-5 text-blue-600 mt-0.5 shrink-0" />
              <div className="text-sm">
                <p className="font-medium text-blue-900 mb-1">Valeur de Preuve Légale</p>
                <p className="text-blue-800">
                  Cette différence constitue une preuve opposable car les données blockchain
                  sont datées, infalsifiables et vérifiables. Vous pouvez soumettre une réclamation.
                </p>
              </div>
            </div>

            <Button
              onClick={() => navigate('/submit-complaint')}
              className="w-full bg-orange-600 hover:bg-orange-700"
            >
              <AlertCircle className="w-4 h-4 mr-2" />
              Soumettre une Réclamation pour cette Anomalie
            </Button>
          </div>
        </CardContent>
      </Card>

      {/* Bottom Grid */}
      <div className="grid lg:grid-cols-3 gap-6">

        {/* Usage Card */}
        <Card className="lg:col-span-2">
          <CardHeader>
            <div className="flex items-center justify-between">
              <div>
                <CardTitle>Consommation en Temps Réel</CardTitle>
                <CardDescription>Consommation du mois en cours</CardDescription>
              </div>
              <Badge variant="outline" className="bg-green-50 text-green-700 border-green-200">
                En Direct
              </Badge>
            </div>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              <div className="flex items-end justify-between">
                <div>
                  <p className="text-4xl font-bold">{currentUsage} kWh</p>
                  <p className="text-sm text-gray-500 mt-1">sur {maxUsage} kWh limite mensuelle</p>
                </div>
                <div className="flex items-center gap-2 text-slate-700">
                  <Zap className="h-6 w-6" />
                  <span className="text-2xl font-semibold">{usagePercent.toFixed(0)}%</span>
                </div>
              </div>

              <Progress value={usagePercent} className="h-3" />

              <div className="grid grid-cols-3 gap-4 pt-4 border-t">
                <div>
                  <p className="text-xs text-gray-500">Moyenne Journalière</p>
                  <p className="text-lg font-semibold">15.5 kWh</p>
                </div>
                <div>
                  <p className="text-xs text-gray-500">Consommation Projetée</p>
                  <p className="text-lg font-semibold">465 kWh</p>
                </div>
                <div>
                  <p className="text-xs text-gray-500">Coût par kWh</p>
                  <p className="text-lg font-semibold">134 FCFA</p>
                </div>
              </div>

              {/* Blockchain badge */}
              <div className="space-y-3">
                <div className="flex items-center gap-2 p-3 bg-slate-50 rounded-lg border border-slate-200">
                  <div className="w-2 h-2 bg-amber-500 rounded-full animate-pulse shrink-0" />
                  <div className="flex-1">
                    <p className="text-xs font-medium text-slate-900">Vérifié sur la Blockchain</p>
                    <p className="text-xs text-slate-600">Dernière synchronisation: Il y a 2 minutes</p>
                  </div>
                  <code className="text-xs text-slate-700 bg-white px-2 py-1 rounded">
                    0x7a9f...3d2e
                  </code>
                </div>

                <details className="text-xs">
                  <summary className="cursor-pointer text-slate-600 hover:text-slate-900 font-medium">
                    Que stocke la blockchain ?
                  </summary>
                  <ul className="mt-2 ml-4 space-y-1 text-slate-600">
                    <li>• Identifiant abonné (contrat, numéro compte)</li>
                    <li>• Données de relevé (ancien/nouvel index, consommation, date)</li>
                    <li>• Données financières (numéro facture, total, arriérés)</li>
                    <li>• Résultat de comparaison automatique</li>
                    <li>• Calcul tarifaire (montant HT, TVA, TTC)</li>
                  </ul>
                </details>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Recent Activity */}
        <Card>
          <CardHeader>
            <CardTitle>Activité Récente</CardTitle>
            <CardDescription>Dernières mises à jour de votre compte</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {recentActivity.map((activity) => {
                const Icon = activity.icon
                return (
                  <div
                    key={activity.id}
                    className="flex items-start gap-3 pb-4 border-b last:border-0 last:pb-0"
                  >
                    <div className={`p-2 rounded-lg bg-gray-50 ${activity.color}`}>
                      <Icon className="h-4 w-4" />
                    </div>
                    <div className="flex-1 min-w-0">
                      <p className="text-sm font-medium">{activity.description}</p>
                      <p className="text-xs text-gray-500 mt-1">{activity.time}</p>
                    </div>
                  </div>
                )
              })}
            </div>
          </CardContent>
        </Card>

      </div>
    </div>
  )
}