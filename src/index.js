import React from "react";
import ReactDOM from "react-dom/client";
import App from "./App";
import reportWebVitals from "./reportWebVitals";

import { BrowserRouter } from "react-router-dom";
import { Provider } from "react-redux";
import "./i18n";

import { configureStore } from "./store/store";
import { AuthProvider } from "./store/auth";

const root = ReactDOM.createRoot(document.getElementById("root"));
root.render(
  <AuthProvider >
    <Provider store={configureStore({})}>
      <React.Fragment>
        <BrowserRouter>
          <App />
        </BrowserRouter>
      </React.Fragment>
    </Provider>
  </AuthProvider>
);
reportWebVitals();
// serviceWorker.unregister();
