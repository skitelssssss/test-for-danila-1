import { Link } from "react-router-dom"
import { TextField, Button } from "@mui/material"
import {
  Instagram,
  FacebookOutlined,
  AlternateEmailOutlined,
  ArrowForwardOutlined,
} from "@mui/icons-material"
import styles from "./Footer.module.scss"
import { useState, type FormEvent } from "react"

const SECTIONS = [
  {
    title: "Магазин",
    links: [
      { label: "Парфюмерия", to: "/catalog?category=perfume" },
      { label: "Уход за кожей", to: "/catalog?category=skincare" },
      { label: "Макияж", to: "/catalog?category=makeup" },
      { label: "Сеты и подарки", to: "/catalog" },
    ],
  },
  {
    title: "Дом MAISON",
    links: [
      { label: "О бренде", to: "/about" },
      { label: "Журнал", to: "/journal" },
      { label: "Атélье", to: "/atelier" },
      { label: "Карьера", to: "/career" },
    ],
  },
  {
    title: "Сервис",
    links: [
      { label: "Доставка и оплата", to: "/delivery" },
      { label: "Возврат", to: "/returns" },
      { label: "Программа лояльности", to: "/loyalty" },
      { label: "Контакты", to: "/contacts" },
    ],
  },
]

export const Footer = () => {
  const [email, setEmail] = useState("")
  const [subscribed, setSubscribed] = useState(false)

  const handleSubscribe = (e: FormEvent) => {
    e.preventDefault()
    if (!email.includes("@")) return
    setSubscribed(true)
    setEmail("")
    setTimeout(() => setSubscribed(false), 4000)
  }

  return (
    <footer className={styles.footer}>
      <div className="container">
        <div className={styles.top}>
          <div className={styles.brandBlock}>
            <p className={styles.eyebrow}>Подпишитесь на рассылку</p>
            <h2 className={styles.title}>
              Получите 10% на первый заказ
              <br />
              <em>и доступ к закрытым коллекциям</em>
            </h2>

            <form className={styles.form} onSubmit={handleSubscribe} noValidate>
              <TextField
                type="email"
                placeholder="email@maison-noir.com"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                fullWidth
                variant="outlined"
                size="small"
                aria-label="Email для подписки"
                required
                InputProps={{
                  startAdornment: (
                    <AlternateEmailOutlined
                      sx={{ color: "rgba(245,241,234,0.4)", mr: 1, fontSize: 18 }}
                    />
                  ),
                }}
              />
              <Button
                type="submit"
                variant="contained"
                endIcon={<ArrowForwardOutlined />}
              >
                Подписаться
              </Button>
            </form>

            {subscribed && (
              <p className={styles.success} role="status">
                Спасибо! Промокод отправлен на ваш email.
              </p>
            )}
          </div>

          <div className={styles.sections}>
            {SECTIONS.map((section) => (
              <div key={section.title} className={styles.section}>
                <h3 className={styles.sectionTitle}>{section.title}</h3>
                <ul className={styles.sectionList}>
                  {section.links.map((link) => (
                    <li key={link.to}>
                      <Link to={link.to} className={styles.sectionLink}>
                        {link.label}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>

        <div className={styles.bottom}>
          <Link to="/" className={styles.logo} aria-label="MAISON NOIR">
            <span className={styles.logoMain}>MAISON NOIR</span>
            <span className={styles.logoSub}>Maison de Parfum · Paris · Moscow</span>
          </Link>

          <div className={styles.social} aria-label="Социальные сети">
            <a href="#" aria-label="Instagram" className={styles.socialLink}>
              <Instagram />
            </a>
            <a href="#" aria-label="Facebook" className={styles.socialLink}>
              <FacebookOutlined />
            </a>
          </div>

          <div className={styles.legal}>
            <p>© 2026 Maison Noir. Все права защищены.</p>
            <div className={styles.legalLinks}>
              <Link to="/privacy">Конфиденциальность</Link>
              <Link to="/terms">Публичная оферта</Link>
            </div>
          </div>
        </div>
      </div>
    </footer>
  )
}
