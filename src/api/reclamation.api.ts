import axiosInstance from './axiosInstance'
import type { Reclamation, ReclamationPayload } from '../types/reclamation.types'

export const reclamationApi = {
  getAll: async (): Promise<Reclamation[]> => {
    const { data } = await axiosInstance.get<Reclamation[]>('/reclamations')
    return data
  },

  getById: async (id: string): Promise<Reclamation> => {
    const { data } = await axiosInstance.get<Reclamation>(`/reclamations/${id}`)
    return data
  },

  submit: async (payload: ReclamationPayload): Promise<Reclamation> => {
    const { data } = await axiosInstance.post<Reclamation>('/reclamations', payload)
    return data
  },

  updateStatus: async (id: string, statut: string): Promise<Reclamation> => {
    const { data } = await axiosInstance.patch<Reclamation>(
      `/reclamations/${id}/statut`,
      { statut }
    )
    return data
  },
}