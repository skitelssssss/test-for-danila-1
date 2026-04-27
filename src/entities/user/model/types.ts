export interface User {
  id: string
  email: string
  firstName: string
  lastName: string
  phone?: string
  birthDate?: string
  avatarUrl?: string
  loyaltyTier: "silver" | "gold" | "platinum"
  loyaltyPoints: number
  createdAt: string
}

export interface AuthCredentials {
  email: string
  password: string
}

export interface RegisterPayload {
  email: string
  password: string
  firstName: string
  lastName: string
}

export interface AuthResponse {
  user: User
  token: string
}
