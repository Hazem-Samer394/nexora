import React from "react";
import { Link } from "react-router-dom";
import Header from "../components/Header";
import Footer from "../components/Footer";
import { Minus, Plus, Trash2, ArrowRight, ShieldCheck } from "lucide-react";
import { useCart } from "../context/CartContext"; // استدعاء السلة العالمية

export default function Cart() {
  // بنجيب الداتا والدوال من الـ Context
  const { cartItems, updateQuantity, removeFromCart } = useCart();

  // الحسابات
  const subtotal = cartItems.reduce(
    (acc, item) => acc + item.price * item.quantity,
    0,
  );

  return (
    <div className="min-h-screen bg-[#050505] flex flex-col font-sans text-white">
      <Header />

      <main className="flex-grow max-w-[1200px] mx-auto w-full px-6 py-16">
        {/* العنوان */}
        <div className="mb-12">
          <span className="text-[10px] text-purple-500 tracking-[0.2em] uppercase font-semibold block mb-2">
            Your Selection
          </span>
          <h1 className="text-4xl sm:text-5xl font-medium">
            Shopping bag{" "}
            <em className="text-gray-500 text-3xl not-italic">
              ({cartItems.length})
            </em>
          </h1>
        </div>

        <div className="flex flex-col lg:flex-row gap-12">
          {/* قائمة المنتجات */}
          <section className="flex-1 flex flex-col gap-8">
            {cartItems.length === 0 ? (
              <div className="flex flex-col items-center justify-center py-20 border-t border-white/10">
                <p className="text-gray-500 text-lg mb-4">
                  Your shopping bag is empty.
                </p>
                <Link
                  to="/shop"
                  className="bg-purple-600 px-6 py-3 rounded-sm text-sm font-semibold hover:bg-purple-500 transition-colors"
                >
                  Start Shopping
                </Link>
              </div>
            ) : (
              cartItems.map((item) => (
                <article
                  key={item.id}
                  className="flex flex-col sm:flex-row gap-6 border-b border-white/10 pb-8"
                >
                  {/* الصورة */}
                  <div
                    className={`w-full sm:w-32 h-40 sm:h-32 ${item.bg_color || "bg-[#111]"} rounded-lg p-2 flex items-center justify-center shrink-0`}
                  >
                    <img
                      src={
                        item.images?.[0] || "https://via.placeholder.com/300"
                      }
                      alt={item.name}
                      className="w-full h-full object-cover rounded-md"
                    />
                  </div>

                  {/* التفاصيل */}
                  <div className="flex-1 flex flex-col justify-between">
                    <div className="flex justify-between items-start">
                      <div>
                        <p className="text-[10px] text-purple-500 uppercase tracking-wider mb-1">
                          {item.categories?.name || "Collection"}
                        </p>
                        <h3 className="text-lg font-medium">{item.name}</h3>
                        <p className="text-xs text-gray-500 mt-1">
                          Finish: Onyx
                        </p>
                      </div>
                      <strong className="text-lg sm:hidden">
                        ${item.price * item.quantity}
                      </strong>
                    </div>

                    <div className="flex items-end justify-between mt-4">
                      {/* التحكم في الكمية */}
                      <div className="flex items-center border border-white/20 rounded-sm">
                        <button
                          onClick={() => updateQuantity(item.id, -1)}
                          className="w-10 h-10 flex items-center justify-center hover:text-purple-400 transition-colors"
                        >
                          <Minus size={14} />
                        </button>
                        <span className="w-8 text-center text-sm font-medium">
                          {item.quantity}
                        </span>
                        <button
                          onClick={() => updateQuantity(item.id, 1)}
                          className="w-10 h-10 flex items-center justify-center hover:text-purple-400 transition-colors"
                        >
                          <Plus size={14} />
                        </button>
                      </div>

                      {/* زر الحذف */}
                      <button
                        onClick={() => removeFromCart(item.id)}
                        className="text-xs text-gray-500 hover:text-red-400 flex items-center gap-1 transition-colors"
                      >
                        <Trash2 size={14} /> Remove
                      </button>
                    </div>
                  </div>

                  {/* السعر (شاشات كبيرة) */}
                  <div className="hidden sm:block text-right">
                    <strong className="text-lg">
                      ${item.price * item.quantity}
                    </strong>
                  </div>
                </article>
              ))
            )}

            <Link
              to="/shop"
              className="text-sm text-gray-400 hover:text-white flex items-center gap-2 w-fit transition-colors"
            >
              ← Continue shopping
            </Link>
          </section>

          {/* ملخص الطلب (Order Summary) */}
          <aside className="w-full lg:w-[400px] shrink-0">
            <div className="bg-[#111] border border-white/5 rounded-xl p-6 sm:p-8 sticky top-24">
              <h2 className="text-xl font-medium mb-6">Order summary</h2>

              <div className="flex flex-col gap-4 text-sm border-b border-white/10 pb-6 mb-6">
                <div className="flex justify-between text-gray-400">
                  <span>Subtotal</span>
                  <span className="text-white">${subtotal}</span>
                </div>
                <div className="flex justify-between text-gray-400">
                  <span>Delivery</span>
                  <span className="text-green-400">Complimentary</span>
                </div>
              </div>

              {/* كود الخصم */}
              <div className="flex gap-2 mb-6">
                <input
                  type="text"
                  placeholder="Promo code"
                  className="flex-1 bg-transparent border border-white/10 rounded-sm px-4 py-3 text-sm text-white placeholder-gray-600 focus:outline-none focus:border-purple-500/50"
                />
                <button className="bg-white/5 border border-white/10 hover:bg-white/10 px-4 text-sm font-medium rounded-sm transition-colors">
                  Apply
                </button>
              </div>

              {/* الإجمالي */}
              <div className="flex justify-between items-end mb-8">
                <div className="flex flex-col">
                  <span className="text-base font-medium">Total</span>
                  <span className="text-[10px] text-gray-500">
                    VAT included
                  </span>
                </div>
                <strong className="text-3xl font-light">${subtotal}</strong>
              </div>

              {/* زر إتمام الطلب */}
              <Link
                to="/checkout"
                className={`w-full py-4 rounded-sm text-sm font-semibold flex items-center justify-center gap-2 transition-all duration-300 ${
                  cartItems.length > 0
                    ? "bg-purple-600 hover:bg-purple-500 text-white shadow-[0_0_30px_-5px_rgba(147,51,234,0.6)]"
                    : "bg-gray-800 text-gray-500 cursor-not-allowed pointer-events-none"
                }`}
              >
                Continue to checkout <ArrowRight size={18} />
              </Link>

              <p className="text-[10px] text-gray-500 flex items-center justify-center gap-1 mt-4">
                <ShieldCheck size={14} className="text-purple-500" /> Secure,
                encrypted checkout
              </p>
            </div>
          </aside>
        </div>
      </main>

      <Footer />
    </div>
  );
}
