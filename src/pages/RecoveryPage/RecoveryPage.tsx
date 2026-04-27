import { useState } from "react"
import { Link } from "react-router-dom"
import { useForm } from "react-hook-form"
import { yupResolver } from "@hookform/resolvers/yup"
import { Helmet } from "react-helmet-async"
import { Alert, Button, TextField } from "@mui/material"
import { AuthLayout } from "@features/auth/ui/AuthLayout"
import { recoverySchema, type RecoveryFormValues } from "@features/auth/model/schemas"
import { authApi } from "@entities/user"

export const RecoveryPage = () => {
  const [status, setStatus] = useState<"idle" | "loading" | "success" | "error">("idle")
  const [errorMsg, setErrorMsg] = useState<string | null>(null)

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<RecoveryFormValues>({
    resolver: yupResolver(recoverySchema),
    defaultValues: { email: "" },
  })

  const onSubmit = async (values: RecoveryFormValues) => {
    setStatus("loading")
    setErrorMsg(null)
    try {
      await authApi.recoverPassword(values.email)
      setStatus("success")
    } catch (e) {
      const err = e as { message?: string }
      setErrorMsg(err.message || "Не удалось отправить письмо")
      setStatus("error")
    }
  }

  return (
    <>
      <Helmet>
        <title>Восстановление пароля — MAISON NOIR</title>
      </Helmet>
      <AuthLayout
        eyebrow="Восстановление"
        title="Забыли пароль?"
        subtitle="Введите email — мы отправим инструкции для сброса пароля."
        footer={
          <p>
            Вспомнили? <Link to="/auth/login">Вернуться ко входу</Link>
          </p>
        }
      >
        {status === "success" ? (
          <Alert severity="success" variant="outlined">
            Письмо со ссылкой на восстановление отправлено. Проверьте почту.
          </Alert>
        ) : (
          <form onSubmit={handleSubmit(onSubmit)} noValidate style={{ display: "flex", flexDirection: "column", gap: 16 }}>
            {errorMsg && <Alert severity="error" variant="outlined">{errorMsg}</Alert>}
            <TextField
              label="Email"
              type="email"
              autoComplete="email"
              fullWidth
              {...register("email")}
              error={Boolean(errors.email)}
              helperText={errors.email?.message}
              disabled={status === "loading"}
            />
            <Button type="submit" variant="contained" size="large" disabled={status === "loading"} fullWidth>
              {status === "loading" ? "Отправляем..." : "Отправить"}
            </Button>
          </form>
        )}
      </AuthLayout>
    </>
  )
}

export default RecoveryPage
