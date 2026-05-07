import {
  AlertCircle, AlertTriangle, CheckCircle2, TrendingUp,
  TrendingDown, MessageSquare, Activity, Shield,
} from 'lucide-react'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { Progress } from '@/components/ui/progress'

const activeComplaints = [
  { id: 'REC-2026-042', customer: 'Jean Dupont', category: 'Surfacturation', priority: 'high', time: 'Il y a 2h', status: 'new' },
  { id: 'REC-2026-041', customer: 'Marie Kamga', category: 'Panne de Courant', priority: 'urgent', time: 'Il y a 3h', status: 'assigned' },
  { id: 'REC-2026-040', customer: 'Paul Ndiaye', category: 'Erreur de Compteur', priority: 'medium', time: 'Il y a 5h', status: 'investigating' },
  { id: 'REC-2026-039', customer: 'Aminata Sow', category: 'Facturation', priority: 'low', time: 'Il y a 1j', status: 'investigating' },
]

const usageAnomalies = [
  { id: 'AN-001', customer: 'Compte #45821', issue: 'Pic de consommation inhabituel (+250%)', severity: 'high', time: 'Il y a 1h' },
  { id: 'AN-002', customer: 'Compte #32109', issue: 'Consommation nulle pendant 48h', severity: 'medium', time: 'Il y a 4h' },
  { id: 'AN-003', customer: 'Compte #78456', issue: 'Variation anormale du relevé', severity: 'high', time: 'Il y a 8h' },
]

const priorityColor: Record<string, string> = {
  urgent: 'bg-red-100 text-red-700 border-red-300',
  high: 'bg-orange-100 text-orange-700 border-orange-300',
  medium: 'bg-yellow-100 text-yellow-700 border-yellow-300',
  low: 'bg-green-100 text-green-700 border-green-300',
}

const severityColor: Record<string, string> = {
  high: 'text-red-600',
  medium: 'text-orange-600',
  low: 'text-yellow-600',
}

export function OperatorDashboardPage() {
  return (
    <div className="p-8">
      <div className="mb-8">
        <h1 className="text-3xl font-bold mb-2">Tableau de Bord Opérateur</h1>
        <p className="text-gray-600">Aperçu des réclamations actives, litiges et anomalies de consommation.</p>
      </div>

      {/* Stats */}
      <div className="grid md:grid-cols-4 gap-6 mb-8">
        {[
          { label: 'Réclamations Actives', value: '24', icon: MessageSquare, trend: '+3 depuis hier', trendColor: 'text-orange-600', TrendIcon: TrendingUp },
          { label: 'Litiges en Cours', value: '8', icon: AlertTriangle, trend: '-2 depuis hier', trendColor: 'text-green-600', TrendIcon: TrendingDown },
          { label: 'Anomalies Détectées', value: '15', icon: Activity, trend: '5 nécessitent action', trendColor: 'text-red-600', TrendIcon: AlertCircle },
        ].map((stat) => {
          const Icon = stat.icon
          const TrendIcon = stat.TrendIcon
          return (
            <Card key={stat.label}>
              <CardHeader className="flex flex-row items-center justify-between pb-2">
                <CardTitle className="text-sm font-medium text-gray-600">{stat.label}</CardTitle>
                <Icon className="h-5 w-5 text-gray-400" />
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold">{stat.value}</div>
                <p className={`text-xs flex items-center gap-1 mt-1 ${stat.trendColor}`}>
                  <TrendIcon className="h-3 w-3" /> {stat.trend}
                </p>
              </CardContent>
            </Card>
          )
        })}
        <Card>
          <CardHeader className="flex flex-row items-center justify-between pb-2">
            <CardTitle className="text-sm font-medium text-gray-600">Taux de Résolution SLA</CardTitle>
            <CheckCircle2 className="h-5 w-5 text-gray-400" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">94%</div>
            <Progress value={94} className="h-2 mt-2" />
          </CardContent>
        </Card>
      </div>

      <div className="grid lg:grid-cols-2 gap-6">
        {/* Active Complaints */}
        <Card>
          <CardHeader>
            <div className="flex items-center justify-between">
              <div>
                <CardTitle>Réclamations Actives</CardTitle>
                <CardDescription>Réclamations nécessitant une attention immédiate</CardDescription>
              </div>
              <Badge variant="outline" className="bg-orange-50 text-orange-700 border-orange-200">
                12 Nouvelles
              </Badge>
            </div>
          </CardHeader>
          <CardContent>
            <div className="space-y-3">
              {activeComplaints.map((c) => (
                <div key={c.id} className="flex items-start justify-between p-4 border rounded-lg hover:bg-gray-50 transition-colors cursor-pointer">
                  <div className="flex-1">
                    <div className="flex items-center gap-2 mb-1">
                      <p className="font-semibold text-sm">{c.id}</p>
                      <Badge variant="outline" className={priorityColor[c.priority]}>
                        {c.priority.toUpperCase()}
                      </Badge>
                    </div>
                    <p className="text-sm text-gray-900">{c.customer}</p>
                    <p className="text-xs text-gray-500">{c.category} • {c.time}</p>
                  </div>
                  {c.status === 'new' && (
                    <Badge className="bg-blue-100 text-blue-700 border-blue-200">Nouveau</Badge>
                  )}
                  {c.status === 'assigned' && (
                    <Badge className="bg-purple-100 text-purple-700 border-purple-200">Assigné</Badge>
                  )}
                </div>
              ))}
            </div>
          </CardContent>
        </Card>

        {/* Anomalies */}
        <Card>
          <CardHeader>
            <div className="flex items-center justify-between">
              <div>
                <CardTitle>Anomalies de Consommation</CardTitle>
                <CardDescription>Détections automatiques nécessitant vérification</CardDescription>
              </div>
              <Badge variant="outline" className="bg-red-50 text-red-700 border-red-200">5 Critiques</Badge>
            </div>
          </CardHeader>
          <CardContent>
            <div className="space-y-3">
              {usageAnomalies.map((a) => (
                <div key={a.id} className="p-4 border rounded-lg hover:bg-gray-50 transition-colors cursor-pointer">
                  <div className="flex items-start justify-between mb-2">
                    <div className="flex items-center gap-2">
                      <AlertTriangle className={`w-4 h-4 ${severityColor[a.severity]}`} />
                      <p className="font-semibold text-sm">{a.customer}</p>
                    </div>
                    <span className="text-xs text-gray-500">{a.time}</span>
                  </div>
                  <p className="text-sm text-gray-700 mb-2">{a.issue}</p>
                  <Badge variant="outline" className={`text-xs ${a.severity === 'high' ? 'bg-red-50 text-red-700 border-red-200' : 'bg-orange-50 text-orange-700 border-orange-200'}`}>
                    {a.severity === 'high' ? 'Sévérité Élevée' : 'Sévérité Moyenne'}
                  </Badge>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Blockchain Status */}
      <Card className="mt-6">
        <CardHeader>
          <div className="flex items-center gap-2">
            <Shield className="w-5 h-5 text-slate-700" />
            <CardTitle>Statut Vérification Blockchain</CardTitle>
          </div>
        </CardHeader>
        <CardContent>
          <div className="grid md:grid-cols-3 gap-6">
            <div className="text-center p-4 bg-green-50 rounded-lg border border-green-200">
              <div className="flex items-center justify-center gap-2 mb-2">
                <div className="w-2 h-2 bg-green-500 rounded-full animate-pulse" />
                <p className="text-sm font-medium text-green-900">Synchronisation Active</p>
              </div>
              <p className="text-xs text-green-700">Dernière sync: Il y a 30 secondes</p>
            </div>
            <div className="text-center p-4 bg-gray-50 rounded-lg">
              <p className="text-sm text-gray-600 mb-1">Transactions Vérifiées Aujourd'hui</p>
              <p className="text-2xl font-bold">1 247</p>
            </div>
            <div className="text-center p-4 bg-gray-50 rounded-lg">
              <p className="text-sm text-gray-600 mb-1">Taux de Succès</p>
              <p className="text-2xl font-bold text-green-600">99.8%</p>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  )
}