import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import App from "./App.jsx";

// ? Memiliih tempat untuk menapilkan UI
// ? render = mulai menampilkan UI
createRoot(document.getElementById("root")).render(
  <StrictMode>
    <App />
  </StrictMode>
);
