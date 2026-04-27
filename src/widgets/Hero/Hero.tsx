import { Link } from "react-router-dom"
import { Button } from "@mui/material"
import { ArrowForwardOutlined } from "@mui/icons-material"
import styles from "./Hero.module.scss"

export const Hero = () => {
  return (
    <section className={styles.hero} aria-label="Главный баннер">
      <div className={styles.imageWrap}>
        <img
          src="/images/hero-perfume.jpg"
          alt="Флакон Noir Absolu — флагманский аромат коллекции"
          className={styles.image}
        />
        <div className={styles.gradient} aria-hidden="true" />
      </div>

      <div className={`container ${styles.content}`}>
        <div className={styles.inner}>
          <p className={styles.eyebrow}>Новая коллекция · 2026</p>
          <h1 className={styles.title}>
            Le Noir
            <br />
            <em>Absolu</em>
          </h1>
          <p className={styles.subtitle}>
            Семь авторских композиций, созданных в нашем ателье в Грассе.
            Чёрный перец, императорская роза и редкий уд — нота за нотой.
          </p>

          <div className={styles.actions}>
            <Button
              component={Link}
              to="/catalog?category=perfume"
              variant="contained"
              size="large"
              endIcon={<ArrowForwardOutlined />}
            >
              Открыть коллекцию
            </Button>
            <Button component={Link} to="/about" variant="outlined" size="large">
              История бренда
            </Button>
          </div>
        </div>

        <div className={styles.scrollHint} aria-hidden="true">
          <span className={styles.scrollLine} />
          <span className={styles.scrollLabel}>Прокрутите ниже</span>
        </div>
      </div>
    </section>
  )
}
