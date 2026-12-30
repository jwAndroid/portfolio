import { HelmetProvider } from "react-helmet-async";
import { I18nextProvider } from "react-i18next";
import { Provider } from "react-redux";
import { PersistGate } from "redux-persist/integration/react";

import AppThemeProvider from "./AppThemeProvider";
import GlobalStyle from "./GlobalStyle";
import { I18n } from "./i18n";
import { persistor, store } from "./redux/store";
import AppRoutes from "./AppRoutes";

function App() {
  return (
    <Provider store={store}>
      <PersistGate persistor={persistor}>
        <HelmetProvider>
          <AppThemeProvider>
            <I18nextProvider i18n={I18n}>
              <GlobalStyle />

              <AppRoutes />
            </I18nextProvider>
          </AppThemeProvider>
        </HelmetProvider>
      </PersistGate>
    </Provider>
  );
}

export default App;
