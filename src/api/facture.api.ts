import axiosInstance from './axiosInstance'
import type { Facture } from '../types/facture.types'

export const factureApi = {
  getAll: async (): Promise<Facture[]> => {
    const { data } = await axiosInstance.get<Facture[]>('/factures')
    return data
  },

  getById: async (id: string): Promise<Facture> => {
    const { data } = await axiosInstance.get<Facture>(`/factures/${id}`)
    return data
  },
}