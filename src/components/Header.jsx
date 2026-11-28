import React, { useState, useEffect } from "react";
import { Link, useLocation } from "react-router-dom";
import {
  Search,
  Heart,
  ShoppingBag,
  User,
  Menu,
  X,
  ArrowRight,
} from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import { useCart } from "../context/CartContext"; // 1. استدعاء السلة

export default function Header() {
  const location = useLocation();
  const currentPath = location.pathname;

  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [isSearchOpen, setIsSearchOpen] = useState(false);

  // 2. بنجيب المنتجات اللي في السلة من الـ Context
  const { cartItems } = useCart();

  // 3. بنحسب إجمالي عدد المنتجات (بنجمع الكميات)
  const totalCartItems = cartItems.reduce(
    (total, item) => total + item.quantity,
    0,
  );

  // رقم المفضلة (ممكن نربطه بـ Context تاني بعدين)
  const wishlistCount = 0;

  // بيانات وهمية للبحث
  const mockSearchResults = [
    {
      id: 1,
      name: "NOVA X1 Headphones",
      price: "$289",
      img: "https://pngimg.com/uploads/headphones/headphones_PNG7645.png",
    },
    {
      id: 2,
      name: "Aether Smart Watch",
      price: "$219",
      img: "https://images.unsplash.com/photo-1523275335684-37898b6baf30?auto=format&fit=crop&w=100&q=80",
    },
    {
      id: 3,
      name: "Form Arc Chair",
      price: "$429",
      img: "https://images.unsplash.com/photo-1592078615290-033ee584e267?auto=format&fit=crop&w=100&q=80",
    },
  ];

  // تحديد الحالة الافتراضية للينكات بناءً على المسار الحالي
  const [activeLink, setActiveLink] = useState(() => {
    if (currentPath === "/") return "Home";
    if (currentPath === "/about") return "About";
    if (currentPath === "/cart" || currentPath === "/account") return "";
    return "Shop";
  });

  // مزامنة الحالة لو المسار اتغير
  useEffect(() => {
    if (currentPath === "/") setActiveLink("Home");
    else if (currentPath === "/about") setActiveLink("About");
    else if (
      currentPath === "/shop" &&
      !["Shop", "Categories", "New Arrivals", "Offers"].includes(activeLink)
    ) {
      setActiveLink("Shop");
    }
  }, [currentPath, activeLink]);

  const navItems = [
    { name: "Home", path: "/", hasLine: false },
    { name: "Shop", path: "/shop", hasLine: true },
    { name: "Categories", path: "/shop", hasLine: true },
    { name: "New Arrivals", path: "/shop", hasLine: true },
    { name: "Offers", path: "/shop", hasLine: true },
    { name: "About", path: "/", hasLine: false },
  ];

  const shopGroup = ["Shop", "Categories", "New Arrivals", "Offers"];
  const homeGroup = ["Home", "About"];

  const isShopGroupActive = shopGroup.includes(activeLink);
  const isHomeGroupActive = homeGroup.includes(activeLink);

  return (
    <div className="w-full relative z-50">
      {/* 🔝 الشريط العلوي البنفسجي */}
      <div className="bg-purple-600 text-white text-[10px] sm:text-xs font-medium text-center py-2 tracking-widest uppercase flex justify-center items-center gap-2">
        <span>Complimentary delivery on orders over $150</span>
        <a
          href="#"
          className="underline hover:text-purple-200 transition-colors"
        >
          Explore Now →
        </a>
      </div>

      {/* 🧭 الهيدر الرئيسي */}
      <header className="sticky top-0 w-full bg-[#0a0a0a]/80 backdrop-blur-xl border-b border-white/5">
        <div className="max-w-[1440px] mx-auto px-4 sm:px-8 h-20 flex items-center justify-between">
          {/* اللوجو */}
          <Link
            to="/"
            onClick={() => setActiveLink("Home")}
            className="flex items-center gap-3 cursor-pointer group"
          >
            <div className="w-9 h-9 flex items-center justify-center border border-white/20 text-white font-serif text-lg rounded-sm group-hover:border-purple-500 transition-colors">
              N
            </div>
            <div className="flex flex-col leading-none">
              <span className="text-white font-semibold tracking-[0.2em] text-sm">
                NEXORA
              </span>
              <span className="text-[8px] text-gray-500 tracking-[0.2em] mt-1">
                BY HZFORGE
              </span>
            </div>
          </Link>

          {/* اللينكات (ديسكتوب) */}
          <nav className="hidden lg:flex items-center gap-8">
            {navItems.map((item) => {
              const isActive =
                (shopGroup.includes(item.name) && isShopGroupActive) ||
                (homeGroup.includes(item.name) && isHomeGroupActive);

              return (
                <Link
                  key={item.name}
                  to={item.path}
                  onClick={() => setActiveLink(item.name)}
                  className={`relative text-sm tracking-wide transition-colors duration-300 pb-1 group ${isActive ? "text-white" : "text-gray-400 hover:text-gray-200"}`}
                >
                  {item.name}
                  {item.hasLine && (
                    <span className="absolute bottom-0 left-0 w-full h-[1px] bg-gray-600/60"></span>
                  )}
                  <span
                    className={`absolute bottom-0 left-0 w-full h-[2px] bg-purple-500 transition-transform duration-300 origin-left z-10 ${isActive ? "scale-x-100" : "scale-x-0 group-hover:scale-x-50"}`}
                  ></span>
                </Link>
              );
            })}
          </nav>

          {/* الأيقونات */}
          <div className="flex items-center gap-5 sm:gap-6 text-gray-300">
            {/* زرار البحث */}
            <button
              onClick={() => setIsSearchOpen(true)}
              className="hover:text-white transition-transform hover:scale-110"
            >
              <Search size={20} strokeWidth={1.5} />
            </button>

            {/* المفضلة */}
            <Link
              to="/account"
              className="relative hover:text-white transition-transform hover:scale-110"
            >
              <Heart size={20} strokeWidth={1.5} />
              {/* الرقم بيظهر بس لو أكبر من صفر */}
              {wishlistCount > 0 && (
                <span className="absolute -top-1.5 -right-1.5 bg-purple-600 text-white text-[9px] font-bold w-4 h-4 flex items-center justify-center rounded-full">
                  {wishlistCount}
                </span>
              )}
            </Link>

            {/* 🛒 السلة (بقى الرقم بتاعها ديناميكي) */}
            <Link
              to="/cart"
              className="relative hover:text-white transition-transform hover:scale-110"
            >
              <ShoppingBag size={20} strokeWidth={1.5} />
              {/* الرقم بيظهر بس لو أكبر من صفر */}
              {totalCartItems > 0 && (
                <span className="absolute -top-1.5 -right-1.5 bg-purple-600 text-white text-[9px] font-bold w-4 h-4 flex items-center justify-center rounded-full animate-in zoom-in">
                  {totalCartItems}
                </span>
              )}
            </Link>

            {/* الحساب */}
            <Link
              to="/account"
              className="hidden sm:block hover:text-white transition-transform hover:scale-110"
            >
              <User size={20} strokeWidth={1.5} />
            </Link>

            {/* زرار منيو الموبايل */}
            <button
              className="lg:hidden hover:text-white transition-colors"
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            >
              {isMobileMenuOpen ? (
                <X size={24} strokeWidth={1.5} />
              ) : (
                <Menu size={24} strokeWidth={1.5} />
              )}
            </button>
          </div>
        </div>

        {/* 📱 منيو الموبايل */}
        <div
          className={`lg:hidden absolute top-full left-0 w-full bg-[#0a0a0a] border-b border-white/10 overflow-hidden transition-all duration-300 ease-in-out ${isMobileMenuOpen ? "max-h-[400px] opacity-100" : "max-h-0 opacity-0"}`}
        >
          <nav className="flex flex-col px-6 py-4 gap-4">
            {navItems.map((item) => {
              const isActive =
                (shopGroup.includes(item.name) && isShopGroupActive) ||
                (homeGroup.includes(item.name) && isHomeGroupActive);
              return (
                <Link
                  key={item.name}
                  to={item.path}
                  onClick={() => {
                    setActiveLink(item.name);
                    setIsMobileMenuOpen(false);
                  }}
                  className={`text-left text-base py-2 border-b border-white/5 transition-colors ${isActive ? "text-purple-400 font-medium" : "text-gray-400"}`}
                >
                  {item.name}
                </Link>
              );
            })}
          </nav>
        </div>
      </header>

      {/* 🔍 نافذة البحث (Search Overlay) */}
      <AnimatePresence>
        {isSearchOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[100] flex items-start justify-center pt-24 px-4 sm:px-6"
          >
            <div
              className="absolute inset-0 bg-black/60 backdrop-blur-md"
              onClick={() => setIsSearchOpen(false)}
            ></div>
            <motion.div
              initial={{ opacity: 0, y: -20, scale: 0.98 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: -20, scale: 0.98 }}
              transition={{ duration: 0.3, ease: "easeOut" }}
              className="relative w-full max-w-3xl bg-[#111] border border-white/10 rounded-2xl shadow-2xl overflow-hidden"
            >
              <div className="flex items-center px-6 py-5 border-b border-white/10">
                <Search size={24} className="text-gray-400 mr-4" />
                <input
                  type="text"
                  placeholder="Search NEXORA"
                  className="flex-1 bg-transparent text-2xl text-white placeholder-gray-600 outline-none"
                  autoFocus
                />
                <button
                  onClick={() => setIsSearchOpen(false)}
                  className="text-gray-400 hover:text-white transition-colors p-2"
                >
                  <X size={24} />
                </button>
              </div>
              <div className="p-6">
                <p className="text-xs text-gray-500 mb-6">
                  Popular:{" "}
                  <span className="text-gray-400">
                    headphones, smart watch, home, running
                  </span>
                </p>
                <div className="flex flex-col gap-2">
                  {mockSearchResults.map((product) => (
                    <Link
                      to="/shop"
                      key={product.id}
                      onClick={() => setIsSearchOpen(false)}
                      className="flex items-center justify-between p-3 rounded-xl hover:bg-white/5 transition-colors group cursor-pointer"
                    >
                      <div className="flex items-center gap-4">
                        <div className="w-14 h-14 bg-white/5 rounded-lg p-2 flex items-center justify-center overflow-hidden">
                          <img
                            src={product.img}
                            alt={product.name}
                            className="w-full h-full object-contain"
                          />
                        </div>
                        <div>
                          <h4 className="text-white text-sm font-medium group-hover:text-purple-400 transition-colors">
                            {product.name}
                          </h4>
                          <p className="text-gray-500 text-xs mt-1">
                            {product.price}
                          </p>
                        </div>
                      </div>
                      <ArrowRight
                        size={18}
                        className="text-gray-600 group-hover:text-purple-400 group-hover:translate-x-1 transition-all"
                      />
                    </Link>
                  ))}
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
