import { useState } from 'react'
import { Search, User, MapPin, Phone, Mail, Zap } from 'lucide-react'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Input } from '@/components/ui/input'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs'
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts'

const customers = [
  { id: '12345', name: 'Jean Dupont', email: 'jean@example.com', phone: '+237 6XX XXX XXX', address: 'Douala, Cameroun', status: 'active', usage: 342 },
  { id: '12346', name: 'Marie Kamga', email: 'marie@example.com', phone: '+237 6XX XXX XXX', address: 'Yaoundé, Cameroun', status: 'active', usage: 289 },
  { id: '12347', name: 'Paul Ndiaye', email: 'paul@example.com', phone: '+237 6XX XXX XXX', address: 'Douala, Cameroun', status: 'flagged', usage: 512 },
]

const usageHistory = [
  { month: 'Oct', usage: 412 }, { month: 'Nov', usage: 438 },
  { month: 'Déc', usage: 465 }, { month: 'Jan', usage: 421 },
  { month: 'Fév', usage: 395 }, { month: 'Mar', usage: 378 },
  { month: 'Avr', usage: 342 },
]

interface Customer { id: string; name: string; email: string; phone: string; address: string; status: string; usage: number }

export function CustomerOverviewPage() {
  const [searchQuery, setSearchQuery] = useState('')
  const [selected, setSelected] = useState<Customer | null>(null)

  const handleSearch = () => {
    if (!searchQuery) return
    const found = customers.find(
      (c) => c.id === searchQuery || c.name.toLowerCase().includes(searchQuery.toLowerCase())
    )
    setSelected(found ?? null)
  }

  return (
    <div className="p-8">
      <div className="mb-8">
        <h1 className="text-3xl font-bold mb-2">Aperçu Clients</h1>
        <p className="text-gray-600">Rechercher et consulter les informations de consommation des clients.</p>
      </div>

      <Card className="mb-6">
        <CardHeader>
          <CardTitle>Rechercher un Client</CardTitle>
          <CardDescription>Recherche par numéro de compte, nom, email ou téléphone</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="flex gap-3">
            <div className="relative flex-1">
              <Search className="absolute left-3 top-3 h-5 w-5 text-gray-400" />
              <Input
                placeholder="Entrez le numéro de compte ou le nom du client..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                onKeyDown={(e) => e.key === 'Enter' && handleSearch()}
                className="pl-10"
              />
            </div>
            <Button onClick={handleSearch} className="bg-slate-700 hover:bg-slate-600">
              Rechercher
            </Button>
          </div>
        </CardContent>
      </Card>

      {selected ? (
        <div className="space-y-6">
          <Card>
            <CardHeader>
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-4">
                  <div className="w-16 h-16 rounded-full bg-slate-200 flex items-center justify-center">
                    <User className="w-8 h-8 text-slate-600" />
                  </div>
                  <div>
                    <CardTitle className="text-2xl">{selected.name}</CardTitle>
                    <CardDescription>Compte #{selected.id}</CardDescription>
                  </div>
                </div>
                <Badge variant="outline" className={selected.status === 'active' ? 'bg-green-50 text-green-700 border-green-200' : 'bg-red-50 text-red-700 border-red-200'}>
                  {selected.status === 'active' ? 'Actif' : 'Signalé'}
                </Badge>
              </div>
            </CardHeader>
            <CardContent>
              <div className="grid md:grid-cols-2 gap-6">
                {[
                  { icon: Mail, label: 'Email', value: selected.email },
                  { icon: Phone, label: 'Téléphone', value: selected.phone },
                  { icon: MapPin, label: 'Adresse', value: selected.address },
                  { icon: Zap, label: 'Consommation Actuelle', value: `${selected.usage} kWh` },
                ].map((item) => {
                  const Icon = item.icon
                  return (
                    <div key={item.label} className="flex items-center gap-3">
                      <Icon className="w-5 h-5 text-gray-400" />
                      <div>
                        <p className="text-sm text-gray-600">{item.label}</p>
                        <p className="font-medium">{item.value}</p>
                      </div>
                    </div>
                  )
                })}
              </div>
            </CardContent>
          </Card>

          <Tabs defaultValue="usage" className="space-y-6">
            <TabsList>
              <TabsTrigger value="usage">Historique Consommation</TabsTrigger>
              <TabsTrigger value="billing">Facturation</TabsTrigger>
              <TabsTrigger value="complaints">Réclamations</TabsTrigger>
            </TabsList>

            <TabsContent value="usage">
              <Card>
                <CardHeader>
                  <CardTitle>Historique de Consommation</CardTitle>
                  <CardDescription>Consommation mensuelle des 7 derniers mois</CardDescription>
                </CardHeader>
                <CardContent>
                  <ResponsiveContainer width="100%" height={300}>
                    <LineChart data={usageHistory}>
                      <CartesianGrid strokeDasharray="3 3" />
                      <XAxis dataKey="month" />
                      <YAxis label={{ value: 'kWh', angle: -90, position: 'insideLeft' }} />
                      <Tooltip />
                      <Line type="monotone" dataKey="usage" stroke="#475569" strokeWidth={3} dot={{ r: 6 }} />
                    </LineChart>
                  </ResponsiveContainer>
                  <div className="mt-6 grid grid-cols-3 gap-4">
                    {[
                      { label: 'Moyenne Mensuelle', value: '407 kWh' },
                      { label: 'Mois le Plus Élevé', value: '465 kWh' },
                      { label: 'Tendance', value: '-17%', color: 'text-green-600' },
                    ].map((s) => (
                      <div key={s.label} className="text-center p-4 bg-gray-50 rounded-lg">
                        <p className="text-sm text-gray-600">{s.label}</p>
                        <p className={`text-2xl font-bold mt-1 ${s.color ?? ''}`}>{s.value}</p>
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>
            </TabsContent>

            <TabsContent value="billing">
              <Card>
                <CardHeader>
                  <CardTitle>Historique de Facturation</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-3">
                    {[
                      { id: 'FAC-2026-04', date: 'Avr 2026', amount: 45800, status: 'unpaid' },
                      { id: 'FAC-2026-03', date: 'Mar 2026', amount: 52100, status: 'paid' },
                      { id: 'FAC-2026-02', date: 'Fév 2026', amount: 48900, status: 'paid' },
                    ].map((bill) => (
                      <div key={bill.id} className="flex items-center justify-between p-4 border rounded-lg">
                        <div>
                          <p className="font-semibold">{bill.id}</p>
                          <p className="text-sm text-gray-600">{bill.date}</p>
                        </div>
                        <div className="text-right">
                          <p className="font-bold">{bill.amount.toLocaleString()} FCFA</p>
                          <Badge variant="outline" className={bill.status === 'paid' ? 'bg-green-50 text-green-700 border-green-200' : 'bg-orange-50 text-orange-700 border-orange-200'}>
                            {bill.status === 'paid' ? 'Payée' : 'Non Payée'}
                          </Badge>
                        </div>
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>
            </TabsContent>

            <TabsContent value="complaints">
              <Card>
                <CardHeader><CardTitle>Réclamations du Client</CardTitle></CardHeader>
                <CardContent>
                  <div className="space-y-3">
                    {[
                      { id: 'REC-2026-042', subject: 'Montant incorrect', date: '20 Avr 2026', status: 'in-progress' },
                      { id: 'REC-2026-029', subject: 'Divergence relevé', date: '10 Avr 2026', status: 'resolved' },
                    ].map((c) => (
                      <div key={c.id} className="flex items-center justify-between p-4 border rounded-lg">
                        <div>
                          <p className="font-semibold">{c.id}</p>
                          <p className="text-sm text-gray-900">{c.subject}</p>
                          <p className="text-xs text-gray-500">{c.date}</p>
                        </div>
                        <Badge variant="outline" className={c.status === 'resolved' ? 'bg-green-50 text-green-700 border-green-200' : 'bg-slate-50 text-slate-700 border-slate-200'}>
                          {c.status === 'resolved' ? 'Résolue' : 'En Cours'}
                        </Badge>
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>
            </TabsContent>
          </Tabs>
        </div>
      ) : (
        <Card>
          <CardContent className="p-12 text-center">
            <Search className="w-16 h-16 text-gray-300 mx-auto mb-4" />
            <p className="text-gray-500">Utilisez la barre de recherche ci-dessus pour trouver un client</p>
          </CardContent>
        </Card>
      )}
    </div>
  )
}