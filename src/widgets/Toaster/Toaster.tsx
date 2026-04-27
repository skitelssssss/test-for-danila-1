import { useEffect } from "react"
import { useAppDispatch, useAppSelector } from "@app/store"
import { dismissToast } from "@features/ui/model/uiSlice"
import { CheckCircleOutlined, ErrorOutlineOutlined, InfoOutlined, CloseOutlined } from "@mui/icons-material"
import { IconButton } from "@mui/material"
import styles from "./Toaster.module.scss"

const ICONS = {
  success: CheckCircleOutlined,
  error: ErrorOutlineOutlined,
  info: InfoOutlined,
}

const ToastItem = ({ id, message, variant }: { id: string; message: string; variant: "success" | "error" | "info" }) => {
  const dispatch = useAppDispatch()
  const Icon = ICONS[variant]

  useEffect(() => {
    const timer = setTimeout(() => dispatch(dismissToast(id)), 4000)
    return () => clearTimeout(timer)
  }, [id, dispatch])

  return (
    <div className={`${styles.toast} ${styles[variant]}`} role="alert">
      <Icon className={styles.icon} />
      <span className={styles.message}>{message}</span>
      <IconButton size="small" onClick={() => dispatch(dismissToast(id))} aria-label="Закрыть">
        <CloseOutlined fontSize="small" />
      </IconButton>
    </div>
  )
}

export const Toaster = () => {
  const toasts = useAppSelector((s) => s.ui.toasts)

  return (
    <div className={styles.root} aria-live="polite" aria-atomic="false">
      {toasts.map((t) => (
        <ToastItem key={t.id} {...t} />
      ))}
    </div>
  )
}
