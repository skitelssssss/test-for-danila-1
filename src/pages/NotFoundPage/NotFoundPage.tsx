import { Link } from "react-router-dom"
import { Helmet } from "react-helmet-async"
import { Box, Typography, Button } from "@mui/material"
import { Section } from "@shared/ui"

export const NotFoundPage = () => {
  return (
    <>
      <Helmet>
        <title>Страница не найдена — MAISON NOIR</title>
      </Helmet>
      <Section spacing="lg">
        <Box
          sx={{
            textAlign: "center",
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            gap: 3,
            py: 8,
          }}
        >
          <Typography
            variant="h1"
            sx={{
              fontSize: { xs: "5rem", md: "8rem" },
              color: "#c9a96e",
              lineHeight: 1,
              letterSpacing: "0.05em",
            }}
          >
            404
          </Typography>
          <Typography variant="h3">Страница не найдена</Typography>
          <Typography color="text.secondary" sx={{ maxWidth: 480 }}>
            Возможно, она была перемещена или больше не существует.
            Вернитесь на главную, чтобы продолжить путешествие.
          </Typography>
          <Button component={Link} to="/" variant="contained" size="large">
            Вернуться на главную
          </Button>
        </Box>
      </Section>
    </>
  )
}

export default NotFoundPage
