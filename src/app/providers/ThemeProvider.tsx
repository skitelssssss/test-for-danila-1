import { createTheme, ThemeProvider as MuiThemeProvider, CssBaseline } from "@mui/material"
import type { ReactNode } from "react"

export const luxuryTheme = createTheme({
  palette: {
    mode: "dark",
    primary: {
      main: "#c9a96e",
      light: "#d4b97a",
      dark: "#a88c54",
      contrastText: "#0d0d0d",
    },
    secondary: {
      main: "#f5f1ea",
      contrastText: "#0d0d0d",
    },
    background: {
      default: "#0d0d0d",
      paper: "#1a1a1a",
    },
    text: {
      primary: "#f5f1ea",
      secondary: "rgba(245, 241, 234, 0.6)",
      disabled: "rgba(245, 241, 234, 0.4)",
    },
    divider: "rgba(245, 241, 234, 0.08)",
    error: { main: "#c44545" },
    success: { main: "#6b8e5a" },
  },
  typography: {
    fontFamily: '"Inter", -apple-system, "Segoe UI", sans-serif',
    h1: {
      fontFamily: '"Cormorant Garamond", serif',
      fontWeight: 400,
      letterSpacing: "-0.02em",
    },
    h2: {
      fontFamily: '"Cormorant Garamond", serif',
      fontWeight: 400,
      letterSpacing: "-0.015em",
    },
    h3: {
      fontFamily: '"Cormorant Garamond", serif',
      fontWeight: 400,
    },
    h4: {
      fontFamily: '"Cormorant Garamond", serif',
      fontWeight: 400,
    },
    h5: { fontFamily: '"Cormorant Garamond", serif', fontWeight: 500 },
    h6: { fontFamily: '"Cormorant Garamond", serif', fontWeight: 500 },
    button: {
      fontFamily: '"Inter", sans-serif',
      fontWeight: 500,
      letterSpacing: "0.12em",
      textTransform: "uppercase",
      fontSize: "0.78rem",
    },
    body1: { fontSize: "1rem", lineHeight: 1.6 },
    body2: { fontSize: "0.9rem", lineHeight: 1.6 },
  },
  shape: {
    borderRadius: 2,
  },
  components: {
    MuiButton: {
      styleOverrides: {
        root: {
          borderRadius: 0,
          padding: "14px 32px",
          transition: "all 350ms cubic-bezier(0.4, 0, 0.2, 1)",
          boxShadow: "none",
          "&:hover": { boxShadow: "none" },
        },
        contained: {
          backgroundColor: "#c9a96e",
          color: "#0d0d0d",
          "&:hover": {
            backgroundColor: "#d4b97a",
          },
        },
        outlined: {
          borderColor: "rgba(245, 241, 234, 0.4)",
          color: "#f5f1ea",
          "&:hover": {
            borderColor: "#c9a96e",
            backgroundColor: "rgba(201, 169, 110, 0.08)",
          },
        },
        text: {
          color: "#f5f1ea",
          "&:hover": {
            backgroundColor: "rgba(201, 169, 110, 0.08)",
            color: "#c9a96e",
          },
        },
      },
    },
    MuiOutlinedInput: {
      styleOverrides: {
        root: {
          borderRadius: 0,
          backgroundColor: "transparent",
          "& .MuiOutlinedInput-notchedOutline": {
            borderColor: "rgba(245, 241, 234, 0.16)",
          },
          "&:hover .MuiOutlinedInput-notchedOutline": {
            borderColor: "rgba(245, 241, 234, 0.4)",
          },
          "&.Mui-focused .MuiOutlinedInput-notchedOutline": {
            borderColor: "#c9a96e",
            borderWidth: "1px",
          },
        },
        input: {
          padding: "14px 16px",
          color: "#f5f1ea",
        },
      },
    },
    MuiInputLabel: {
      styleOverrides: {
        root: {
          color: "rgba(245, 241, 234, 0.6)",
          fontSize: "0.85rem",
          letterSpacing: "0.05em",
          "&.Mui-focused": { color: "#c9a96e" },
        },
      },
    },
    MuiPaper: {
      styleOverrides: {
        root: {
          backgroundImage: "none",
          backgroundColor: "#1a1a1a",
        },
      },
    },
    MuiDialog: {
      styleOverrides: {
        paper: {
          borderRadius: 0,
          border: "1px solid rgba(245, 241, 234, 0.08)",
        },
      },
    },
    MuiDrawer: {
      styleOverrides: {
        paper: {
          backgroundColor: "#0d0d0d",
          backgroundImage: "none",
          borderColor: "rgba(245, 241, 234, 0.08)",
        },
      },
    },
    MuiMenu: {
      styleOverrides: {
        paper: {
          borderRadius: 0,
          border: "1px solid rgba(245, 241, 234, 0.08)",
        },
      },
    },
    MuiChip: {
      styleOverrides: {
        root: {
          borderRadius: 0,
          fontFamily: '"Inter", sans-serif',
          fontSize: "0.72rem",
          letterSpacing: "0.1em",
          textTransform: "uppercase",
        },
      },
    },
    MuiSlider: {
      styleOverrides: {
        root: { color: "#c9a96e" },
        thumb: {
          backgroundColor: "#c9a96e",
          "&:hover, &.Mui-focusVisible": {
            boxShadow: "0 0 0 8px rgba(201, 169, 110, 0.16)",
          },
        },
      },
    },
    MuiCheckbox: {
      styleOverrides: {
        root: {
          color: "rgba(245, 241, 234, 0.4)",
          "&.Mui-checked": { color: "#c9a96e" },
        },
      },
    },
    MuiRadio: {
      styleOverrides: {
        root: {
          color: "rgba(245, 241, 234, 0.4)",
          "&.Mui-checked": { color: "#c9a96e" },
        },
      },
    },
    MuiSwitch: {
      styleOverrides: {
        switchBase: { "&.Mui-checked": { color: "#c9a96e" } },
        track: {
          "&.Mui-checked + &": { backgroundColor: "#c9a96e" },
        },
      },
    },
  },
})

interface Props {
  children: ReactNode
}

export const ThemeProvider = ({ children }: Props) => (
  <MuiThemeProvider theme={luxuryTheme}>
    <CssBaseline />
    {children}
  </MuiThemeProvider>
)
