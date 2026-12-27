import { StrictMode } from "react";
import { createRoot, hydrateRoot } from "react-dom/client";
import App from "./App.jsx";
import "./styles.css";

const root = document.getElementById("root");
const page = (
  <StrictMode>
    <App />
  </StrictMode>
);

// The built page already holds the finished HTML; the dev server starts empty.
if (root.hasChildNodes()) hydrateRoot(root, page);
else createRoot(root).render(page);
