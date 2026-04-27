import { useEffect } from "react"
import { Link, useLocation, useNavigate } from "react-router-dom"
import { useForm } from "react-hook-form"
import { yupResolver } from "@hookform/resolvers/yup"
import { Helmet } from "react-helmet-async"
import { Alert, Button, Checkbox, FormControlLabel, TextField } from "@mui/material"
import { AuthLayout } from "@features/auth/ui/AuthLayout"
import { loginSchema, type LoginFormValues } from "@features/auth/model/schemas"
import { useAppDispatch, useAppSelector } from "@app/store"
import {
  clearAuthError,
  loginThunk,
} from "@features/auth/model/authSlice"

interface LocationState {
  from?: string
}

export const LoginPage = () => {
  const dispatch = useAppDispatch()
  const navigate = useNavigate()
  const location = useLocation()
  const { status, error, user } = useAppSelector((s) => s.auth)
  const from = (location.state as LocationState | null)?.from || "/profile"

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<LoginFormValues>({
    resolver: yupResolver(loginSchema),
    defaultValues: { email: "", password: "" },
  })

  useEffect(() => {
    return () => {
      dispatch(clearAuthError())
    }
  }, [dispatch])

  useEffect(() => {
    if (user) navigate(from, { replace: true })
  }, [user, navigate, from])

  const onSubmit = (values: LoginFormValues) => {
    dispatch(loginThunk(values))
  }

  const isLoading = status === "loading"

  return (
    <>
      <Helmet>
        <title>Вход — MAISON NOIR</title>
        <meta name="description" content="Войдите в личный кабинет MAISON NOIR" />
      </Helmet>
      <AuthLayout
        eyebrow="Maison de Parfum"
        title="С возвращением"
        subtitle="Войдите, чтобы получить доступ к закрытым коллекциям и истории заказов."
        footer={
          <p>
            Нет аккаунта? <Link to="/auth/register">Создать аккаунт</Link>
          </p>
        }
      >
        <form onSubmit={handleSubmit(onSubmit)} noValidate style={{ display: "flex", flexDirection: "column", gap: 16 }}>
          {error && <Alert severity="error" variant="outlined">{error}</Alert>}

          <TextField
            label="Email"
            type="email"
            autoComplete="email"
            fullWidth
            {...register("email")}
            error={Boolean(errors.email)}
            helperText={errors.email?.message}
            disabled={isLoading}
          />

          <TextField
            label="Пароль"
            type="password"
            autoComplete="current-password"
            fullWidth
            {...register("password")}
            error={Boolean(errors.password)}
            helperText={errors.password?.message}
            disabled={isLoading}
          />

          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 8 }}>
            <FormControlLabel
              control={<Checkbox defaultChecked size="small" />}
              label={<span style={{ fontSize: "0.85rem", color: "rgba(245,241,234,0.7)" }}>Запомнить меня</span>}
            />
            <Link to="/auth/recovery" style={{ fontSize: "0.85rem", color: "#c9a96e" }}>
              Забыли пароль?
            </Link>
          </div>

          <Button type="submit" variant="contained" size="large" disabled={isLoading} fullWidth>
            {isLoading ? "Вход..." : "Войти"}
          </Button>
        </form>
      </AuthLayout>
    </>
  )
}

export default LoginPage
