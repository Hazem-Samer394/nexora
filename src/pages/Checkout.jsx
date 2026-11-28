import React from "react";
import { Link } from "react-router-dom";
import Header from "../components/Header";
import Footer from "../components/Footer";
import { ChevronLeft, ArrowRight, Truck } from "lucide-react";
export default function Checkout() {
  return (
    <div className="min-h-screen bg-[#050505] flex flex-col font-sans text-white">
      <Header />

      <main className="flex-grow max-w-[1200px] mx-auto w-full px-6 py-12">
        {/* الرجوع للسلة */}
        <Link
          to="/cart"
          className="text-sm text-gray-400 hover:text-white flex items-center gap-1 w-fit mb-8 transition-colors"
        >
          <ChevronLeft size={16} /> Return to bag
        </Link>

        <div className="flex flex-col lg:flex-row gap-12">
          {/* نموذج الطلب (Form) */}
          <section className="flex-1">
            {/* شريط الخطوات */}
            <div className="flex items-center gap-4 mb-10 text-xs sm:text-sm tracking-wide">
              <span className="text-purple-500 font-medium">1 Information</span>
              <div className="h-[1px] bg-white/10 flex-1"></div>
              <span className="text-gray-600">2 Delivery</span>
              <div className="h-[1px] bg-white/10 flex-1"></div>
              <span className="text-gray-600">3 Review</span>
            </div>

            <form className="flex flex-col gap-10">
              {/* معلومات الاتصال */}
              <div>
                <h2 className="text-xl font-medium mb-6">
                  Contact information
                </h2>
                <div className="flex flex-col gap-4">
                  <label className="flex flex-col gap-2 text-xs text-gray-400">
                    Email address
                    <input
                      type="email"
                      placeholder="alex@example.com"
                      className="w-full bg-[#111] border border-white/10 rounded-sm px-4 py-3 text-sm text-white focus:outline-none focus:border-purple-500/50"
                    />
                  </label>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <label className="flex flex-col gap-2 text-xs text-gray-400">
                      First name
                      <input
                        type="text"
                        placeholder="Alex"
                        className="w-full bg-[#111] border border-white/10 rounded-sm px-4 py-3 text-sm text-white focus:outline-none focus:border-purple-500/50"
                      />
                    </label>
                    <label className="flex flex-col gap-2 text-xs text-gray-400">
                      Last name
                      <input
                        type="text"
                        placeholder="Morgan"
                        className="w-full bg-[#111] border border-white/10 rounded-sm px-4 py-3 text-sm text-white focus:outline-none focus:border-purple-500/50"
                      />
                    </label>
                  </div>
                  <label className="flex flex-col gap-2 text-xs text-gray-400">
                    Phone number
                    <input
                      type="tel"
                      placeholder="+1 555 000 0000"
                      className="w-full bg-[#111] border border-white/10 rounded-sm px-4 py-3 text-sm text-white focus:outline-none focus:border-purple-500/50"
                    />
                  </label>
                </div>
              </div>

              {/* عنوان التوصيل */}
              <div>
                <h2 className="text-xl font-medium mb-6">Delivery address</h2>
                <div className="flex flex-col gap-4">
                  <label className="flex flex-col gap-2 text-xs text-gray-400">
                    Street address
                    <input
                      type="text"
                      placeholder="Apartment, street, building"
                      className="w-full bg-[#111] border border-white/10 rounded-sm px-4 py-3 text-sm text-white focus:outline-none focus:border-purple-500/50"
                    />
                  </label>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <label className="flex flex-col gap-2 text-xs text-gray-400">
                      Governorate
                      <select className="w-full bg-[#111] border border-white/10 rounded-sm px-4 py-3 text-sm text-white focus:outline-none focus:border-purple-500/50 appearance-none">
                        <option>Select governorate</option>
                        <option>Capital</option>
                        <option>North</option>
                      </select>
                    </label>
                    <label className="flex flex-col gap-2 text-xs text-gray-400">
                      City / District
                      <input
                        type="text"
                        placeholder="Your city"
                        className="w-full bg-[#111] border border-white/10 rounded-sm px-4 py-3 text-sm text-white focus:outline-none focus:border-purple-500/50"
                      />
                    </label>
                  </div>
                  <label className="flex flex-col gap-2 text-xs text-gray-400">
                    Delivery instructions{" "}
                    <em className="not-italic text-gray-600">(Optional)</em>
                    <textarea
                      rows="3"
                      placeholder="Gate code, landmark, preferred time…"
                      className="w-full bg-[#111] border border-white/10 rounded-sm px-4 py-3 text-sm text-white focus:outline-none focus:border-purple-500/50"
                    ></textarea>
                  </label>
                </div>
              </div>

              {/* طريقة الشحن */}
              <div>
                <h2 className="text-xl font-medium mb-6">Shipping method</h2>
                <label className="flex items-center justify-between p-4 border border-purple-500/50 bg-purple-600/5 rounded-sm cursor-pointer">
                  <div className="flex items-center gap-4">
                    <input
                      type="radio"
                      checked
                      readOnly
                      className="accent-purple-500 w-4 h-4"
                    />
                    <div className="flex flex-col">
                      <span className="text-sm font-medium text-white">
                        Express delivery
                      </span>
                      <span className="text-xs text-gray-400">
                        2–4 business days
                      </span>
                    </div>
                  </div>
                  <strong className="text-sm text-purple-400">Free</strong>
                </label>
              </div>

              {/* طريقة الدفع */}
              <div>
                <h2 className="text-xl font-medium mb-6">Payment method</h2>
                <label className="flex items-center justify-between p-4 border border-purple-500/50 bg-purple-600/5 rounded-sm cursor-pointer">
                  <div className="flex items-center gap-4">
                    <input
                      type="radio"
                      checked
                      readOnly
                      className="accent-purple-500 w-4 h-4"
                    />
                    <div className="flex flex-col">
                      <span className="text-sm font-medium text-white">
                        Cash on delivery
                      </span>
                      <span className="text-xs text-gray-400">
                        Pay when your order arrives
                      </span>
                    </div>
                  </div>
                  <Truck size={20} className="text-gray-500" />
                </label>
              </div>

              <Link
                to="/order-confirmed"
                className="bg-purple-600 hover:bg-purple-500 text-white w-full py-4 rounded-sm text-sm font-semibold tracking-wide flex items-center justify-center gap-3 transition-all duration-300 shadow-[0_0_30px_-5px_rgba(147,51,234,0.6)] mt-4"
              >
                Place prototype order <ArrowRight size={18} />
              </Link>
            </form>
          </section>

          {/* ملخص الطلب (Checkout Summary) */}
          <aside className="w-full lg:w-[400px] shrink-0">
            <div className="bg-[#111] border border-white/5 rounded-xl p-6 sm:p-8 sticky top-24">
              <h2 className="text-xl font-medium mb-6">Your order</h2>

              <div className="flex flex-col gap-4 mb-8">
                {/* منتج 1 */}
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-3">
                    <div className="relative w-14 h-14 bg-black rounded-lg p-1 flex items-center justify-center border border-white/10 shrink-0">
                      <img
                        src="https://pngimg.com/uploads/headphones/headphones_PNG7645.png"
                        alt="NOVA X1"
                        className="w-full h-full object-contain"
                      />
                      <span className="absolute -top-2 -right-2 bg-gray-700 text-white text-[9px] w-4 h-4 flex items-center justify-center rounded-full">
                        1
                      </span>
                    </div>
                    <div className="flex flex-col">
                      <span className="text-sm font-medium line-clamp-1">
                        NOVA X1 Headphones
                      </span>
                      <span className="text-[10px] text-gray-500">Onyx</span>
                    </div>
                  </div>
                  <strong className="text-sm">$289</strong>
                </div>

                {/* منتج 2 */}
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-3">
                    <div className="relative w-14 h-14 bg-[#1a1a1a] rounded-lg p-1 flex items-center justify-center border border-white/10 shrink-0">
                      <img
                        src="https://images.unsplash.com/photo-1553062407-98eeb64c6a62?auto=format&fit=crop&w=100&q=80"
                        alt="Noir Weekender"
                        className="w-full h-full object-cover rounded-sm"
                      />
                      <span className="absolute -top-2 -right-2 bg-gray-700 text-white text-[9px] w-4 h-4 flex items-center justify-center rounded-full">
                        1
                      </span>
                    </div>
                    <div className="flex flex-col">
                      <span className="text-sm font-medium line-clamp-1">
                        Noir Weekender
                      </span>
                      <span className="text-[10px] text-gray-500">Onyx</span>
                    </div>
                  </div>
                  <strong className="text-sm">$179</strong>
                </div>
              </div>

              <div className="flex flex-col gap-3 text-sm border-t border-white/10 pt-6">
                <div className="flex justify-between text-gray-400">
                  <span>Subtotal</span>
                  <span className="text-white">$468</span>
                </div>
                <div className="flex justify-between text-gray-400">
                  <span>Delivery</span>
                  <span className="text-green-400">Free</span>
                </div>
                <div className="flex justify-between items-end mt-2">
                  <span className="text-base font-medium">Total</span>
                  <strong className="text-2xl font-light">$468</strong>
                </div>
              </div>
            </div>
          </aside>
        </div>
      </main>

      <Footer />
    </div>
  );
}
