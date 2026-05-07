import { useState } from 'react'
import { MessageSquare, Send, ArrowUpCircle, CheckCircle } from 'lucide-react'
import { Card, CardContent } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
import { Textarea } from '@/components/ui/textarea'
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle } from '@/components/ui/dialog'
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs'
import { toast } from 'sonner'

interface Complaint {
  id: string; customer: string; account: string; subject: string
  category: string; priority: string; status: string
  createdDate: string; description: string; assignedTo: string | null
}

const complaints: Complaint[] = [
  { id: 'REC-2026-042', customer: 'Jean Dupont', account: '12345', subject: 'Montant de facturation incorrect pour mars', category: 'Surfacturation', priority: 'high', status: 'new', createdDate: '18 Avr 2026 09:30', description: "Ma facture de mars indique 52 100 FCFA mais ma consommation habituelle est autour de 40 000 FCFA.", assignedTo: null },
  { id: 'REC-2026-041', customer: 'Marie Kamga', account: '12346', subject: 'Panne de courant fréquente', category: 'Panne de Courant', priority: 'urgent', status: 'assigned', createdDate: '17 Avr 2026 14:20', description: 'Nous avons des pannes de courant tous les jours entre 18h et 20h depuis une semaine.', assignedTo: 'Sarah Johnson' },
  { id: 'REC-2026-040', customer: 'Paul Ndiaye', account: '12347', subject: 'Compteur défectueux', category: 'Erreur de Compteur', priority: 'medium', status: 'investigating', createdDate: '16 Avr 2026 11:15', description: 'Le compteur affiche des valeurs incohérentes. Il saute de 100 kWh à 500 kWh en une journée.', assignedTo: 'Sarah Johnson' },
]

const priorityColor: Record<string, string> = {
  urgent: 'bg-red-100 text-red-700 border-red-300',
  high: 'bg-orange-100 text-orange-700 border-orange-300',
  medium: 'bg-yellow-100 text-yellow-700 border-yellow-300',
  low: 'bg-green-100 text-green-700 border-green-300',
}

function StatusBadge({ status }: { status: string }) {
  const map: Record<string, string> = {
    new: 'bg-blue-100 text-blue-700 border-blue-200',
    assigned: 'bg-purple-100 text-purple-700 border-purple-200',
    investigating: 'bg-slate-100 text-slate-700 border-slate-200',
  }
  const labels: Record<string, string> = {
    new: 'Nouveau', assigned: 'Assigné', investigating: 'En Investigation',
  }
  return <Badge className={map[status] ?? ''}>{labels[status] ?? status}</Badge>
}

function EmptyState({ text }: { text: string }) {
  return (
    <Card>
      <CardContent className="p-12 text-center">
        <MessageSquare className="w-16 h-16 text-gray-300 mx-auto mb-4" />
        <p className="text-gray-500">{text}</p>
      </CardContent>
    </Card>
  )
}

export function ComplaintInboxPage() {
  const [selected, setSelected] = useState<Complaint | null>(null)
  const [response, setResponse] = useState('')

  return (
    <div className="p-8">
      <div className="mb-8">
        <h1 className="text-3xl font-bold mb-2">Boîte de Réclamations</h1>
        <p className="text-gray-600">Gérez les réclamations assignées, répondez et résolvez les problèmes clients.</p>
      </div>

      <Tabs defaultValue="all" className="space-y-6">
        <TabsList>
          <TabsTrigger value="all">Toutes (24)</TabsTrigger>
          <TabsTrigger value="new">Nouvelles (12)</TabsTrigger>
          <TabsTrigger value="assigned">Assignées (8)</TabsTrigger>
          <TabsTrigger value="investigating">En Investigation (4)</TabsTrigger>
        </TabsList>

        <TabsContent value="all">
          <div className="space-y-4">
            {complaints.map((c) => (
              <Card key={c.id} className="hover:shadow-md transition-shadow cursor-pointer" onClick={() => setSelected(c)}>
                <CardContent className="p-6">
                  <div className="flex items-start justify-between mb-3">
                    <div className="flex-1">
                      <div className="flex items-center gap-3 mb-2 flex-wrap">
                        <h3 className="text-lg font-semibold">{c.subject}</h3>
                        <Badge variant="outline" className={priorityColor[c.priority]}>{c.priority.toUpperCase()}</Badge>
                        <StatusBadge status={c.status} />
                      </div>
                      <div className="flex items-center gap-3 text-sm text-gray-600 flex-wrap">
                        <span className="font-medium">{c.customer}</span>
                        <span>•</span><span>Compte #{c.account}</span>
                        <span>•</span><span>{c.category}</span>
                        <span>•</span><span>{c.createdDate}</span>
                      </div>
                    </div>
                  </div>
                  <p className="text-sm text-gray-700 mb-2">{c.description}</p>
                  {c.assignedTo && (
                    <div className="flex items-center gap-2 text-sm">
                      <span className="text-gray-600">Assigné à:</span>
                      <Badge variant="secondary">{c.assignedTo}</Badge>
                    </div>
                  )}
                </CardContent>
              </Card>
            ))}
          </div>
        </TabsContent>

        <TabsContent value="new">
          <EmptyState text="Nouvelles réclamations non assignées" />
        </TabsContent>
        <TabsContent value="assigned">
          <EmptyState text="Réclamations assignées à vous" />
        </TabsContent>
        <TabsContent value="investigating">
          <EmptyState text="Réclamations en cours d'investigation" />
        </TabsContent>
      </Tabs>

      <Dialog open={!!selected} onOpenChange={() => setSelected(null)}>
        <DialogContent className="max-w-3xl max-h-[90vh] overflow-y-auto">
          {selected && (
            <>
              <DialogHeader>
                <DialogTitle className="text-2xl">{selected.subject}</DialogTitle>
                <DialogDescription>
                  {selected.customer} • Compte #{selected.account} • {selected.id}
                </DialogDescription>
              </DialogHeader>
              <div className="space-y-6">
                <div className="flex items-center gap-3 flex-wrap">
                  <Badge variant="outline" className={priorityColor[selected.priority]}>
                    Priorité: {selected.priority.toUpperCase()}
                  </Badge>
                  <StatusBadge status={selected.status} />
                  <Badge variant="outline">{selected.category}</Badge>
                </div>
                <div className="p-4 bg-gray-50 rounded-lg">
                  <p className="text-sm font-medium text-gray-700 mb-2">Description:</p>
                  <p className="text-sm text-gray-900">{selected.description}</p>
                </div>
                <div>
                  <label className="text-sm font-medium mb-2 block">Répondre au Client</label>
                  <Textarea
                    placeholder="Tapez votre réponse ici..."
                    value={response}
                    onChange={(e) => setResponse(e.target.value)}
                    rows={4}
                    className="mb-3"
                  />
                  <div className="flex items-center gap-3 flex-wrap">
                    <Button
                      onClick={() => { toast.success('Réponse envoyée!'); setResponse(''); setSelected(null) }}
                      className="bg-slate-700 hover:bg-slate-600"
                    >
                      <Send className="w-4 h-4 mr-2" /> Envoyer Réponse
                    </Button>
                    {!selected.assignedTo && (
                      <Button onClick={() => { toast.success('Réclamation assignée!'); setSelected(null) }} variant="outline">
                        M'Assigner
                      </Button>
                    )}
                    <Button onClick={() => { toast.success('Réclamation escaladée!'); setSelected(null) }} variant="outline">
                      <ArrowUpCircle className="w-4 h-4 mr-2" /> Escalader
                    </Button>
                    <Button
                      onClick={() => { toast.success('Réclamation clôturée!'); setSelected(null) }}
                      variant="outline"
                      className="text-green-700 border-green-300 hover:bg-green-50"
                    >
                      <CheckCircle className="w-4 h-4 mr-2" /> Clôturer
                    </Button>
                  </div>
                </div>
              </div>
            </>
          )}
        </DialogContent>
      </Dialog>
    </div>
  )
}