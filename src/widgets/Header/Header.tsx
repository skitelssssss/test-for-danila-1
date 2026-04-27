import { useEffect, useState } from "react"
import { Link, NavLink, useNavigate } from "react-router-dom"
import { Badge, IconButton, Drawer } from "@mui/material"
import {
  ShoppingBagOutlined,
  PersonOutlineOutlined,
  SearchOutlined,
  MenuOutlined,
  CloseOutlined,
} from "@mui/icons-material"
import { useAppDispatch, useAppSelector } from "@app/store"
import { selectCartCount } from "@features/cart/model/selectors"
import {
  closeMobileMenu,
  openMobileMenu,
} from "@features/ui/model/uiSlice"
import styles from "./Header.module.scss"

const NAV_LINKS = [
  { label: "Парфюмерия", to: "/catalog?category=perfume" },
  { label: "Уход", to: "/catalog?category=skincare" },
  { label: "Макияж", to: "/catalog?category=makeup" },
  { label: "Тело", to: "/catalog?category=body" },
  { label: "О бренде", to: "/about" },
]

export const Header = () => {
  const dispatch = useAppDispatch()
  const navigate = useNavigate()
  const cartCount = useAppSelector(selectCartCount)
  const isAuth = useAppSelector((s) => Boolean(s.auth.user))
  const isMobileMenuOpen = useAppSelector((s) => s.ui.isMobileMenuOpen)

  const [scrolled, setScrolled] = useState(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24)
    onScroll()
    window.addEventListener("scroll", onScroll, { passive: true })
    return () => window.removeEventListener("scroll", onScroll)
  }, [])

  const handleAccountClick = () => {
    navigate(isAuth ? "/profile" : "/auth/login")
  }

  return (
    <>
      <div className={styles.announcement} role="region" aria-label="Объявление">
        <div className="container">
          <p>Бесплатная доставка от 15 000 ₽ · Образцы в подарок к каждому заказу</p>
        </div>
      </div>

      <header className={`${styles.header} ${scrolled ? styles.scrolled : ""}`}>
        <div className={`container ${styles.inner}`}>
          <div className={styles.left}>
            <IconButton
              className={styles.menuBtn}
              onClick={() => dispatch(openMobileMenu())}
              aria-label="Открыть меню"
            >
              <MenuOutlined />
            </IconButton>
            <nav className={styles.nav} aria-label="Главная навигация">
              {NAV_LINKS.map((link) => (
                <NavLink
                  key={link.to}
                  to={link.to}
                  className={({ isActive }) =>
                    `${styles.navLink} ${isActive ? styles.navLinkActive : ""}`
                  }
                >
                  {link.label}
                </NavLink>
              ))}
            </nav>
          </div>

          <Link to="/" className={styles.logo} aria-label="MAISON NOIR — на главную">
            <span className={styles.logoMain}>MAISON</span>
            <span className={styles.logoSub}>NOIR</span>
          </Link>

          <div className={styles.actions}>
            <IconButton aria-label="Поиск" className={styles.action}>
              <SearchOutlined />
            </IconButton>
            <IconButton
              aria-label={isAuth ? "Личный кабинет" : "Войти"}
              onClick={handleAccountClick}
              className={styles.action}
            >
              <PersonOutlineOutlined />
            </IconButton>
            <IconButton
              aria-label={`Корзина, товаров: ${cartCount}`}
              onClick={() => navigate("/cart")}
              className={styles.action}
            >
              <Badge
                badgeContent={cartCount}
                color="primary"
                overlap="circular"
                sx={{
                  "& .MuiBadge-badge": {
                    backgroundColor: "#c9a96e",
                    color: "#0d0d0d",
                    fontSize: "0.65rem",
                    fontWeight: 600,
                    minWidth: 18,
                    height: 18,
                  },
                }}
              >
                <ShoppingBagOutlined />
              </Badge>
            </IconButton>
          </div>
        </div>
      </header>

      <Drawer
        anchor="left"
        open={isMobileMenuOpen}
        onClose={() => dispatch(closeMobileMenu())}
        ModalProps={{ keepMounted: true }}
        PaperProps={{
          sx: {
            width: { xs: "85vw", sm: 380 },
            backgroundColor: "#0d0d0d",
            backgroundImage: "none",
            borderRight: "1px solid rgba(245, 241, 234, 0.08)",
          },
        }}
      >
        <div className={styles.drawer}>
          <div className={styles.drawerHeader}>
            <span className={styles.drawerLogo}>MAISON NOIR</span>
            <IconButton
              onClick={() => dispatch(closeMobileMenu())}
              aria-label="Закрыть меню"
            >
              <CloseOutlined />
            </IconButton>
          </div>
          <nav className={styles.drawerNav} aria-label="Мобильная навигация">
            {NAV_LINKS.map((link) => (
              <Link
                key={link.to}
                to={link.to}
                className={styles.drawerLink}
                onClick={() => dispatch(closeMobileMenu())}
              >
                {link.label}
              </Link>
            ))}
            <div className={styles.drawerDivider} />
            <Link
              to={isAuth ? "/profile" : "/auth/login"}
              className={styles.drawerLink}
              onClick={() => dispatch(closeMobileMenu())}
            >
              {isAuth ? "Личный кабинет" : "Войти"}
            </Link>
            <Link
              to="/cart"
              className={styles.drawerLink}
              onClick={() => dispatch(closeMobileMenu())}
            >
              Корзина {cartCount > 0 && `(${cartCount})`}
            </Link>
          </nav>
        </div>
      </Drawer>
    </>
  )
}
