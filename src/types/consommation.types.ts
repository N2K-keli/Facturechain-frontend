export interface Consommation {
  id: string
  compteurId: string
  valeurKwh: number
  date: string
  txHash?: string
  blockchainHash?: string
}