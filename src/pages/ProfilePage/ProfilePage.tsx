"use client"

import { useState } from "react"
import { useDispatch, useSelector } from "react-redux"
import { useNavigate } from "react-router-dom"
import { Helmet } from "react-helmet-async"
import {
  Box,
  Typography,
  Button,
  TextField,
  Tabs,
  Tab,
  Avatar,
  Chip,
  Divider,
} from "@mui/material"
import LogoutIcon from "@mui/icons-material/Logout"
import { Section } from "../../shared/ui"
import type { RootState, AppDispatch } from "../../app/store"
import { logout, updateUser } from "../../features/auth/model/authSlice"
import { pushToast } from "../../features/ui/model/uiSlice"
import { mockOrders } from "../../entities/order/model/mockOrders"
import { formatPrice } from "../../shared/lib/format"
import styles from "./ProfilePage.module.scss"

export const ProfilePage = () => {
  const dispatch = useDispatch<AppDispatch>()
  const navigate = useNavigate()
  const user = useSelector((state: RootState) => state.auth.user)
  const [tab, setTab] = useState(0)
  const [form, setForm] = useState({
    firstName: user?.firstName ?? "",
    lastName: user?.lastName ?? "",
    email: user?.email ?? "",
    phone: user?.phone ?? "",
  })

  if (!user) return null

  const handleLogout = () => {
    dispatch(logout())
    dispatch(pushToast({ message: "Signed out", variant: "info" }))
    navigate("/")
  }

  const handleSave = () => {
    dispatch(updateUser(form))
    dispatch(pushToast({ message: "Profile updated", variant: "success" }))
  }

  const initials = `${user.firstName.charAt(0)}${user.lastName.charAt(0)}`.toUpperCase()

  return (
    <>
      <Helmet>
        <title>Account · MAISON NOIRE</title>
      </Helmet>

      <Section spacing="md">
        <Box className={styles.heading}>
          <Avatar className={styles.avatar} aria-hidden>
            {initials}
          </Avatar>
          <Box className={styles.info}>
            <Typography variant="overline" className={styles.eyebrow}>
              My Account
            </Typography>
            <Typography variant="h2" className={styles.name}>
              {user.firstName} {user.lastName}
            </Typography>
            <Typography variant="body2" color="text.secondary">
              {user.email}
            </Typography>
          </Box>
          <Button
            variant="outlined"
            startIcon={<LogoutIcon />}
            onClick={handleLogout}
            className={styles.logoutBtn}
          >
            Sign out
          </Button>
        </Box>

        <Tabs
          value={tab}
          onChange={(_, v) => setTab(v)}
          className={styles.tabs}
          aria-label="Profile sections"
        >
          <Tab label="Personal data" />
          <Tab label="Order history" />
          <Tab label="Addresses" />
        </Tabs>

        <Box className={styles.panel}>
          {tab === 0 && (
            <div className={styles.form}>
              <Typography variant="h5" className={styles.sectionTitle}>
                Personal information
              </Typography>
              <div className={styles.formGrid}>
                <TextField
                  label="First name"
                  value={form.firstName}
                  onChange={(e) => setForm({ ...form, firstName: e.target.value })}
                  fullWidth
                />
                <TextField
                  label="Last name"
                  value={form.lastName}
                  onChange={(e) => setForm({ ...form, lastName: e.target.value })}
                  fullWidth
                />
                <TextField
                  label="Email"
                  type="email"
                  value={form.email}
                  onChange={(e) => setForm({ ...form, email: e.target.value })}
                  fullWidth
                />
                <TextField
                  label="Phone"
                  value={form.phone}
                  onChange={(e) => setForm({ ...form, phone: e.target.value })}
                  fullWidth
                  placeholder="+7 (___) ___-__-__"
                />
              </div>
              <Box className={styles.formActions}>
                <Button variant="contained" color="primary" onClick={handleSave}>
                  Save changes
                </Button>
              </Box>
            </div>
          )}

          {tab === 1 && (
            <div className={styles.orders}>
              <Typography variant="h5" className={styles.sectionTitle}>
                Order history
              </Typography>
              {mockOrders.map((order) => (
                <article key={order.id} className={styles.order}>
                  <Box className={styles.orderHeader}>
                    <div>
                      <Typography variant="overline" className={styles.orderNumber}>
                        Order #{order.number}
                      </Typography>
                      <Typography variant="body2" color="text.secondary">
                        {new Date(order.date).toLocaleDateString("en-US", {
                          year: "numeric",
                          month: "long",
                          day: "numeric",
                        })}
                      </Typography>
                    </div>
                    <Chip
                      label={order.status}
                      size="small"
                      className={`${styles.status} ${styles[`status_${order.status}`]}`}
                    />
                  </Box>
                  <Divider className={styles.orderDivider} />
                  <div className={styles.orderItems}>
                    {order.items.map((item) => (
                      <div key={item.productId} className={styles.orderItem}>
                        <img src={item.productImage || "/placeholder.svg"} alt={item.productName} loading="lazy" />
                        <div className={styles.orderItemInfo}>
                          <Typography variant="body2">{item.productName}</Typography>
                          <Typography variant="caption" color="text.secondary">
                            {item.quantity} × {formatPrice(item.price)}
                          </Typography>
                        </div>
                      </div>
                    ))}
                  </div>
                  <Box className={styles.orderTotal}>
                    <span>Total</span>
                    <span>{formatPrice(order.total)}</span>
                  </Box>
                </article>
              ))}
            </div>
          )}

          {tab === 2 && (
            <div className={styles.addresses}>
              <Typography variant="h5" className={styles.sectionTitle}>
                Saved addresses
              </Typography>
              <Typography color="text.secondary" className={styles.addressEmpty}>
                You haven&apos;t saved any addresses yet.
              </Typography>
              <Button variant="outlined">Add new address</Button>
            </div>
          )}
        </Box>
      </Section>
    </>
  )
}

export default ProfilePage
