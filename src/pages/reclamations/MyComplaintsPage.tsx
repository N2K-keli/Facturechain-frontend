import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import {
  MessageSquare, Clock, CheckCircle2, XCircle,
  AlertCircle, Eye, Plus, Shield,
} from 'lucide-react'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle } from '@/components/ui/dialog'
import { Separator } from '@/components/ui/separator'

interface TimelineItem { date: string; event: string }
interface Response { date: string; author: string; message: string }
interface Complaint {
  id: string; subject: string; category: string; status: string
  priority: string; createdDate: string; lastUpdated: string
  blockchainHash: string; timeline: TimelineItem[]; responses: Response[]
}

const complaints: Complaint[] = [
  {
    id: 'REC-2026-042', subject: 'Montant de facturation incorrect pour mars',
    category: 'Surfacturation', status: 'in-progress', priority: 'high',
    createdDate: '18 Avr 2026', lastUpdated: '20 Avr 2026',
    blockchainHash: '0x8f9a0b1c...5d4e3f2a',
    timeline: [
      { date: '18 Avr 2026 09:30', event: 'Réclamation soumise' },
      { date: '18 Avr 2026 10:15', event: 'Réclamation acquittée' },
      { date: '19 Avr 2026 14:20', event: 'Assigné au département facturation' },
      { date: '20 Avr 2026 11:45', event: "En cours d'investigation" },
    ],
    responses: [{
      date: '19 Avr 2026 14:30', author: 'Sarah Johnson - Support Facturation',
      message: "Merci d'avoir signalé ce problème. Nous avons trouvé une divergence dans le relevé du compteur. Notre équipe enquête actuellement.",
    }],
  },
  {
    id: 'REC-2026-038', subject: 'Panne de courant le 15 avril',
    category: 'Panne de Courant', status: 'resolved', priority: 'urgent',
    createdDate: '15 Avr 2026', lastUpdated: '16 Avr 2026',
    blockchainHash: '0x3b4c5d6e...9a8b7c6d',
    timeline: [
      { date: '15 Avr 2026 18:45', event: 'Réclamation soumise' },
      { date: '15 Avr 2026 19:00', event: "Équipe d'urgence dépêchée" },
      { date: '15 Avr 2026 21:30', event: 'Courant rétabli' },
      { date: '16 Avr 2026 09:00', event: 'Réclamation résolue' },
    ],
    responses: [
      { date: '15 Avr 2026 19:05', author: 'Michael Chen - Support Technique', message: "Nous avons identifié un problème de transformateur. Notre équipe d'urgence est sur place." },
      { date: '15 Avr 2026 21:35', author: 'Michael Chen - Support Technique', message: 'Le courant a été rétabli dans votre zone. Nous nous excusons pour le désagrément.' },
    ],
  },
  {
    id: 'REC-2026-029', subject: 'Divergence de relevé de compteur',
    category: 'Erreur de Compteur', status: 'pending', priority: 'medium',
    createdDate: '10 Avr 2026', lastUpdated: '10 Avr 2026',
    blockchainHash: '0x7c8d9e0f...4a5b6c7d',
    timeline: [
      { date: '10 Avr 2026 14:20', event: 'Réclamation soumise' },
      { date: '10 Avr 2026 15:00', event: 'En attente de révision' },
    ],
    responses: [],
  },
]

const statusConfig: Record<string, { label: string; icon: React.ElementType; color: string }> = {
  pending:     { label: 'En Attente',  icon: Clock,        color: 'bg-yellow-50 text-yellow-700 border-yellow-200' },
  'in-progress': { label: 'En Cours', icon: AlertCircle,   color: 'bg-slate-50 text-slate-700 border-slate-200' },
  resolved:    { label: 'Résolue',     icon: CheckCircle2, color: 'bg-green-50 text-green-700 border-green-200' },
  rejected:    { label: 'Rejetée',     icon: XCircle,      color: 'bg-red-50 text-red-700 border-red-200' },
}

const priorityColor: Record<string, string> = {
  urgent: 'bg-red-100 text-red-700 border-red-300',
  high:   'bg-orange-100 text-orange-700 border-orange-300',
  medium: 'bg-yellow-100 text-yellow-700 border-yellow-300',
  low:    'bg-green-100 text-green-700 border-green-300',
}

export function MyComplaintsPage() {
  const navigate = useNavigate()
  const [selected, setSelected] = useState<Complaint | null>(null)

  return (
    <div className="p-8">
      <div className="mb-8 flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold mb-2">Mes Réclamations</h1>
          <p className="text-gray-600">Suivez et gérez vos réclamations soumises.</p>
        </div>
        <Button onClick={() => navigate('/submit-complaint')} className="bg-slate-700 hover:bg-slate-600">
          <Plus className="w-4 h-4 mr-2" /> Nouvelle Réclamation
        </Button>
      </div>

      {/* Stats */}
      <div className="grid md:grid-cols-4 gap-4 mb-8">
        {[
          { label: 'Total', value: complaints.length, icon: MessageSquare, color: 'text-gray-400' },
          { label: 'En Attente', value: complaints.filter((c) => c.status === 'pending').length, icon: Clock, color: 'text-yellow-500' },
          { label: 'En Cours', value: complaints.filter((c) => c.status === 'in-progress').length, icon: AlertCircle, color: 'text-slate-500' },
          { label: 'Résolues', value: complaints.filter((c) => c.status === 'resolved').length, icon: CheckCircle2, color: 'text-green-500' },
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

      {/* List */}
      <div className="space-y-4">
        {complaints.map((complaint) => {
          const sc = statusConfig[complaint.status] ?? statusConfig.pending
          const StatusIcon = sc.icon
          return (
            <Card key={complaint.id} className="hover:shadow-md transition-shadow">
              <CardContent className="p-6">
                <div className="flex items-start justify-between mb-4">
                  <div className="flex-1">
                    <div className="flex items-center gap-3 mb-2 flex-wrap">
                      <h3 className="text-lg font-semibold">{complaint.subject}</h3>
                      <Badge variant="outline" className={sc.color}>
                        <StatusIcon className="w-3 h-3 mr-1" /> {sc.label}
                      </Badge>
                      <Badge variant="outline" className={priorityColor[complaint.priority]}>
                        {complaint.priority.toUpperCase()}
                      </Badge>
                    </div>
                    <div className="flex items-center gap-3 text-sm text-gray-600 flex-wrap">
                      <span>ID: {complaint.id}</span>
                      <span>•</span>
                      <span>{complaint.category}</span>
                      <span>•</span>
                      <span>Créée: {complaint.createdDate}</span>
                    </div>
                  </div>
                  <Button variant="outline" size="sm" onClick={() => setSelected(complaint)}>
                    <Eye className="w-4 h-4 mr-2" /> Voir Détails
                  </Button>
                </div>
                <div className="flex items-center gap-2 p-3 bg-gray-50 rounded-lg">
                  <Shield className="w-4 h-4 text-green-600" />
                  <span className="text-xs font-medium text-gray-700">Vérifié sur Blockchain</span>
                  <code className="text-xs text-gray-600 ml-auto">{complaint.blockchainHash}</code>
                </div>
              </CardContent>
            </Card>
          )
        })}
      </div>

      {/* Detail dialog */}
      <Dialog open={!!selected} onOpenChange={() => setSelected(null)}>
        <DialogContent className="max-w-3xl max-h-[90vh] overflow-y-auto">
          {selected && (() => {
            const sc = statusConfig[selected.status] ?? statusConfig.pending
            const StatusIcon = sc.icon
            return (
              <>
                <DialogHeader>
                  <DialogTitle className="text-2xl">{selected.subject}</DialogTitle>
                  <DialogDescription>
                    ID: {selected.id} • Catégorie: {selected.category}
                  </DialogDescription>
                </DialogHeader>

                <div className="space-y-6">
                  <div className="flex items-center gap-3">
                    <Badge variant="outline" className={sc.color}>
                      <StatusIcon className="w-4 h-4 mr-2" /> {sc.label}
                    </Badge>
                    <Badge variant="outline" className={priorityColor[selected.priority]}>
                      Priorité: {selected.priority.toUpperCase()}
                    </Badge>
                  </div>

                  <Separator />

                  {/* Timeline */}
                  <div>
                    <h3 className="font-semibold mb-4 flex items-center gap-2">
                      <Clock className="w-5 h-5" /> Chronologie
                    </h3>
                    <div className="space-y-3">
                      {selected.timeline.map((item, idx) => (
                        <div key={idx} className="flex gap-3">
                          <div className="flex flex-col items-center">
                            <div className="w-3 h-3 bg-amber-500 rounded-full" />
                            {idx < selected.timeline.length - 1 && (
                              <div className="w-0.5 flex-1 bg-amber-200 my-1" />
                            )}
                          </div>
                          <div className="pb-4">
                            <p className="font-medium">{item.event}</p>
                            <p className="text-sm text-gray-500">{item.date}</p>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>

                  {/* Responses */}
                  {selected.responses.length > 0 && (
                    <>
                      <Separator />
                      <div>
                        <h3 className="font-semibold mb-4 flex items-center gap-2">
                          <MessageSquare className="w-5 h-5" />
                          Réponses ({selected.responses.length})
                        </h3>
                        <div className="space-y-4">
                          {selected.responses.map((r, idx) => (
                            <div key={idx} className="bg-gray-50 p-4 rounded-lg">
                              <div className="flex items-center justify-between mb-2">
                                <p className="font-medium text-sm">{r.author}</p>
                                <p className="text-xs text-gray-500">{r.date}</p>
                              </div>
                              <p className="text-sm text-gray-700">{r.message}</p>
                            </div>
                          ))}
                        </div>
                      </div>
                    </>
                  )}

                  <Separator />

                  {/* Blockchain info */}
                  <div className="bg-slate-50 p-4 rounded-lg border border-slate-200">
                    <div className="flex items-center gap-2 mb-2">
                      <Shield className="w-5 h-5 text-slate-700" />
                      <h4 className="font-semibold text-slate-900">Vérification Blockchain</h4>
                    </div>
                    <p className="text-sm text-slate-700 mb-2">
                      Cette réclamation est enregistrée de manière permanente sur la blockchain.
                    </p>
                    <code className="text-xs text-slate-700 bg-white px-2 py-1 rounded block">
                      Hash: {selected.blockchainHash}
                    </code>
                  </div>
                </div>
              </>
            )
          })()}
        </DialogContent>
      </Dialog>
    </div>
  )
}