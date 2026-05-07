import { useState } from 'react'
import { Gauge, Search, AlertTriangle, Edit, Save, X } from 'lucide-react'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Input } from '@/components/ui/input'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import { Label } from '@/components/ui/label'
import { toast } from 'sonner'

interface Meter {
  id: string; customer: string; account: string; location: string
  currentReading: number; lastReading: number; consumption: number
  lastUpdate: string; status: string; flagged: boolean; anomalyReason?: string
}

const meters: Meter[] = [
  { id: 'MTR-123456', customer: 'Jean Dupont', account: '12345', location: 'Douala, Akwa', currentReading: 5423, lastReading: 5081, consumption: 342, lastUpdate: '22 Avr 2026 08:30', status: 'normal', flagged: false },
  { id: 'MTR-123457', customer: 'Marie Kamga', account: '12346', location: 'Yaoundé, Bastos', currentReading: 3892, lastReading: 3603, consumption: 289, lastUpdate: '22 Avr 2026 07:15', status: 'normal', flagged: false },
  { id: 'MTR-123458', customer: 'Paul Ndiaye', account: '12347', location: 'Douala, Bonanjo', currentReading: 8934, lastReading: 8422, consumption: 512, lastUpdate: '22 Avr 2026 09:45', status: 'anomaly', flagged: true, anomalyReason: 'Pic de consommation inhabituel (+250%)' },
]

export function MeterDataPage() {
  const [searchQuery, setSearchQuery] = useState('')
  const [selected, setSelected] = useState<Meter | null>(null)
  const [editMode, setEditMode] = useState(false)
  const [newReading, setNewReading] = useState('')

  const handleSearch = () => {
    if (!searchQuery) return
    const found = meters.find(
      (m) => m.id.toLowerCase().includes(searchQuery.toLowerCase()) ||
             m.account === searchQuery ||
             m.customer.toLowerCase().includes(searchQuery.toLowerCase())
    )
    setSelected(found ?? null)
  }

  return (
    <div className="p-8">
      <div className="mb-8">
        <h1 className="text-3xl font-bold mb-2">Gestion des Données de Compteur</h1>
        <p className="text-gray-600">Consultez et mettez à jour les relevés de compteur, signalez les anomalies.</p>
      </div>

      <Card className="mb-6">
        <CardHeader>
          <CardTitle>Rechercher un Compteur</CardTitle>
          <CardDescription>Recherche par numéro de compteur, compte client ou nom</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="flex gap-3">
            <div className="relative flex-1">
              <Search className="absolute left-3 top-3 h-5 w-5 text-gray-400" />
              <Input
                placeholder="Numéro de compteur, compte ou nom..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                onKeyDown={(e) => e.key === 'Enter' && handleSearch()}
                className="pl-10"
              />
            </div>
            <Button onClick={handleSearch} className="bg-slate-700 hover:bg-slate-600">Rechercher</Button>
          </div>
        </CardContent>
      </Card>

      <div className="grid md:grid-cols-4 gap-6 mb-8">
        {[
          { label: 'Compteurs Actifs', value: '1 247', icon: Gauge, color: 'text-gray-400' },
          { label: 'Anomalies Détectées', value: '15', icon: AlertTriangle, color: 'text-orange-500' },
          { label: "Mises à Jour Aujourd'hui", value: '342', icon: Edit, color: 'text-blue-500' },
          { label: 'Maintenance Requise', value: '8', icon: AlertTriangle, color: 'text-red-500' },
        ].map((stat) => {
          const Icon = stat.icon
          return (
            <Card key={stat.label}>
              <CardContent className="pt-6">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm text-gray-600">{stat.label}</p>
                    <p className="text-2xl font-bold">{stat.value}</p>
                  </div>
                  <Icon className={`h-8 w-8 ${stat.color}`} />
                </div>
              </CardContent>
            </Card>
          )
        })}
      </div>

      {selected ? (
        <Card>
          <CardHeader>
            <div className="flex items-center justify-between">
              <div>
                <CardTitle className="text-2xl">Compteur {selected.id}</CardTitle>
                <CardDescription>{selected.customer} • Compte #{selected.account}</CardDescription>
              </div>
              <div className="flex items-center gap-2">
                <Badge variant="outline" className={selected.status === 'normal' ? 'bg-green-50 text-green-700 border-green-200' : 'bg-red-50 text-red-700 border-red-200'}>
                  {selected.status === 'normal' ? 'Normal' : 'Anomalie'}
                </Badge>
                {selected.flagged && (
                  <Badge className="bg-orange-100 text-orange-700 border-orange-200">
                    <AlertTriangle className="w-3 h-3 mr-1" /> Signalé
                  </Badge>
                )}
              </div>
            </div>
          </CardHeader>
          <CardContent>
            <div className="space-y-6">
              <div className="grid md:grid-cols-2 gap-6">
                <div className="space-y-3">
                  <div><p className="text-sm text-gray-600">Localisation</p><p className="font-medium">{selected.location}</p></div>
                  <div><p className="text-sm text-gray-600">Dernière Mise à Jour</p><p className="font-medium">{selected.lastUpdate}</p></div>
                </div>
                <div className="grid grid-cols-3 gap-4">
                  {[
                    { label: 'Relevé Actuel', value: selected.currentReading, bg: 'bg-blue-50', color: 'text-blue-700' },
                    { label: 'Dernier Relevé', value: selected.lastReading, bg: 'bg-gray-50', color: '' },
                    { label: 'Consommation', value: selected.consumption, bg: 'bg-green-50', color: 'text-green-700' },
                  ].map((item) => (
                    <div key={item.label} className={`text-center p-4 ${item.bg} rounded-lg`}>
                      <p className="text-xs text-gray-600 mb-1">{item.label}</p>
                      <p className={`text-2xl font-bold ${item.color}`}>{item.value}</p>
                      <p className="text-xs text-gray-500">kWh</p>
                    </div>
                  ))}
                </div>
              </div>

              {selected.flagged && (
                <div className="p-4 bg-orange-50 border border-orange-200 rounded-lg">
                  <div className="flex items-start gap-3">
                    <AlertTriangle className="w-5 h-5 text-orange-600 mt-0.5" />
                    <div>
                      <p className="font-semibold text-orange-900 mb-1">Anomalie Détectée</p>
                      <p className="text-sm text-orange-800">{selected.anomalyReason}</p>
                    </div>
                  </div>
                </div>
              )}

              <div className="space-y-4 p-4 border rounded-lg bg-slate-50">
                <h4 className="font-semibold">Actions</h4>
                {!editMode ? (
                  <div className="flex gap-3 flex-wrap">
                    <Button onClick={() => setEditMode(true)} className="bg-slate-700 hover:bg-slate-600">
                      <Edit className="w-4 h-4 mr-2" /> Mettre à Jour le Relevé
                    </Button>
                    {!selected.flagged && (
                      <Button onClick={() => { toast.success('Anomalie signalée!'); setSelected(null) }} variant="outline" className="text-orange-700 border-orange-300 hover:bg-orange-50">
                        <AlertTriangle className="w-4 h-4 mr-2" /> Signaler Anomalie
                      </Button>
                    )}
                  </div>
                ) : (
                  <div className="space-y-3">
                    <div>
                      <Label htmlFor="newReading">Nouveau Relevé (kWh)</Label>
                      <Input id="newReading" type="number" placeholder={`Actuel: ${selected.currentReading}`} value={newReading} onChange={(e) => setNewReading(e.target.value)} />
                      <p className="text-xs text-gray-500 mt-1">Ce relevé sera enregistré sur la blockchain de manière immuable</p>
                    </div>
                    <div className="flex gap-3">
                      <Button onClick={() => { toast.success('Relevé enregistré sur blockchain!'); setEditMode(false); setNewReading(''); setSelected(null) }} className="bg-slate-700 hover:bg-slate-600">
                        <Save className="w-4 h-4 mr-2" /> Enregistrer sur Blockchain
                      </Button>
                      <Button onClick={() => { setEditMode(false); setNewReading('') }} variant="outline">
                        <X className="w-4 h-4 mr-2" /> Annuler
                      </Button>
                    </div>
                  </div>
                )}
              </div>
            </div>
          </CardContent>
        </Card>
      ) : (
        <Card>
          <CardContent className="p-12 text-center">
            <Gauge className="w-16 h-16 text-gray-300 mx-auto mb-4" />
            <p className="text-gray-500">Utilisez la barre de recherche ci-dessus pour trouver un compteur</p>
          </CardContent>
        </Card>
      )}
    </div>
  )
}