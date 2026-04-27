import { Outlet, useLocation } from "react-router-dom"
import { useEffect } from "react"
import { Header } from "@widgets/Header/Header"
import { Footer } from "@widgets/Footer/Footer"
import { CartDrawer } from "@widgets/CartDrawer/CartDrawer"
import { Toaster } from "@widgets/Toaster/Toaster"

export const MainLayout = () => {
  const { pathname } = useLocation()

  useEffect(() => {
    window.scrollTo({ top: 0, left: 0, behavior: "auto" })
  }, [pathname])

  const isAuthRoute = pathname.startsWith("/auth")

  return (
    <>
      <a
        href="#main-content"
        style={{
          position: "absolute",
          left: "-9999px",
          top: "auto",
          width: 1,
          height: 1,
          overflow: "hidden",
        }}
        onFocus={(e) => {
          e.currentTarget.style.cssText =
            "position:fixed;left:1rem;top:1rem;width:auto;height:auto;padding:.75rem 1rem;background:#0d0d0d;color:#c9a96e;border:1px solid #c9a96e;z-index:9999;"
        }}
        onBlur={(e) => {
          e.currentTarget.style.cssText =
            "position:absolute;left:-9999px;top:auto;width:1px;height:1px;overflow:hidden;"
        }}
      >
        Перейти к основному содержимому
      </a>
      {!isAuthRoute && <Header />}
      <main id="main-content" tabIndex={-1}>
        <Outlet />
      </main>
      {!isAuthRoute && <Footer />}
      <CartDrawer />
      <Toaster />
    </>
  )
}
