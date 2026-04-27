import { lazy, Suspense } from "react"
import { Routes, Route, Navigate } from "react-router-dom"
import { MainLayout } from "@app/layouts/MainLayout"
import { ProtectedRoute } from "@features/auth/ui/ProtectedRoute"
import { Loader } from "@shared/ui"

const HomePage = lazy(() => import("@pages/HomePage/HomePage"))
const CatalogPage = lazy(() => import("@pages/CatalogPage/CatalogPage"))
const ProductPage = lazy(() => import("@pages/ProductPage/ProductPage"))
const CartPage = lazy(() => import("@pages/CartPage/CartPage"))
const ProfilePage = lazy(() => import("@pages/ProfilePage/ProfilePage"))
const LoginPage = lazy(() => import("@pages/LoginPage/LoginPage"))
const RegisterPage = lazy(() => import("@pages/RegisterPage/RegisterPage"))
const RecoveryPage = lazy(() => import("@pages/RecoveryPage/RecoveryPage"))
const NotFoundPage = lazy(() => import("@pages/NotFoundPage/NotFoundPage"))

export const AppRouter = () => (
  <Suspense fallback={<Loader fullscreen label="Загрузка..." />}>
    <Routes>
      <Route element={<MainLayout />}>
        <Route path="/" element={<HomePage />} />
        <Route path="/catalog" element={<CatalogPage />} />
        <Route path="/product/:slug" element={<ProductPage />} />
        <Route path="/cart" element={<CartPage />} />
        <Route path="/auth/login" element={<LoginPage />} />
        <Route path="/auth/register" element={<RegisterPage />} />
        <Route path="/auth/recovery" element={<RecoveryPage />} />
        {/* Backward compat */}
        <Route path="/login" element={<Navigate to="/auth/login" replace />} />
        <Route path="/register" element={<Navigate to="/auth/register" replace />} />
        <Route
          path="/profile"
          element={
            <ProtectedRoute>
              <ProfilePage />
            </ProtectedRoute>
          }
        />
        <Route path="*" element={<NotFoundPage />} />
      </Route>
    </Routes>
  </Suspense>
)
