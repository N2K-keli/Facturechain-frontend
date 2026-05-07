import { Activity, TrendingUp, AlertTriangle } from 'lucide-react'
import { useNavigate } from 'react-router-dom'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs'
import {
  LineChart, Line, BarChart, Bar, XAxis, YAxis,
  CartesianGrid, Tooltip, ResponsiveContainer, Area, AreaChart,
} from 'recharts'

const hourlyData = Array.from({ length: 24 }, (_, i) => ({
  hour: `${i}:00`,
  usage: +(Math.random() * 3 + 0.5).toFixed(2),
}))

const dailyData = [
  { day: 'Lun', usage: 18.5 }, { day: 'Mar', usage: 22.3 },
  { day: 'Mer', usage: 19.8 }, { day: 'Jeu', usage: 25.1 },
  { day: 'Ven', usage: 21.4 }, { day: 'Sam', usage: 28.9 },
  { day: 'Dim', usage: 23.4 },
]

const monthlyData = [
  { month: 'Oct', usage: 412 }, { month: 'Nov', usage: 438 },
  { month: 'Déc', usage: 465 }, { month: 'Jan', usage: 421 },
  { month: 'Fév', usage: 395 }, { month: 'Mar', usage: 378 },
  { month: 'Avr', usage: 342 },
]

const peakHours = [
  { time: '06:00 - 09:00', label: 'Pic Matinal', usage: '2.8 kWh moy', percentage: 85 },
  { time: '12:00 - 14:00', label: 'Midi', usage: '1.9 kWh moy', percentage: 60 },
  { time: '18:00 - 22:00', label: 'Pic Soirée', usage: '3.2 kWh moy', percentage: 95 },
]

export function UsageMonitoringPage() {
  const navigate = useNavigate()

  return (
    <div className="p-8">
      <div className="mb-8">
        <h1 className="text-3xl font-bold mb-2">Suivi de Consommation</h1>
        <p className="text-gray-600">Suivez votre consommation en temps réel et données historiques.</p>
      </div>

      {/* Live usage */}
      <Card className="mb-6 bg-gradient-to-r from-slate-50 to-gray-50 border-slate-300">
        <CardHeader>
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="p-3 bg-slate-700 rounded-lg">
                <Activity className="h-6 w-6 text-white" />
              </div>
              <div>
                <CardTitle>Consommation en Direct</CardTitle>
                <CardDescription>Puissance actuelle utilisée</CardDescription>
              </div>
            </div>
            <div className="flex items-center gap-2">
              <div className="w-3 h-3 bg-amber-500 rounded-full animate-pulse" />
              <span className="text-sm font-medium text-amber-700">Actif</span>
            </div>
          </div>
        </CardHeader>
        <CardContent>
          <div className="flex items-end gap-2">
            <span className="text-5xl font-bold text-slate-900">2.4</span>
            <span className="text-2xl text-gray-600 mb-2">kW</span>
          </div>
          <p className="text-sm text-gray-600 mt-2">
            Mis à jour toutes les 5 secondes • Vérifié sur blockchain
          </p>
        </CardContent>
      </Card>

      <Tabs defaultValue="today" className="space-y-6">
        <TabsList>
          <TabsTrigger value="today">Aujourd'hui</TabsTrigger>
          <TabsTrigger value="week">Cette Semaine</TabsTrigger>
          <TabsTrigger value="history">Historique</TabsTrigger>
          <TabsTrigger value="anomalies">Anomalies</TabsTrigger>
        </TabsList>

        {/* Today */}
        <TabsContent value="today" className="space-y-6">
          <Card>
            <CardHeader>
              <CardTitle>Consommation Horaire — Aujourd'hui</CardTitle>
              <CardDescription>Consommation tout au long de la journée</CardDescription>
            </CardHeader>
            <CardContent>
              <ResponsiveContainer width="100%" height={300}>
                <AreaChart data={hourlyData}>
                  <defs>
                    <linearGradient id="colorUsage" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="5%" stopColor="#475569" stopOpacity={0.8} />
                      <stop offset="95%" stopColor="#475569" stopOpacity={0} />
                    </linearGradient>
                  </defs>
                  <CartesianGrid strokeDasharray="3 3" />
                  <XAxis dataKey="hour" />
                  <YAxis label={{ value: 'kWh', angle: -90, position: 'insideLeft' }} />
                  <Tooltip />
                  <Area type="monotone" dataKey="usage" stroke="#475569" fillOpacity={1} fill="url(#colorUsage)" />
                </AreaChart>
              </ResponsiveContainer>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle>Analyse des Heures de Pointe</CardTitle>
              <CardDescription>Périodes de forte consommation</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {peakHours.map((peak, idx) => (
                  <div key={idx} className="space-y-2">
                    <div className="flex items-center justify-between text-sm">
                      <span className="font-medium">{peak.label}</span>
                      <span className="text-gray-600">{peak.time}</span>
                    </div>
                    <div className="flex items-center gap-3">
                      <div className="flex-1 h-2 bg-gray-200 rounded-full overflow-hidden">
                        <div
                          className="h-full bg-slate-600 rounded-full"
                          style={{ width: `${peak.percentage}%` }}
                        />
                      </div>
                      <span className="text-sm font-medium w-20 text-right">{peak.usage}</span>
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        {/* Week */}
        <TabsContent value="week">
          <Card>
            <CardHeader>
              <CardTitle>Consommation Hebdomadaire</CardTitle>
              <CardDescription>Consommation quotidienne de la semaine en cours</CardDescription>
            </CardHeader>
            <CardContent>
              <ResponsiveContainer width="100%" height={350}>
                <BarChart data={dailyData}>
                  <CartesianGrid strokeDasharray="3 3" />
                  <XAxis dataKey="day" />
                  <YAxis label={{ value: 'kWh', angle: -90, position: 'insideLeft' }} />
                  <Tooltip />
                  <Bar dataKey="usage" fill="#475569" radius={[8, 8, 0, 0]} />
                </BarChart>
              </ResponsiveContainer>
              <div className="mt-6 grid grid-cols-3 gap-4">
                {[
                  { label: 'Total Semaine', value: '159.4 kWh' },
                  { label: 'Moyenne Journalière', value: '22.8 kWh' },
                  { label: 'Jour de Pointe', value: 'Sam (28.9)' },
                ].map((stat) => (
                  <div key={stat.label} className="text-center p-4 bg-gray-50 rounded-lg">
                    <p className="text-sm text-gray-600">{stat.label}</p>
                    <p className="text-2xl font-bold mt-1">{stat.value}</p>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        {/* History */}
        <TabsContent value="history">
          <Card>
            <CardHeader>
              <CardTitle>Données Historiques</CardTitle>
              <CardDescription>Tendance des 7 derniers mois</CardDescription>
            </CardHeader>
            <CardContent>
              <ResponsiveContainer width="100%" height={350}>
                <LineChart data={monthlyData}>
                  <CartesianGrid strokeDasharray="3 3" />
                  <XAxis dataKey="month" />
                  <YAxis label={{ value: 'kWh', angle: -90, position: 'insideLeft' }} />
                  <Tooltip />
                  <Line type="monotone" dataKey="usage" stroke="#475569" strokeWidth={3} dot={{ r: 6 }} />
                </LineChart>
              </ResponsiveContainer>
              <div className="mt-6 flex items-center gap-2 p-4 bg-green-50 rounded-lg border border-green-200">
                <TrendingUp className="h-5 w-5 text-green-600" />
                <div>
                  <p className="text-sm font-medium text-green-900">Efficacité Améliorée</p>
                  <p className="text-xs text-green-700">Réduction de 17% par rapport à il y a 6 mois</p>
                </div>
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        {/* Anomalies */}
        <TabsContent value="anomalies">
          <Card>
            <CardHeader>
              <div className="flex items-center gap-3">
                <div className="p-2 bg-orange-100 rounded-lg">
                  <AlertTriangle className="h-6 w-6 text-orange-600" />
                </div>
                <div>
                  <CardTitle>Anomalies de Facturation Détectées</CardTitle>
                  <CardDescription>Comparaison automatique: Blockchain vs Facture reçue</CardDescription>
                </div>
              </div>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {/* Active anomaly */}
                <div className="p-4 bg-orange-50 border border-orange-200 rounded-lg">
                  <div className="flex items-start justify-between mb-3">
                    <div>
                      <p className="font-semibold text-orange-900">Anomalie Actuelle — Avril 2026</p>
                      <p className="text-sm text-orange-700">Détectée le 22 Avr 2026</p>
                    </div>
                    <span className="px-3 py-1 bg-orange-200 text-orange-800 rounded-full text-sm font-medium">
                      Non Résolue
                    </span>
                  </div>
                  <div className="grid md:grid-cols-3 gap-4 mb-4">
                    {[
                      { label: 'Consommation Blockchain', value: '342 kWh', sub: '45 800 FCFA', color: 'text-green-700' },
                      { label: 'Montant Facturé', value: '52 100 FCFA', sub: '389 kWh équivalent', color: 'text-red-700' },
                      { label: 'Différence', value: '+6 300 FCFA', sub: '+47 kWh non justifiés', color: 'text-orange-700' },
                    ].map((item) => (
                      <div key={item.label} className="p-3 bg-white rounded border">
                        <p className="text-xs text-gray-600 mb-1">{item.label}</p>
                        <p className={`text-xl font-bold ${item.color}`}>{item.value}</p>
                        <p className="text-xs text-gray-500">{item.sub}</p>
                      </div>
                    ))}
                  </div>
                  <button
                    onClick={() => navigate('/submit-complaint')}
                    className="w-full px-4 py-2 bg-orange-600 text-white rounded-lg hover:bg-orange-700 transition-colors font-medium"
                  >
                    Contester cette Anomalie
                  </button>
                </div>

                {/* Resolved anomaly */}
                <div className="p-4 bg-gray-50 border rounded-lg">
                  <div className="flex items-start justify-between mb-3">
                    <div>
                      <p className="font-semibold text-gray-900">Mars 2026</p>
                      <p className="text-sm text-gray-600">Détectée le 25 Mar 2026</p>
                    </div>
                    <span className="px-3 py-1 bg-green-200 text-green-800 rounded-full text-sm font-medium">
                      Résolue
                    </span>
                  </div>
                  <div className="grid md:grid-cols-3 gap-4 mb-3">
                    {[
                      { label: 'Consommation Blockchain', value: '378 kWh' },
                      { label: 'Montant Facturé Initial', value: '55 200 FCFA' },
                      { label: 'Montant Corrigé', value: '50 650 FCFA' },
                    ].map((item) => (
                      <div key={item.label} className="p-3 bg-white rounded border">
                        <p className="text-xs text-gray-600 mb-1">{item.label}</p>
                        <p className="text-lg font-bold">{item.value}</p>
                      </div>
                    ))}
                  </div>
                  <p className="text-sm text-gray-700">
                    ✓ Anomalie résolue — Remboursement de 4 550 FCFA effectué le 28 Mar 2026
                  </p>
                </div>
              </div>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>
    </div>
  )
}