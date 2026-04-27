import type { ReactNode } from "react"
import styles from "./Section.module.scss"

interface Props {
  children: ReactNode
  eyebrow?: string
  title?: ReactNode
  subtitle?: string
  align?: "left" | "center"
  spacing?: "sm" | "md" | "lg"
  background?: "default" | "surface"
  as?: "section" | "div" | "article"
  id?: string
}

export const Section = ({
  children,
  eyebrow,
  title,
  subtitle,
  align = "left",
  spacing = "lg",
  background = "default",
  as: Tag = "section",
  id,
}: Props) => {
  return (
    <Tag
      id={id}
      className={`${styles.section} ${styles[`spacing-${spacing}`]} ${styles[`bg-${background}`]}`}
    >
      <div className="container">
        {(eyebrow || title || subtitle) && (
          <header className={`${styles.header} ${styles[`align-${align}`]}`}>
            {eyebrow && <p className={styles.eyebrow}>{eyebrow}</p>}
            {title && <h2 className={styles.title}>{title}</h2>}
            {subtitle && <p className={styles.subtitle}>{subtitle}</p>}
          </header>
        )}
        {children}
      </div>
    </Tag>
  )
}
