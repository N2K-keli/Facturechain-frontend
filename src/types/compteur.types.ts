export type StatutCompteur = 'ACTIF' | 'DEFAILLANT' | 'EN_MAINTENANCE'

export interface Compteur {
  id: string
  numero: string
  statut: StatutCompteur
  userId: string
  localisation: string
  createdAt: string
}