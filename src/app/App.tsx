import { BrowserRouter } from "react-router-dom"
import { Provider } from "react-redux"
import { PersistGate } from "redux-persist/integration/react"
import { HelmetProvider } from "react-helmet-async"
import { ThemeProvider } from "@app/providers/ThemeProvider"
import { store, persistor } from "@app/store"
import { AppRouter } from "@app/router/AppRouter"
import { Loader } from "@shared/ui"
import "@app/styles/index.scss"

export const App = () => {
  return (
    <Provider store={store}>
      <PersistGate
        loading={<Loader fullscreen label="Загрузка..." />}
        persistor={persistor}
      >
        <HelmetProvider>
          <ThemeProvider>
            <BrowserRouter>
              <AppRouter />
            </BrowserRouter>
          </ThemeProvider>
        </HelmetProvider>
      </PersistGate>
    </Provider>
  )
}
