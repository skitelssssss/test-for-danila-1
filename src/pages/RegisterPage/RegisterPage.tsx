import { useEffect } from "react"
import { Link, useNavigate } from "react-router-dom"
import { useForm, Controller } from "react-hook-form"
import { yupResolver } from "@hookform/resolvers/yup"
import { Helmet } from "react-helmet-async"
import { Alert, Button, Checkbox, FormControlLabel, FormHelperText, TextField } from "@mui/material"
import { AuthLayout } from "@features/auth/ui/AuthLayout"
import { registerSchema, type RegisterFormValues } from "@features/auth/model/schemas"
import { useAppDispatch, useAppSelector } from "@app/store"
import { clearAuthError, registerThunk } from "@features/auth/model/authSlice"

export const RegisterPage = () => {
  const dispatch = useAppDispatch()
  const navigate = useNavigate()
  const { status, error, user } = useAppSelector((s) => s.auth)

  const {
    register,
    handleSubmit,
    control,
    formState: { errors },
  } = useForm<RegisterFormValues>({
    resolver: yupResolver(registerSchema),
    defaultValues: {
      firstName: "",
      lastName: "",
      email: "",
      password: "",
      confirmPassword: "",
      agree: false,
    },
  })

  useEffect(() => {
    return () => {
      dispatch(clearAuthError())
    }
  }, [dispatch])

  useEffect(() => {
    if (user) navigate("/profile", { replace: true })
  }, [user, navigate])

  const onSubmit = (values: RegisterFormValues) => {
    dispatch(
      registerThunk({
        firstName: values.firstName,
        lastName: values.lastName,
        email: values.email,
        password: values.password,
      }),
    )
  }

  const isLoading = status === "loading"

  return (
    <>
      <Helmet>
        <title>Регистрация — MAISON NOIR</title>
        <meta name="description" content="Создайте аккаунт MAISON NOIR" />
      </Helmet>
      <AuthLayout
        eyebrow="Присоединиться"
        title="Создать аккаунт"
        subtitle="10% на первый заказ и доступ к лимитированным коллекциям."
        footer={
          <p>
            Уже есть аккаунт? <Link to="/auth/login">Войти</Link>
          </p>
        }
      >
        <form onSubmit={handleSubmit(onSubmit)} noValidate style={{ display: "flex", flexDirection: "column", gap: 16 }}>
          {error && <Alert severity="error" variant="outlined">{error}</Alert>}

          <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 12 }}>
            <TextField
              label="Имя"
              fullWidth
              {...register("firstName")}
              error={Boolean(errors.firstName)}
              helperText={errors.firstName?.message}
              disabled={isLoading}
            />
            <TextField
              label="Фамилия"
              fullWidth
              {...register("lastName")}
              error={Boolean(errors.lastName)}
              helperText={errors.lastName?.message}
              disabled={isLoading}
            />
          </div>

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
            autoComplete="new-password"
            fullWidth
            {...register("password")}
            error={Boolean(errors.password)}
            helperText={errors.password?.message}
            disabled={isLoading}
          />

          <TextField
            label="Подтвердите пароль"
            type="password"
            autoComplete="new-password"
            fullWidth
            {...register("confirmPassword")}
            error={Boolean(errors.confirmPassword)}
            helperText={errors.confirmPassword?.message}
            disabled={isLoading}
          />

          <div>
            <Controller
              name="agree"
              control={control}
              render={({ field }) => (
                <FormControlLabel
                  control={
                    <Checkbox
                      {...field}
                      checked={field.value}
                      onChange={(e) => field.onChange(e.target.checked)}
                      size="small"
                    />
                  }
                  label={
                    <span style={{ fontSize: "0.85rem", color: "rgba(245,241,234,0.7)" }}>
                      Я согласен с <Link to="/privacy" style={{ color: "#c9a96e" }}>политикой обработки данных</Link>
                    </span>
                  }
                />
              )}
            />
            {errors.agree && (
              <FormHelperText error>{errors.agree.message}</FormHelperText>
            )}
          </div>

          <Button type="submit" variant="contained" size="large" disabled={isLoading} fullWidth>
            {isLoading ? "Создаём аккаунт..." : "Создать аккаунт"}
          </Button>
        </form>
      </AuthLayout>
    </>
  )
}

export default RegisterPage
