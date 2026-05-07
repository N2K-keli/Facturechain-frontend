import axiosInstance from './axiosInstance'
import type { Consommation } from '../types/consommation.types'

export const consommationApi = {
  getAll: async (): Promise<Consommation[]> => {
    const { data } = await axiosInstance.get<Consommation[]>('/consommations')
    return data
  },

  getByCompteur: async (compteurId: string): Promise<Consommation[]> => {
    const { data } = await axiosInstance.get<Consommation[]>(
      `/consommations/compteur/${compteurId}`
    )
    return data
  },
}