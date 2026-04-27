import type { AuthCredentials, AuthResponse, RegisterPayload, User } from "../model/types"

const delay = (ms: number) => new Promise((r) => setTimeout(r, ms))

const generateToken = () => "mock_" + Math.random().toString(36).slice(2) + Date.now()

const buildUser = (email: string, firstName: string, lastName: string): User => ({
  id: "u-" + Math.random().toString(36).slice(2, 10),
  email,
  firstName,
  lastName,
  loyaltyTier: "silver",
  loyaltyPoints: 0,
  createdAt: new Date().toISOString(),
})

export const authApi = {
  async login({ email, password }: AuthCredentials): Promise<AuthResponse> {
    await delay(700)
    if (!email.includes("@") || password.length < 6) {
      throw { message: "Неверный email или пароль", status: 401 }
    }
    return {
      user: {
        id: "u-demo",
        email,
        firstName: "Анна",
        lastName: "Воронова",
        phone: "+7 (985) 123-45-67",
        loyaltyTier: "gold",
        loyaltyPoints: 4250,
        createdAt: "2023-04-15T10:00:00Z",
      },
      token: generateToken(),
    }
  },

  async register(payload: RegisterPayload): Promise<AuthResponse> {
    await delay(800)
    return {
      user: buildUser(payload.email, payload.firstName, payload.lastName),
      token: generateToken(),
    }
  },

  async recoverPassword(email: string): Promise<{ success: boolean }> {
    await delay(600)
    if (!email.includes("@")) throw { message: "Введите корректный email" }
    return { success: true }
  },
}
