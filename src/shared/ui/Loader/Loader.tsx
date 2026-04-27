import styles from "./Loader.module.scss"

interface Props {
  fullscreen?: boolean
  label?: string
}

export const Loader = ({ fullscreen = false, label = "Загрузка" }: Props) => {
  return (
    <div
      className={fullscreen ? styles.fullscreen : styles.inline}
      role="status"
      aria-live="polite"
    >
      <div className={styles.ring} aria-hidden="true">
        <span />
        <span />
        <span />
      </div>
      <span className={styles.label}>{label}</span>
    </div>
  )
}
