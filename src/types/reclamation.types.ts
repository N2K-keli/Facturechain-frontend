export type StatutReclam = 'SOUMISE' | 'EN_COURS' | 'RESOLUE' | 'REJETEE'

export interface Reclamation {
  id: string
  userId: string
  factureId: string
  meterNumber: string
  billedAmount: number
  realAmount: number
  motif: string
  fileUrl?: string
  statut: StatutReclam
  txHash?: string
  resolution?: string
  createdAt: string
}

export interface ReclamationPayload {
  factureId: string
  meterNumber: string
  billedAmount: number
  realAmount: number
  motif: string
  fileUrl?: string
}