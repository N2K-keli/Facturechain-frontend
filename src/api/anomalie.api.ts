import axiosInstance from './axiosInstance'
import type { Anomalie } from '../types/anomalie.types'

export const anomalieApi = {
  getAll: async (): Promise<Anomalie[]> => {
    const { data } = await axiosInstance.get<Anomalie[]>('/anomalies')
    return data
  },

  getById: async (id: string): Promise<Anomalie> => {
    const { data } = await axiosInstance.get<Anomalie>(`/anomalies/${id}`)
    return data
  },
}