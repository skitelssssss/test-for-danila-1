import { Button } from "@mui/material"
import { ReportProblemOutlined } from "@mui/icons-material"
import styles from "./ErrorState.module.scss"

interface Props {
  message?: string
  onRetry?: () => void
}

export const ErrorState = ({
  message = "Что-то пошло не так. Попробуйте обновить страницу.",
  onRetry,
}: Props) => {
  return (
    <div className={styles.root} role="alert">
      <ReportProblemOutlined className={styles.icon} />
      <h3 className={styles.title}>Ошибка загрузки</h3>
      <p className={styles.message}>{message}</p>
      {onRetry && (
        <Button variant="outlined" onClick={onRetry}>
          Повторить
        </Button>
      )}
    </div>
  )
}
