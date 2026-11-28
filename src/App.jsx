import { Routes, Route } from "react-router-dom";
import Home from "./pages/Home";
import Shop from "./pages/Shop";
import Cart from "./pages/Cart";
import Checkout from "./pages/Checkout";
import Account from "./pages/Account";
import OrderConfirmed from "./pages/OrderConfirmed";
import OrderTracking from "./pages/OrderTracking";

function App() {
  return (
    <Routes>
      <Route path="/" element={<Home />} />
      <Route path="/shop" element={<Shop />} />
      <Route path="/cart" element={<Cart />} />
      <Route path="/checkout" element={<Checkout />} />
      <Route path="/account" element={<Account />} />
      <Route path="/order-confirmed" element={<OrderConfirmed />} />
      <Route path="/track-order" element={<OrderTracking />} />
    </Routes>
  );
}

export default App;
