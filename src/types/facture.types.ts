export type StatutFacture = 'EN_ATTENTE' | 'PAYEE' | 'CONTESTEE'

export interface Facture {
  id: string
  consommationId: string
  userId: string
  montant: number
  statut: StatutFacture
  hash?: string
  txHash?: string
  version: number
  isActive: boolean
  qrCode: string
  createdAt: string
}