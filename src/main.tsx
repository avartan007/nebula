import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import "./index.css";
import App from "./App";
import ErrorBoundary from './components/ErrorBoundary';
import { setFontMode } from './fontSwitch';

// Set the default font preset on startup. Change this one word to switch presets:
setFontMode('default');

createRoot(document.getElementById("root")!).render(
  <StrictMode>
    <ErrorBoundary>
      <App />
    </ErrorBoundary>
  </StrictMode>
);
