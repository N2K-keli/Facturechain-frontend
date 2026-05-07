import { useState } from 'react'
import { AlertTriangle, CheckCircle, FileText, Send } from 'lucide-react'
import { Card, CardContent } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
import { Textarea } from '@/components/ui/textarea'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle } from '@/components/ui/dialog'
import { toast } from 'sonner'

interface Dispute {
  id: string; customer: string; account: string; subject: string
  category: string; amount: string; claimedAmount: string; difference: string
  status: string; createdDate: string; description: string
  evidence: string[]; resolution?: string
}

const disputes: Dispute[] = [
  { id: 'LIT-2026-012', customer: 'Jean Dupont', account: '12345', subject: 'Contestation de facture - Surfacturation', category: 'Facturation', amount: '52 100 FCFA', claimedAmount: '40 000 FCFA', difference: '12 100 FCFA', status: 'pending', createdDate: '18 Avr 2026', description: 'Le client conteste le montant facturé qui est significativement plus élevé.', evidence: ['Factures précédentes', 'Relevé de compteur photographié'] },
  { id: 'LIT-2026-011', customer: 'Paul Ndiaye', account: '12347', subject: 'Demande de révision - Compteur défectueux', category: 'Compteur', amount: '65 800 FCFA', claimedAmount: '35 000 FCFA', difference: '30 800 FCFA', status: 'investigating', createdDate: '16 Avr 2026', description: "Le client affirme que le compteur est défectueux et affiche des valeurs incorrectes.", evidence: ['Photos du compteur', 'Historique de consommation'] },
  { id: 'LIT-2026-010', customer: 'Aminata Sow', account: '12348', subject: 'Vindication - Paiement non enregistré', category: 'Paiement', amount: '45 200 FCFA', claimedAmount: '0 FCFA', difference: '45 200 FCFA', status: 'resolved', createdDate: '14 Avr 2026', description: "Le client a effectué le paiement mais celui-ci n'a pas été enregistré dans le système.", evidence: ['Reçu de paiement Mobile Money', 'Capture d\'écran transaction'], resolution: 'Paiement vérifié et enregistré. Compte régularisé.' },
]

function StatusBadge({ status }: { status: string }) {
  const map: Record<string, string> = {
    pending: 'bg-yellow-100 text-yellow-700 border-yellow-200',
    investigating: 'bg-blue-100 text-blue-700 border-blue-200',
    resolved: 'bg-green-100 text-green-700 border-green-200',
    rejected: 'bg-red-100 text-red-700 border-red-200',
  }
  const labels: Record<string, string> = { pending: 'En Attente', investigating: 'En Investigation', resolved: 'Résolu', rejected: 'Rejeté' }
  return <Badge className={map[status] ?? ''}>{labels[status] ?? status}</Badge>
}

export function DisputeResolutionPage() {
  const [selected, setSelected] = useState<Dispute | null>(null)
  const [correction, setCorrection] = useState({ amount: '', reason: '' })

  return (
    <div className="p-8">
      <div className="mb-8">
        <h1 className="text-3xl font-bold mb-2">Résolution de Litiges</h1>
        <p className="text-gray-600">Gérez les demandes de vindication et soumettez les corrections nécessaires.</p>
      </div>

      <div className="grid md:grid-cols-4 gap-6 mb-8">
        {[
          { label: 'En Attente', value: '8', icon: AlertTriangle, color: 'text-yellow-500' },
          { label: 'En Investigation', value: '5', icon: FileText, color: 'text-blue-500' },
          { label: 'Résolus (Ce Mois)', value: '34', icon: CheckCircle, color: 'text-green-500' },
          { label: 'Montant Total Contesté', value: '1.2M FCFA', icon: AlertTriangle, color: 'text-orange-500' },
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

      <div className="space-y-4">
        {disputes.map((d) => (
          <Card key={d.id} className="hover:shadow-md transition-shadow cursor-pointer" onClick={() => setSelected(d)}>
            <CardContent className="p-6">
              <div className="flex items-start justify-between mb-3">
                <div className="flex-1">
                  <div className="flex items-center gap-3 mb-2 flex-wrap">
                    <h3 className="text-lg font-semibold">{d.subject}</h3>
                    <StatusBadge status={d.status} />
                    <Badge variant="outline">{d.category}</Badge>
                  </div>
                  <div className="flex items-center gap-3 text-sm text-gray-600 flex-wrap mb-2">
                    <span className="font-medium">{d.customer}</span>
                    <span>•</span><span>Compte #{d.account}</span>
                    <span>•</span><span>{d.id}</span>
                    <span>•</span><span>{d.createdDate}</span>
                  </div>
                  <p className="text-sm text-gray-700 mb-3">{d.description}</p>
                  <div className="flex items-center gap-6 text-sm flex-wrap">
                    <span className="text-gray-600">Facturé: <span className="font-semibold">{d.amount}</span></span>
                    <span className="text-gray-600">Revendiqué: <span className="font-semibold">{d.claimedAmount}</span></span>
                    <span className="text-gray-600">Différence: <span className="font-semibold text-red-600">{d.difference}</span></span>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>

      <Dialog open={!!selected} onOpenChange={() => setSelected(null)}>
        <DialogContent className="max-w-3xl max-h-[90vh] overflow-y-auto">
          {selected && (
            <>
              <DialogHeader>
                <DialogTitle className="text-2xl">{selected.subject}</DialogTitle>
                <DialogDescription>{selected.customer} • Compte #{selected.account} • {selected.id}</DialogDescription>
              </DialogHeader>
              <div className="space-y-6">
                <div className="flex items-center gap-3 flex-wrap">
                  <StatusBadge status={selected.status} />
                  <Badge variant="outline">{selected.category}</Badge>
                </div>
                <div className="grid md:grid-cols-3 gap-4">
                  {[
                    { label: 'Montant Facturé', value: selected.amount, bg: 'bg-red-50 border-red-200', color: 'text-red-700' },
                    { label: 'Montant Revendiqué', value: selected.claimedAmount, bg: 'bg-green-50 border-green-200', color: 'text-green-700' },
                    { label: 'Différence', value: selected.difference, bg: 'bg-orange-50 border-orange-200', color: 'text-orange-700' },
                  ].map((item) => (
                    <div key={item.label} className={`p-4 rounded-lg border ${item.bg}`}>
                      <p className="text-sm text-gray-600 mb-1">{item.label}</p>
                      <p className={`text-xl font-bold ${item.color}`}>{item.value}</p>
                    </div>
                  ))}
                </div>
                <div className="p-4 bg-gray-50 rounded-lg">
                  <p className="text-sm font-medium text-gray-700 mb-2">Description:</p>
                  <p className="text-sm text-gray-900">{selected.description}</p>
                </div>
                <div>
                  <p className="text-sm font-medium text-gray-700 mb-2">Preuves Fournies:</p>
                  <div className="flex gap-2 flex-wrap">
                    {selected.evidence.map((e, idx) => (
                      <Badge key={idx} variant="outline" className="bg-blue-50 text-blue-700 border-blue-200">{e}</Badge>
                    ))}
                  </div>
                </div>
                {selected.resolution && (
                  <div className="p-4 bg-green-50 rounded-lg border border-green-200">
                    <p className="text-sm font-medium text-green-900 mb-1">Résolution:</p>
                    <p className="text-sm text-green-800">{selected.resolution}</p>
                  </div>
                )}
                {selected.status !== 'resolved' && (
                  <div className="space-y-4 p-4 border rounded-lg bg-slate-50">
                    <h4 className="font-semibold">Soumettre une Correction</h4>
                    <div className="space-y-3">
                      <div>
                        <Label htmlFor="correctedAmount">Montant Corrigé (FCFA)</Label>
                        <Input id="correctedAmount" placeholder="Ex: 40000" value={correction.amount} onChange={(e) => setCorrection({ ...correction, amount: e.target.value })} />
                      </div>
                      <div>
                        <Label htmlFor="reason">Raison de la Correction</Label>
                        <Textarea id="reason" placeholder="Décrivez la raison..." value={correction.reason} onChange={(e) => setCorrection({ ...correction, reason: e.target.value })} rows={3} />
                      </div>
                      <div className="flex gap-3 flex-wrap">
                        <Button onClick={() => { toast.success('Correction soumise à la blockchain!'); setCorrection({ amount: '', reason: '' }); setSelected(null) }} className="bg-slate-700 hover:bg-slate-600">
                          <Send className="w-4 h-4 mr-2" /> Soumettre Correction
                        </Button>
                        <Button onClick={() => { toast.success('Litige rejeté.'); setSelected(null) }} variant="outline" className="text-red-700 border-red-300 hover:bg-red-50">
                          Rejeter le Litige
                        </Button>
                      </div>
                    </div>
                  </div>
                )}
              </div>
            </>
          )}
        </DialogContent>
      </Dialog>
    </div>
  )
}