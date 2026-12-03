import { StrictMode } from "react";
import { createRoot } from "react-dom/client";

import "bootstrap/dist/css/bootstrap.min.css";
import "./styles.css";
import App from "./App";

const elementoRaiz = document.getElementById("raiz");

if (elementoRaiz === null) {
  throw new Error("Elemento raiz não encontrado.");
}

createRoot(elementoRaiz).render(
  <StrictMode>
    <App />
  </StrictMode>,
);
