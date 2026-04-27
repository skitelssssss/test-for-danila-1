import { createSlice, createAsyncThunk, type PayloadAction } from "@reduxjs/toolkit"
import { authApi } from "@entities/user"
import type {
  AuthCredentials,
  AuthResponse,
  RegisterPayload,
  User,
} from "@entities/user"
import type { AsyncStatus } from "@shared/types"
import { TOKEN_KEY } from "@shared/api/axios"

export interface AuthState {
  user: User | null
  token: string | null
  status: AsyncStatus
  error: string | null
}

const initialState: AuthState = {
  user: null,
  token: null,
  status: "idle",
  error: null,
}

export const loginThunk = createAsyncThunk<
  AuthResponse,
  AuthCredentials,
  { rejectValue: string }
>("auth/login", async (credentials, { rejectWithValue }) => {
  try {
    const result = await authApi.login(credentials)
    localStorage.setItem(TOKEN_KEY, result.token)
    return result
  } catch (e) {
    const err = e as { message?: string }
    return rejectWithValue(err.message || "Не удалось войти")
  }
})

export const registerThunk = createAsyncThunk<
  AuthResponse,
  RegisterPayload,
  { rejectValue: string }
>("auth/register", async (payload, { rejectWithValue }) => {
  try {
    const result = await authApi.register(payload)
    localStorage.setItem(TOKEN_KEY, result.token)
    return result
  } catch (e) {
    const err = e as { message?: string }
    return rejectWithValue(err.message || "Не удалось зарегистрироваться")
  }
})

const authSlice = createSlice({
  name: "auth",
  initialState,
  reducers: {
    logout(state) {
      state.user = null
      state.token = null
      state.status = "idle"
      state.error = null
      localStorage.removeItem(TOKEN_KEY)
    },
    updateUser(state, action: PayloadAction<Partial<User>>) {
      if (state.user) {
        state.user = { ...state.user, ...action.payload }
      }
    },
    clearAuthError(state) {
      state.error = null
    },
  },
  extraReducers: (builder) => {
    builder
      .addCase(loginThunk.pending, (state) => {
        state.status = "loading"
        state.error = null
      })
      .addCase(loginThunk.fulfilled, (state, action) => {
        state.status = "success"
        state.user = action.payload.user
        state.token = action.payload.token
      })
      .addCase(loginThunk.rejected, (state, action) => {
        state.status = "error"
        state.error = action.payload || "Ошибка входа"
      })
      .addCase(registerThunk.pending, (state) => {
        state.status = "loading"
        state.error = null
      })
      .addCase(registerThunk.fulfilled, (state, action) => {
        state.status = "success"
        state.user = action.payload.user
        state.token = action.payload.token
      })
      .addCase(registerThunk.rejected, (state, action) => {
        state.status = "error"
        state.error = action.payload || "Ошибка регистрации"
      })
  },
})

export const { logout, updateUser, clearAuthError } = authSlice.actions
export default authSlice.reducer
