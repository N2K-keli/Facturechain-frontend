import { FileText, Download, CheckCircle, Clock, Shield, ExternalLink } from 'lucide-react'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs'
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table'

const invoices = [
  { id: 'FAC-2026-04', period: '22 Mar - 21 Avr 2026', amount: 45800, usage: 342, status: 'unpaid', dueDate: '30 Avr 2026', blockchainHash: '0x7a9f8b2c...4e3d2a1f' },
  { id: 'FAC-2026-03', period: '22 Fév - 21 Mar 2026', amount: 52100, usage: 389, status: 'paid', paidDate: '28 Mar 2026', blockchainHash: '0x3d4e5f6a...9b8c7d2e' },
  { id: 'FAC-2026-02', period: '22 Jan - 21 Fév 2026', amount: 48900, usage: 365, status: 'paid', paidDate: '25 Fév 2026', blockchainHash: '0x9c8d7e6f...2a1b3c4d' },
  { id: 'FAC-2026-01', period: '22 Déc - 21 Jan 2026', amount: 56300, usage: 421, status: 'paid', paidDate: '28 Jan 2026', blockchainHash: '0x5f6a7b8c...3d2e1f4a' },
]

const payments = [
  { id: 'PAIE-001234', date: '28 Mar 2026', amount: 52100, method: 'Mobile Money', invoice: 'FAC-2026-03', blockchainHash: '0x3d4e5f6a...9b8c7d2e' },
  { id: 'PAIE-001198', date: '25 Fév 2026', amount: 48900, method: 'Virement Bancaire', invoice: 'FAC-2026-02', blockchainHash: '0x9c8d7e6f...2a1b3c4d' },
  { id: 'PAIE-001165', date: '28 Jan 2026', amount: 56300, method: 'Mobile Money', invoice: 'FAC-2026-01', blockchainHash: '0x5f6a7b8c...3d2e1f4a' },
]

export function BillingPage() {
  return (
    <div className="p-8">
      <div className="mb-8">
        <h1 className="text-3xl font-bold mb-2">Facturation & Paiements</h1>
        <p className="text-gray-600">Gérez vos factures et historique de paiements avec vérification blockchain.</p>
      </div>

      {/* Current bill */}
      <Card className="mb-6 border-orange-200 bg-gradient-to-r from-orange-50 to-yellow-50">
        <CardHeader>
          <div className="flex items-center justify-between">
            <div>
              <CardTitle className="text-2xl">Facture Actuelle</CardTitle>
              <CardDescription>22 Mar - 21 Avr 2026</CardDescription>
            </div>
            <Badge variant="outline" className="bg-orange-100 text-orange-700 border-orange-300">
              Échéance 30 Avr 2026
            </Badge>
          </div>
        </CardHeader>
        <CardContent>
          <div className="flex items-end gap-2 mb-4">
            <span className="text-5xl font-bold text-orange-900">45 800</span>
            <span className="text-2xl text-gray-600 mb-2">FCFA</span>
          </div>
          <div className="flex items-center gap-6 mb-6 text-sm">
            <span className="text-gray-600">Consommation: <span className="font-semibold">342 kWh</span></span>
            <span className="text-gray-600">Tarif: <span className="font-semibold">134 FCFA/kWh</span></span>
          </div>
          <div className="flex gap-3">
            <Button className="bg-slate-700 hover:bg-slate-600">Payer Maintenant</Button>
            <Button variant="outline">
              <Download className="w-4 h-4 mr-2" />
              Télécharger
            </Button>
          </div>
        </CardContent>
      </Card>

      <Tabs defaultValue="invoices" className="space-y-6">
        <TabsList>
          <TabsTrigger value="invoices">Factures</TabsTrigger>
          <TabsTrigger value="payments">Paiements</TabsTrigger>
          <TabsTrigger value="blockchain">Reçus Blockchain</TabsTrigger>
        </TabsList>

        <TabsContent value="invoices">
          <Card>
            <CardHeader>
              <CardTitle>Historique des Factures</CardTitle>
              <CardDescription>Toutes vos factures d'électricité</CardDescription>
            </CardHeader>
            <CardContent>
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>ID Facture</TableHead>
                    <TableHead>Période</TableHead>
                    <TableHead>Consommation</TableHead>
                    <TableHead>Montant</TableHead>
                    <TableHead>Statut</TableHead>
                    <TableHead>Actions</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {invoices.map((inv) => (
                    <TableRow key={inv.id}>
                      <TableCell className="font-medium">{inv.id}</TableCell>
                      <TableCell>{inv.period}</TableCell>
                      <TableCell>{inv.usage} kWh</TableCell>
                      <TableCell>{inv.amount.toLocaleString()} FCFA</TableCell>
                      <TableCell>
                        {inv.status === 'paid' ? (
                          <Badge variant="outline" className="bg-green-50 text-green-700 border-green-200">
                            <CheckCircle className="w-3 h-3 mr-1" /> Payée
                          </Badge>
                        ) : (
                          <Badge variant="outline" className="bg-orange-50 text-orange-700 border-orange-200">
                            <Clock className="w-3 h-3 mr-1" /> Non Payée
                          </Badge>
                        )}
                      </TableCell>
                      <TableCell>
                        <Button variant="ghost" size="sm">
                          <Download className="w-4 h-4" />
                        </Button>
                      </TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="payments">
          <Card>
            <CardHeader>
              <CardTitle>Historique des Paiements</CardTitle>
              <CardDescription>Toutes les transactions réussies</CardDescription>
            </CardHeader>
            <CardContent>
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>ID Paiement</TableHead>
                    <TableHead>Date</TableHead>
                    <TableHead>Montant</TableHead>
                    <TableHead>Méthode</TableHead>
                    <TableHead>Facture</TableHead>
                    <TableHead>Vérification</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {payments.map((p) => (
                    <TableRow key={p.id}>
                      <TableCell className="font-medium">{p.id}</TableCell>
                      <TableCell>{p.date}</TableCell>
                      <TableCell>{p.amount.toLocaleString()} FCFA</TableCell>
                      <TableCell>{p.method}</TableCell>
                      <TableCell>{p.invoice}</TableCell>
                      <TableCell>
                        <div className="flex items-center gap-2">
                          <Shield className="w-4 h-4 text-green-600" />
                          <span className="text-sm text-green-700">Vérifié</span>
                        </div>
                      </TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="blockchain">
          <Card>
            <CardHeader>
              <CardTitle>Reçus Vérifiés sur Blockchain</CardTitle>
              <CardDescription>Enregistrements immuables sur la blockchain</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {payments.map((p) => (
                  <div key={p.id} className="p-4 border rounded-lg hover:bg-gray-50 transition-colors">
                    <div className="flex items-start justify-between mb-3">
                      <div>
                        <div className="flex items-center gap-2 mb-1">
                          <h4 className="font-semibold">{p.invoice}</h4>
                          <Badge variant="outline" className="bg-green-50 text-green-700 border-green-200">
                            <CheckCircle className="w-3 h-3 mr-1" /> Vérifié
                          </Badge>
                        </div>
                        <p className="text-sm text-gray-600">{p.date}</p>
                      </div>
                      <p className="font-bold text-lg">{p.amount.toLocaleString()} FCFA</p>
                    </div>
                    <div className="bg-gray-100 p-3 rounded font-mono text-sm space-y-2">
                      <div className="flex items-center justify-between">
                        <span className="text-gray-600">Hash Blockchain:</span>
                        <code className="text-slate-700">{p.blockchainHash}</code>
                      </div>
                      <div className="flex items-center justify-between">
                        <span className="text-gray-600">Méthode:</span>
                        <span className="text-gray-900">{p.method}</span>
                      </div>
                    </div>
                    <div className="mt-3 flex items-center gap-2">
                      <Button variant="outline" size="sm">
                        <Download className="w-4 h-4 mr-2" /> Télécharger
                      </Button>
                      <Button variant="ghost" size="sm">
                        <ExternalLink className="w-4 h-4 mr-2" /> Voir sur Blockchain
                      </Button>
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>
    </div>
  )
}