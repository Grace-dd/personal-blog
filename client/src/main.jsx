import React from "react";
import ReactDOM from "react-dom/client";
import { BrowserRouter } from "react-router-dom";
import App from "./App";
import "./i18n";
import { FeedProvider } from "./state/FeedContext";
import { NotificationsProvider } from "./state/NotificationsContext";
import { ThemeProvider } from "./state/ThemeContext";
import { UserProvider } from "./state/UserContext";
import "./styles/index.css";

ReactDOM.createRoot(document.getElementById("root")).render(
  <React.StrictMode>
    <BrowserRouter>
      <UserProvider>
        <ThemeProvider>
          <NotificationsProvider>
            <FeedProvider>
              <App />
            </FeedProvider>
          </NotificationsProvider>
        </ThemeProvider>
      </UserProvider>
    </BrowserRouter>
  </React.StrictMode>
);
