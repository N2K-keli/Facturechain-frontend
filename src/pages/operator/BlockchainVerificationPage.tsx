import { useState } from 'react'
import { Shield, Search, CheckCircle, ExternalLink, Copy } from 'lucide-react'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Input } from '@/components/ui/input'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import { toast } from 'sonner'

const recentVerifications = [
  { id: 'VER-2026-1234', type: 'Paiement', hash: '0x3d4e5f6a7b8c9d0e1f2a3b4c5d6e7f8a9b0c1d2e', timestamp: '22 Avr 2026 10:35:42', details: 'Paiement de 52 100 FCFA - Compte #12346' },
  { id: 'VER-2026-1233', type: 'Relevé Compteur', hash: '0x9c8d7e6f5a4b3c2d1e0f9a8b7c6d5e4f3a2b1c0d', timestamp: '22 Avr 2026 09:22:18', details: 'Mise à jour compteur MTR-123456 - 5423 kWh' },
  { id: 'VER-2026-1232', type: 'Réclamation', hash: '0x7a9f8b2c3d4e5f6a7b8c9d0e1f2a3b4c5d6e7f8a', timestamp: '22 Avr 2026 08:15:33', details: 'Réclamation REC-2026-042 - Surfacturation' },
  { id: 'VER-2026-1231', type: 'Correction Facture', hash: '0x5f6a7b8c9d0e1f2a3b4c5d6e7f8a9b0c1d2e3f4a', timestamp: '21 Avr 2026 16:48:09', details: 'Correction de 12 100 FCFA - Compte #12345' },
]

interface VerificationResult {
  hash: string; status: string; timestamp: string; blockNumber: string
  confirmations: number; type: string; amount: string; from: string; to: string; transactionFee: string
}

export function BlockchainVerificationPage() {
  const [searchQuery, setSearchQuery] = useState('')
  const [result, setResult] = useState<VerificationResult | null>(null)

  const handleSearch = () => {
    if (!searchQuery) return
    setTimeout(() => {
      setResult({
        hash: searchQuery, status: 'verified', timestamp: '22 Avr 2026 10:35:42',
        blockNumber: '15 423 891', confirmations: 247, type: 'Paiement',
        amount: '52 100 FCFA', from: 'Compte #12346', to: 'ENEO Système', transactionFee: '0.002 ETH',
      })
    }, 1000)
  }

  return (
    <div className="p-8">
      <div className="mb-8">
        <h1 className="text-3xl font-bold mb-2">Vérification Blockchain</h1>
        <p className="text-gray-600">Vérifiez l'authenticité et l'intégrité des enregistrements sur la blockchain.</p>
      </div>

      <Card className="mb-6">
        <CardHeader>
          <CardTitle>Vérifier un Enregistrement</CardTitle>
          <CardDescription>Entrez le hash de transaction pour vérifier sur la blockchain</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="flex gap-3">
            <div className="relative flex-1">
              <Shield className="absolute left-3 top-3 h-5 w-5 text-gray-400" />
              <Input placeholder="0x..." value={searchQuery} onChange={(e) => setSearchQuery(e.target.value)} onKeyDown={(e) => e.key === 'Enter' && handleSearch()} className="pl-10 font-mono" />
            </div>
            <Button onClick={handleSearch} className="bg-slate-700 hover:bg-slate-600">
              <Search className="w-4 h-4 mr-2" /> Vérifier
            </Button>
          </div>
        </CardContent>
      </Card>

      {result && (
        <Card className="mb-6 border-green-200 bg-green-50">
          <CardHeader>
            <div className="flex items-center gap-3">
              <div className="p-2 bg-green-500 rounded-full">
                <CheckCircle className="w-6 h-6 text-white" />
              </div>
              <div>
                <CardTitle className="text-green-900">Enregistrement Vérifié</CardTitle>
                <CardDescription className="text-green-700">Cet enregistrement est valide et confirmé sur la blockchain</CardDescription>
              </div>
            </div>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              <div className="grid md:grid-cols-2 gap-6">
                <div className="space-y-3">
                  <div>
                    <p className="text-sm text-gray-600 mb-1">Hash de Transaction</p>
                    <div className="flex items-center gap-2">
                      <code className="text-sm bg-white px-3 py-2 rounded border flex-1 overflow-hidden text-ellipsis">{result.hash}</code>
                      <Button size="sm" variant="ghost" onClick={() => { navigator.clipboard.writeText(result.hash); toast.success('Hash copié!') }}>
                        <Copy className="w-4 h-4" />
                      </Button>
                    </div>
                  </div>
                  <div><p className="text-sm text-gray-600 mb-1">Type</p><Badge className="bg-blue-100 text-blue-700">{result.type}</Badge></div>
                  <div><p className="text-sm text-gray-600 mb-1">Timestamp</p><p className="font-medium">{result.timestamp}</p></div>
                </div>
                <div className="space-y-3">
                  <div><p className="text-sm text-gray-600 mb-1">Numéro de Bloc</p><p className="font-medium">{result.blockNumber}</p></div>
                  <div><p className="text-sm text-gray-600 mb-1">Confirmations</p><p className="font-medium text-green-700">{result.confirmations}</p></div>
                  <div><p className="text-sm text-gray-600 mb-1">Frais de Transaction</p><p className="font-medium">{result.transactionFee}</p></div>
                </div>
              </div>
              <div className="p-4 bg-white rounded-lg border">
                <p className="text-sm font-medium mb-2">Détails de la Transaction</p>
                <div className="space-y-2 text-sm">
                  {[['De:', result.from], ['À:', result.to], ['Montant:', result.amount]].map(([label, val]) => (
                    <div key={label} className="flex justify-between">
                      <span className="text-gray-600">{label}</span>
                      <span className="font-medium">{val}</span>
                    </div>
                  ))}
                </div>
              </div>
              <Button variant="outline" className="w-full">
                <ExternalLink className="w-4 h-4 mr-2" /> Voir sur l'Explorateur Blockchain
              </Button>
            </div>
          </CardContent>
        </Card>
      )}

      <Card className="mb-6">
        <CardHeader>
          <CardTitle>Vérifications Récentes</CardTitle>
          <CardDescription>Dernières transactions vérifiées sur la blockchain</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="space-y-3">
            {recentVerifications.map((v) => (
              <div key={v.id} className="flex items-start justify-between p-4 border rounded-lg hover:bg-gray-50 transition-colors">
                <div className="flex items-start gap-3 flex-1">
                  <div className="p-2 bg-green-100 rounded-lg shrink-0">
                    <CheckCircle className="w-5 h-5 text-green-600" />
                  </div>
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center gap-2 mb-1">
                      <p className="font-semibold">{v.id}</p>
                      <Badge variant="outline" className="text-xs">{v.type}</Badge>
                    </div>
                    <p className="text-sm text-gray-700 mb-1">{v.details}</p>
                    <code className="text-xs text-gray-500 block truncate">{v.hash}</code>
                    <p className="text-xs text-gray-500 mt-1">{v.timestamp}</p>
                  </div>
                </div>
                <Button size="sm" variant="ghost" onClick={() => { setSearchQuery(v.hash); handleSearch() }}>
                  <Search className="w-4 h-4" />
                </Button>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Shield className="w-5 h-5 text-slate-700" /> Statut de la Blockchain
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="grid md:grid-cols-4 gap-6">
            <div className="text-center p-4 bg-green-50 rounded-lg border border-green-200">
              <div className="flex items-center justify-center gap-2 mb-2">
                <div className="w-2 h-2 bg-green-500 rounded-full animate-pulse" />
                <p className="text-sm font-medium text-green-900">Réseau Actif</p>
              </div>
              <p className="text-xs text-green-700">Tous les nœuds opérationnels</p>
            </div>
            {[
              { label: 'Dernier Bloc', value: '15 423 891' },
              { label: 'Transactions/Jour', value: '1 247' },
              { label: 'Taux de Succès', value: '99.8%', color: 'text-green-600' },
            ].map((s) => (
              <div key={s.label} className="text-center p-4 bg-gray-50 rounded-lg">
                <p className="text-sm text-gray-600 mb-1">{s.label}</p>
                <p className={`text-xl font-bold ${s.color ?? ''}`}>{s.value}</p>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>
    </div>
  )
}