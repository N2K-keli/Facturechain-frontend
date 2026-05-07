export type Role = 'ABONNE' | 'OPERATEUR' | 'REGULATEUR'

export interface User {
  id: string
  name: string
  email: string
  role: Role
  createdAt: string
}

export interface AuthResponse {
  user: User
  token: string
}

export interface LoginPayload {
  email: string
  password: string
}

export interface RegisterPayload {
  name: string
  email: string
  password: string
  phone: string
  address: string
  meterNumber: string
  idCard: string
}