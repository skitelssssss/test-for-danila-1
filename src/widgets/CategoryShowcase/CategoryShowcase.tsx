import { Link } from "react-router-dom"
import { ArrowForwardOutlined } from "@mui/icons-material"
import { Section, Reveal } from "@shared/ui"
import styles from "./CategoryShowcase.module.scss"

const CATEGORIES = [
  {
    title: "Парфюмерия",
    subtitle: "Авторские композиции",
    image: "/images/category-perfume.jpg",
    to: "/catalog?category=perfume",
    span: "large" as const,
  },
  {
    title: "Уход",
    subtitle: "Драгоценные формулы",
    image: "/images/category-skincare.jpg",
    to: "/catalog?category=skincare",
    span: "small" as const,
  },
  {
    title: "Макияж",
    subtitle: "Couture finish",
    image: "/images/category-makeup.jpg",
    to: "/catalog?category=makeup",
    span: "small" as const,
  },
]

export const CategoryShowcase = () => {
  return (
    <Section
      eyebrow="Универсум MAISON NOIR"
      title="Найдите свой ритуал"
      subtitle="Три территории чувственного: парфюмерия, забота о коже и макияж — каждая создана по канонам высокого искусства."
      align="center"
    >
      <div className={styles.grid}>
        {CATEGORIES.map((cat, i) => (
          <Reveal key={cat.to} delay={i * 120}>
            <Link
              to={cat.to}
              className={`${styles.card} ${cat.span === "large" ? styles.large : ""}`}
              aria-label={`${cat.title} — ${cat.subtitle}`}
            >
              <div className={styles.imageWrap}>
                <img
                  src={cat.image}
                  alt={cat.title}
                  className={styles.image}
                  loading="lazy"
                />
                <div className={styles.overlay} aria-hidden="true" />
              </div>
              <div className={styles.body}>
                <p className={styles.subtitle}>{cat.subtitle}</p>
                <h3 className={styles.title}>{cat.title}</h3>
                <span className={styles.cta}>
                  Открыть <ArrowForwardOutlined fontSize="small" />
                </span>
              </div>
            </Link>
          </Reveal>
        ))}
      </div>
    </Section>
  )
}
