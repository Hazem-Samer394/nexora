import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import { BrowserRouter } from "react-router-dom"; // 1. استوردنا الراوتر
import { CartProvider } from "./context/CartContext"; // 2. استوردنا السلة (تأكد من المسار)
import "./index.css";
import App from "./App.jsx";

createRoot(document.getElementById("root")).render(
  <StrictMode>
    <BrowserRouter>
      <CartProvider>
        <App /> {/* 3. الـ App هو اللي جواه الـ Routes */}
      </CartProvider>
    </BrowserRouter>
  </StrictMode>,
);
