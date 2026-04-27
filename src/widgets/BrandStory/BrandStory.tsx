import { Link } from "react-router-dom"
import { Button } from "@mui/material"
import { Section, Reveal } from "@shared/ui"
import styles from "./BrandStory.module.scss"

const STATS = [
  { value: "1923", label: "Год основания" },
  { value: "Грасс", label: "Сердце ателье" },
  { value: "47", label: "Авторских композиций" },
]

export const BrandStory = () => {
  return (
    <Section spacing="lg">
      <div className={styles.grid}>
        <Reveal>
          <div className={styles.imageWrap}>
            <img
              src="/images/brand-story.jpg"
              alt="Мастер парфюмер за работой в ателье MAISON NOIR"
              className={styles.image}
              loading="lazy"
            />
            <div className={styles.imageBorder} aria-hidden="true" />
          </div>
        </Reveal>

        <Reveal delay={150}>
          <div className={styles.content}>
            <p className={styles.eyebrow}>Дом MAISON</p>
            <h2 className={styles.title}>
              Сто лет искусства<br />
              <em>в каждой капле</em>
            </h2>
            <div className={styles.body}>
              <p>
                MAISON NOIR — независимый парфюмерный дом, основанный в 1923 году в сердце
                Грасса. Четыре поколения мастеров парфюмеров создают композиции вручную,
                используя редчайшие натуральные эссенции из Прованса, Калабрии и долины Кашмира.
              </p>
              <p>
                Каждый флакон — это диалог между традицией и современностью, между классическим
                ремеслом и смелым художественным видением.
              </p>
            </div>

            <ul className={styles.stats}>
              {STATS.map((stat) => (
                <li key={stat.label}>
                  <span className={styles.statValue}>{stat.value}</span>
                  <span className={styles.statLabel}>{stat.label}</span>
                </li>
              ))}
            </ul>

            <Button component={Link} to="/about" variant="outlined" size="large">
              Узнать больше
            </Button>
          </div>
        </Reveal>
      </div>
    </Section>
  )
}
