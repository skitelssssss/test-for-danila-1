import type { ReactNode } from "react"
import { Link } from "react-router-dom"
import styles from "./AuthLayout.module.scss"

interface Props {
  eyebrow: string
  title: string
  subtitle?: string
  children: ReactNode
  footer?: ReactNode
}

export const AuthLayout = ({ eyebrow, title, subtitle, children, footer }: Props) => {
  return (
    <main className={styles.root}>
      <div className={styles.imageSide} aria-hidden="true">
        <img src="/images/hero-perfume.jpg" alt="" className={styles.image} />
        <div className={styles.imageOverlay} />
        <Link to="/" className={styles.brand}>
          <span className={styles.brandMain}>MAISON NOIR</span>
          <span className={styles.brandSub}>Maison de Parfum · Paris</span>
        </Link>
        <blockquote className={styles.quote}>
          <p>
            «Аромат — это самое сильное приглашение к воспоминанию,
            <br />
            которое только может предложить мир.»
          </p>
          <cite>— Жан-Пьер Лоран, перфюмер дома MAISON</cite>
        </blockquote>
      </div>

      <div className={styles.formSide}>
        <Link to="/" className={styles.brandMobile}>MAISON NOIR</Link>
        <div className={styles.formInner}>
          <p className={styles.eyebrow}>{eyebrow}</p>
          <h1 className={styles.title}>{title}</h1>
          {subtitle && <p className={styles.subtitle}>{subtitle}</p>}
          <div className={styles.content}>{children}</div>
          {footer && <div className={styles.footer}>{footer}</div>}
        </div>
      </div>
    </main>
  )
}
