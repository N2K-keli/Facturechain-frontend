import { FileBarChart, Download, TrendingUp, TrendingDown, Users, Clock } from 'lucide-react'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs'
import {
  BarChart, Bar, LineChart, Line, XAxis, YAxis,
  CartesianGrid, Tooltip, ResponsiveContainer, PieChart, Pie, Cell,
} from 'recharts'

const resolutionTrend = [
  { month: 'Oct', resolved: 124, pending: 32 }, { month: 'Nov', resolved: 142, pending: 28 },
  { month: 'Déc', resolved: 158, pending: 24 }, { month: 'Jan', resolved: 136, pending: 31 },
  { month: 'Fév', resolved: 148, pending: 26 }, { month: 'Mar', resolved: 167, pending: 22 },
  { month: 'Avr', resolved: 152, pending: 24 },
]

const complaintsByCategory = [
  { name: 'Surfacturation', value: 45 }, { name: 'Panne Courant', value: 32 },
  { name: 'Erreur Compteur', value: 28 }, { name: 'Facturation', value: 18 },
  { name: 'Autres', value: 12 },
]

const slaPerformance = [
  { metric: '< 24h', value: 78, color: 'bg-green-500' },
  { metric: '24-48h', value: 16, color: 'bg-yellow-500' },
  { metric: '> 48h', value: 6, color: 'bg-red-500' },
]

const COLORS = ['#475569', '#64748b', '#94a3b8', '#cbd5e1', '#e2e8f0']

export function ReportsPage() {
  return (
    <div className="p-8">
      <div className="mb-8 flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold mb-2">Rapports & Analyses</h1>
          <p className="text-gray-600">Analyses internes, suivi SLA et rapports de résolution.</p>
        </div>
        <Button className="bg-slate-700 hover:bg-slate-600">
          <Download className="w-4 h-4 mr-2" /> Exporter Rapport Complet
        </Button>
      </div>

      <div className="grid md:grid-cols-4 gap-6 mb-8">
        {[
          { label: 'Taux de Résolution', value: '94%', icon: TrendingUp, trend: '+3% vs mois dernier', trendColor: 'text-green-600', TrendIcon: TrendingUp },
          { label: 'Temps Moyen Résolution', value: '18h', icon: Clock, trend: '-4h vs mois dernier', trendColor: 'text-green-600', TrendIcon: TrendingDown },
          { label: 'Satisfaction Client', value: '4.6/5', icon: Users, trend: '+0.3 vs mois dernier', trendColor: 'text-green-600', TrendIcon: TrendingUp },
          { label: 'Réclamations Ce Mois', value: '176', icon: FileBarChart, trend: '+8 vs mois dernier', trendColor: 'text-orange-600', TrendIcon: TrendingUp },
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
      </div>

      <Tabs defaultValue="resolution" className="space-y-6">
        <TabsList>
          <TabsTrigger value="resolution">Tendance Résolution</TabsTrigger>
          <TabsTrigger value="category">Par Catégorie</TabsTrigger>
          <TabsTrigger value="sla">Performance SLA</TabsTrigger>
        </TabsList>

        <TabsContent value="resolution">
          <Card>
            <CardHeader>
              <CardTitle>Tendance de Résolution (7 derniers mois)</CardTitle>
              <CardDescription>Réclamations résolues vs en attente par mois</CardDescription>
            </CardHeader>
            <CardContent>
              <ResponsiveContainer width="100%" height={350}>
                <BarChart data={resolutionTrend}>
                  <CartesianGrid strokeDasharray="3 3" />
                  <XAxis dataKey="month" />
                  <YAxis />
                  <Tooltip />
                  <Bar dataKey="resolved" fill="#475569" name="Résolues" radius={[8, 8, 0, 0]} />
                  <Bar dataKey="pending" fill="#f59e0b" name="En Attente" radius={[8, 8, 0, 0]} />
                </BarChart>
              </ResponsiveContainer>
              <div className="mt-6 grid grid-cols-3 gap-4">
                {[
                  { label: 'Total Résolues (Avr)', value: '152', bg: 'bg-green-50', color: 'text-green-700' },
                  { label: 'En Attente (Avr)', value: '24', bg: 'bg-orange-50', color: 'text-orange-700' },
                  { label: 'Taux Résolution', value: '86%', bg: 'bg-blue-50', color: 'text-blue-700' },
                ].map((s) => (
                  <div key={s.label} className={`text-center p-4 ${s.bg} rounded-lg`}>
                    <p className="text-sm text-gray-600">{s.label}</p>
                    <p className={`text-2xl font-bold mt-1 ${s.color}`}>{s.value}</p>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="category">
          <Card>
            <CardHeader>
              <CardTitle>Réclamations par Catégorie</CardTitle>
              <CardDescription>Distribution des réclamations par type</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="grid md:grid-cols-2 gap-6">
                <ResponsiveContainer width="100%" height={300}>
                  <PieChart>
                    <Pie data={complaintsByCategory} cx="50%" cy="50%" labelLine={false} label={({ name, percent }) => `${name} ${(percent * 100).toFixed(0)}%`} outerRadius={80} dataKey="value">
                      {complaintsByCategory.map((_, idx) => (
                        <Cell key={idx} fill={COLORS[idx % COLORS.length]} />
                      ))}
                    </Pie>
                    <Tooltip />
                  </PieChart>
                </ResponsiveContainer>
                <div className="space-y-3">
                  {complaintsByCategory.map((cat, idx) => (
                    <div key={cat.name} className="flex items-center justify-between p-3 border rounded-lg">
                      <div className="flex items-center gap-3">
                        <div className="w-4 h-4 rounded" style={{ backgroundColor: COLORS[idx % COLORS.length] }} />
                        <span className="font-medium">{cat.name}</span>
                      </div>
                      <div className="text-right">
                        <p className="font-bold">{cat.value}</p>
                        <p className="text-xs text-gray-500">
                          {((cat.value / complaintsByCategory.reduce((a, b) => a + b.value, 0)) * 100).toFixed(1)}%
                        </p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="sla">
          <Card>
            <CardHeader>
              <CardTitle>Performance SLA</CardTitle>
              <CardDescription>Temps de résolution par rapport aux objectifs SLA</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-6">
                <div className="grid md:grid-cols-3 gap-6">
                  {slaPerformance.map((sla) => (
                    <div key={sla.metric} className="text-center p-6 bg-gray-50 rounded-lg">
                      <p className="text-sm text-gray-600 mb-2">{sla.metric}</p>
                      <p className="text-4xl font-bold mb-2">{sla.value}%</p>
                      <div className="w-full bg-gray-200 rounded-full h-2">
                        <div className={`h-2 rounded-full ${sla.color}`} style={{ width: `${sla.value}%` }} />
                      </div>
                    </div>
                  ))}
                </div>
                <div className="p-6 bg-green-50 border border-green-200 rounded-lg">
                  <div className="flex items-start gap-3">
                    <TrendingUp className="w-6 h-6 text-green-600 mt-1" />
                    <div>
                      <h4 className="font-semibold text-green-900 mb-2">Excellente Performance SLA</h4>
                      <p className="text-sm text-green-800 mb-3">78% des réclamations sont résolues en moins de 24 heures, dépassant l'objectif SLA de 70%.</p>
                      <div className="flex gap-4 text-sm flex-wrap">
                        <span className="text-green-700">Objectif SLA: <span className="font-semibold">70%</span></span>
                        <span className="text-green-700">Performance: <span className="font-semibold">78%</span></span>
                        <span className="text-green-700">Différence: <span className="font-semibold">+8%</span></span>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>

      <Card className="mt-6">
        <CardHeader>
          <CardTitle>Options d'Export</CardTitle>
          <CardDescription>Générer et télécharger des rapports personnalisés</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="grid md:grid-cols-3 gap-4">
            {['Rapport Mensuel (PDF)', 'Données Brutes (CSV)', 'Analyse SLA (Excel)'].map((label) => (
              <Button key={label} variant="outline" className="justify-start">
                <Download className="w-4 h-4 mr-2" /> {label}
              </Button>
            ))}
          </div>
        </CardContent>
      </Card>
    </div>
  )
}