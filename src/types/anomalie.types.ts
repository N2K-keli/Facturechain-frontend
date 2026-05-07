export type TypeAnomalie = 'SURFACTURATION' | 'ERREUR_RELEVE' | 'COMPTEUR_DEFAILLANT'
export type Severite = 'LOW' | 'MEDIUM' | 'HIGH'

export interface Anomalie {
  id: string
  consommationId: string
  factureId: string
  type: TypeAnomalie
  severite: Severite
  description: string
  txHash?: string
  createdAt: string
}