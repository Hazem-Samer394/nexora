import React, { useState, useEffect } from "react";
import Header from "../components/Header";
import Footer from "../components/Footer";
import { supabase } from "../lib/supabase"; // تأكد إن المسار صح
import {
  LogOut,
  ChevronRight,
  Pencil,
  Check,
  ArrowRight,
  Truck,
  Star,
  Tag,
  Send,
  Plus,
  Heart,
} from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";

export default function Account() {
  // حالة التاب النشط
  const [activeTab, setActiveTab] = useState("Overview");

  // حالات الساب بيز
  const [orders, setOrders] = useState([]);
  const [isLoadingOrders, setIsLoadingOrders] = useState(true);

  const tabs = [
    { name: "Overview" },
    { name: "My orders" },
    { name: "Saved addresses" },
    { name: "Wishlist" },
    { name: "Notifications", badge: "3" },
    { name: "Support" },
  ];

  // جلب الطلبات من الساب بيز
  useEffect(() => {
    const fetchOrders = async () => {
      try {
        setIsLoadingOrders(true);
        // بنجيب الطلبات من جدول orders
        const { data, error } = await supabase
          .from("orders")
          .select("*")
          .order("created_at", { ascending: false }); // الأحدث الأول

        if (error) throw error;
        setOrders(data || []);
      } catch (err) {
        console.error("Error fetching orders:", err);
      } finally {
        setIsLoadingOrders(false);
      }
    };
    fetchOrders();
  }, []);

  // أنيميشن التنقل بين التابات
  const containerVariants = {
    hidden: { opacity: 0, y: 15 },
    show: { opacity: 1, y: 0, transition: { duration: 0.4, ease: "easeOut" } },
    exit: { opacity: 0, y: -15, transition: { duration: 0.2 } },
  };

  return (
    <div className="min-h-screen bg-[#050505] flex flex-col font-sans text-white">
      <Header />

      <main className="flex-grow max-w-[1200px] mx-auto w-full px-6 py-12 lg:py-20">
        {/* 1. Header Section (الترحيب) */}
        <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-6 mb-12 border-b border-white/10 pb-8">
          <div className="flex items-center gap-6">
            <div className="w-20 h-20 rounded-full bg-purple-600/20 text-purple-400 border border-purple-500/30 flex items-center justify-center text-2xl font-bold tracking-wider">
              AM
            </div>
            <div className="flex flex-col gap-1">
              <span className="text-[10px] text-purple-500 tracking-[0.2em] font-semibold uppercase">
                Welcome Back
              </span>
              <h1 className="text-3xl font-medium">Alex Morgan</h1>
              <p className="text-sm text-gray-500">
                Member since May 2023 · NEXORA Privé
              </p>
            </div>
          </div>
          <button className="flex items-center gap-2 px-6 py-3 border border-white/10 rounded-sm text-sm hover:bg-white/5 hover:border-white/30 transition-all">
            <LogOut size={18} /> Sign out
          </button>
        </div>

        <div className="flex flex-col lg:flex-row gap-12">
          {/* 2. Sidebar (القائمة الجانبية) */}
          <aside className="w-full lg:w-64 flex-shrink-0">
            <nav className="flex flex-row lg:flex-col overflow-x-auto lg:overflow-visible gap-2 pb-4 lg:pb-0 scrollbar-hide">
              {tabs.map((tab) => (
                <button
                  key={tab.name}
                  onClick={() => setActiveTab(tab.name)}
                  className={`flex items-center justify-between min-w-[150px] lg:min-w-0 px-4 py-3 rounded-sm text-sm transition-all duration-300 ${
                    activeTab === tab.name
                      ? "bg-purple-600/10 text-purple-400 border-l-2 border-purple-500"
                      : "text-gray-400 hover:text-white hover:bg-white/5 border-l-2 border-transparent"
                  }`}
                >
                  <div className="flex items-center gap-2">
                    {tab.name}
                    {tab.badge && (
                      <span className="bg-purple-600 text-white text-[10px] w-4 h-4 flex items-center justify-center rounded-full">
                        {tab.badge}
                      </span>
                    )}
                  </div>
                  <ChevronRight
                    size={16}
                    className={`hidden lg:block ${activeTab === tab.name ? "text-purple-400" : "text-gray-600"}`}
                  />
                </button>
              ))}
            </nav>
          </aside>

          {/* 3. Main Content (المحتوى المتغير) */}
          <section className="flex-1 min-h-[500px]">
            <AnimatePresence mode="wait">
              <motion.div
                key={activeTab}
                variants={containerVariants}
                initial="hidden"
                animate="show"
                exit="exit"
              >
                {/* ================= OVERVIEW TAB ================= */}
                {activeTab === "Overview" && (
                  <div>
                    <div className="flex justify-between items-end mb-8">
                      <div>
                        <span className="text-[10px] text-purple-500 tracking-widest uppercase mb-1 block">
                          Account Overview
                        </span>
                        <h2 className="text-2xl sm:text-3xl font-medium">
                          Good evening, Alex.
                        </h2>
                      </div>
                      <button className="text-sm text-gray-400 hover:text-white flex items-center gap-2 transition-colors">
                        <Pencil size={16} /> Edit profile
                      </button>
                    </div>

                    {/* Stats */}
                    <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mb-8">
                      {[
                        {
                          label: "Active orders",
                          value: "01",
                          sub: "Arriving Friday",
                        },
                        { label: "Wishlist", value: "02", sub: "Saved pieces" },
                        {
                          label: "Member points",
                          value: "840",
                          sub: "160 until next reward",
                        },
                      ].map((stat, idx) => (
                        <div
                          key={idx}
                          className="bg-[#111] border border-white/5 rounded-xl p-6 flex flex-col gap-2 relative overflow-hidden group"
                        >
                          <div className="absolute top-0 right-0 w-20 h-20 bg-purple-500/10 blur-[30px] rounded-full group-hover:bg-purple-500/20 transition-colors"></div>
                          <span className="text-xs text-gray-500">
                            {stat.label}
                          </span>
                          <strong className="text-4xl font-light">
                            {stat.value}
                          </strong>
                          <small className="text-[10px] text-gray-600">
                            {stat.sub}
                          </small>
                        </div>
                      ))}
                    </div>

                    {/* Active Order Tracking (Static Demo) */}
                    <div className="bg-[#111] border border-white/5 rounded-xl p-6 sm:p-8">
                      <div className="flex justify-between items-start mb-8 border-b border-white/5 pb-6">
                        <div>
                          <span className="text-[10px] text-purple-500 tracking-widest uppercase mb-1 block">
                            Active Order
                          </span>
                          <h3 className="text-lg font-medium">#NX-240184</h3>
                        </div>
                        <small className="text-xs text-gray-500">
                          Estimated Friday, 14 June
                        </small>
                      </div>

                      <div className="flex items-center justify-between mb-10">
                        <div className="flex items-center gap-4">
                          <div className="w-16 h-16 bg-black rounded-lg p-2 flex items-center justify-center border border-white/10">
                            <img
                              src="https://pngimg.com/uploads/headphones/headphones_PNG7645.png"
                              alt="NOVA X1"
                              className="w-full h-full object-contain"
                            />
                          </div>
                          <div>
                            <h4 className="font-medium text-sm">
                              NOVA X1 Headphones
                            </h4>
                            <p className="text-xs text-gray-500 mt-1">
                              Onyx · Qty 1
                            </p>
                          </div>
                        </div>
                        <strong className="text-lg">$289</strong>
                      </div>

                      {/* Tracker */}
                      <div className="relative mb-12 px-2">
                        <div className="absolute top-4 left-0 w-full h-[2px] bg-gray-800 -z-0"></div>
                        <div className="absolute top-4 left-0 w-1/2 h-[2px] bg-purple-500 -z-0"></div>
                        <div className="flex justify-between relative z-10">
                          <div className="flex flex-col items-center gap-3">
                            <div className="w-8 h-8 rounded-full bg-purple-500 flex items-center justify-center text-white ring-4 ring-[#111]">
                              <Check size={14} />
                            </div>
                            <div className="text-center">
                              <span className="text-xs font-medium text-white block">
                                Confirmed
                              </span>
                              <small className="text-[10px] text-gray-500">
                                Jun 10
                              </small>
                            </div>
                          </div>
                          <div className="flex flex-col items-center gap-3">
                            <div className="w-8 h-8 rounded-full bg-purple-500 flex items-center justify-center text-white ring-4 ring-[#111]">
                              <Check size={14} />
                            </div>
                            <div className="text-center">
                              <span className="text-xs font-medium text-white block">
                                Dispatched
                              </span>
                              <small className="text-[10px] text-gray-500">
                                Jun 11
                              </small>
                            </div>
                          </div>
                          <div className="flex flex-col items-center gap-3">
                            <div className="w-8 h-8 rounded-full bg-[#111] border-2 border-purple-500 flex items-center justify-center ring-4 ring-[#111] relative">
                              <div className="w-3 h-3 bg-purple-500 rounded-full animate-pulse"></div>
                            </div>
                            <div className="text-center">
                              <span className="text-xs font-medium text-purple-400 block">
                                In transit
                              </span>
                              <small className="text-[10px] text-gray-500">
                                Today
                              </small>
                            </div>
                          </div>
                          <div className="flex flex-col items-center gap-3">
                            <div className="w-8 h-8 rounded-full bg-[#111] border-2 border-gray-700 flex items-center justify-center ring-4 ring-[#111]"></div>
                            <div className="text-center">
                              <span className="text-xs font-medium text-gray-500 block">
                                Delivered
                              </span>
                              <small className="text-[10px] text-gray-600">
                                Jun 14
                              </small>
                            </div>
                          </div>
                        </div>
                      </div>
                      <button className="px-6 py-3 border border-white/10 rounded-sm text-sm hover:bg-white/5 flex items-center gap-2 group">
                        View tracking{" "}
                        <ArrowRight
                          size={16}
                          className="group-hover:translate-x-1 transition-transform"
                        />
                      </button>
                    </div>
                  </div>
                )}

                {/* ================= MY ORDERS TAB (Supabase) ================= */}
                {activeTab === "My orders" && (
                  <div>
                    <span className="text-[10px] text-purple-500 tracking-widest uppercase mb-2 block">
                      Order History
                    </span>
                    <h2 className="text-3xl font-medium mb-8">Your orders</h2>

                    {isLoadingOrders ? (
                      <div className="flex items-center gap-3 text-gray-500">
                        <div className="w-5 h-5 border-2 border-purple-500/30 border-t-purple-500 rounded-full animate-spin"></div>
                        Loading your orders...
                      </div>
                    ) : orders.length === 0 ? (
                      <div className="text-gray-500 p-8 border border-white/5 rounded-xl bg-[#111] text-center">
                        You haven't placed any orders yet.
                      </div>
                    ) : (
                      <div className="flex flex-col gap-2">
                        {orders.map((order, idx) => (
                          <div
                            key={idx}
                            className="flex flex-col sm:flex-row justify-between items-start sm:items-center p-4 border-b border-white/5 hover:bg-white/5 transition-colors group rounded-lg"
                          >
                            <div className="flex flex-col gap-1 mb-4 sm:mb-0">
                              <span className="text-sm text-purple-400 font-mono">
                                #{order.id ? order.id.slice(0, 8) : "UNKNOWN"}
                              </span>
                              <span className="text-base font-medium">
                                Total: ${order.total || "0.00"}
                              </span>
                              <span className="text-xs text-gray-500">
                                {order.created_at
                                  ? new Date(
                                      order.created_at,
                                    ).toLocaleDateString()
                                  : "Recently"}
                              </span>
                            </div>
                            <div className="flex items-center gap-6 w-full sm:w-auto justify-between sm:justify-end">
                              <span
                                className={`text-[10px] px-3 py-1 rounded-full uppercase tracking-wider font-semibold ${
                                  order.status === "delivered"
                                    ? "bg-green-500/10 text-green-400"
                                    : "bg-purple-600/20 text-purple-400"
                                }`}
                              >
                                {order.status
                                  ? order.status.replace("_", " ")
                                  : "Processing"}
                              </span>
                              <button className="text-sm text-gray-400 hover:text-white flex items-center gap-1 group-hover:text-purple-400 transition-colors">
                                View order <ChevronRight size={14} />
                              </button>
                            </div>
                          </div>
                        ))}
                      </div>
                    )}
                  </div>
                )}

                {/* ================= SAVED ADDRESSES TAB ================= */}
                {activeTab === "Saved addresses" && (
                  <div>
                    <div className="flex justify-between items-end mb-8">
                      <div>
                        <span className="text-[10px] text-purple-500 tracking-widest uppercase mb-2 block">
                          Delivery
                        </span>
                        <h2 className="text-3xl font-medium">
                          Saved addresses
                        </h2>
                      </div>
                      <button className="text-sm text-gray-400 hover:text-white flex items-center gap-2 transition-colors">
                        <Plus size={16} /> Add address
                      </button>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      <div className="border border-white/10 rounded-xl p-6 flex flex-col gap-4 bg-[#111] hover:border-purple-500/30 transition-colors group">
                        <span className="text-[9px] text-gray-500 tracking-widest uppercase">
                          Default
                        </span>
                        <div>
                          <h4 className="text-lg font-medium mb-2">Home</h4>
                          <p className="text-sm text-gray-400">Alex Morgan</p>
                          <p className="text-sm text-gray-400">
                            14 Meridian Avenue
                          </p>
                          <p className="text-sm text-gray-400">
                            Capital District, 10400
                          </p>
                          <p className="text-sm text-gray-400 mt-2">
                            +1 555 000 0000
                          </p>
                        </div>
                        <button className="text-xs text-purple-400 hover:text-purple-300 underline w-fit mt-2">
                          Edit address
                        </button>
                      </div>

                      <div className="border border-dashed border-white/10 rounded-xl p-6 flex flex-col items-center justify-center gap-2 bg-transparent hover:bg-white/5 transition-colors cursor-pointer min-h-[200px]">
                        <Plus size={24} className="text-gray-500" />
                        <span className="text-sm text-gray-500">
                          Add another address
                        </span>
                      </div>
                    </div>
                  </div>
                )}

                {/* ================= WISHLIST TAB ================= */}
                {activeTab === "Wishlist" && (
                  <div>
                    <span className="text-[10px] text-purple-500 tracking-widest uppercase mb-2 block">
                      Your Edit
                    </span>
                    <h2 className="text-3xl font-medium mb-8">Wishlist</h2>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                      {[
                        {
                          name: "Aether Smart Watch",
                          cat: "Gadgets",
                          price: "$219",
                          oldPrice: "$259",
                          rating: "4.8",
                          reviews: "94",
                          badge: "New",
                          img: "https://images.unsplash.com/photo-1523275335684-37898b6baf30?auto=format&fit=crop&w=600&q=80",
                          bg: "bg-[#f3f4f6]",
                        },
                        {
                          name: "Vanta Runner",
                          cat: "Fashion",
                          price: "$199",
                          oldPrice: "$249",
                          rating: "4.8",
                          reviews: "113",
                          badge: "-20%",
                          img: "https://images.unsplash.com/photo-1542291026-7eec264c27ff?auto=format&fit=crop&w=600&q=80",
                          bg: "bg-[#1a1a1a]",
                        },
                      ].map((p, idx) => (
                        <article key={idx} className="group cursor-pointer">
                          <div
                            className={`relative aspect-[4/5] ${p.bg} rounded-xl overflow-hidden mb-4 flex items-center justify-center`}
                          >
                            <img
                              src={p.img}
                              alt={p.name}
                              className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                            />
                            <span className="absolute top-4 left-4 bg-black/80 backdrop-blur text-white text-[10px] font-bold px-3 py-1 rounded-sm uppercase tracking-wider">
                              {p.badge}
                            </span>
                            <button className="absolute top-4 right-4 w-9 h-9 bg-purple-600 text-white rounded-full flex items-center justify-center transition-colors">
                              <Heart size={16} className="fill-white" />
                            </button>
                            <button className="absolute bottom-0 left-0 w-full bg-white text-black py-3 text-sm font-semibold flex items-center justify-center gap-2 translate-y-full group-hover:translate-y-0 transition-transform duration-300 hover:bg-gray-200">
                              Quick add <Plus size={16} />
                            </button>
                          </div>
                          <div className="flex flex-col gap-1">
                            <p className="text-[10px] text-gray-500 uppercase tracking-wider">
                              {p.cat}
                            </p>
                            <h3 className="text-base font-medium text-white">
                              {p.name}
                            </h3>
                            <div className="flex justify-between items-center mt-2">
                              <div className="flex items-center gap-1 text-xs">
                                <Star
                                  size={12}
                                  className="fill-purple-500 text-purple-500"
                                />
                                <span className="font-bold">{p.rating}</span>{" "}
                                <span className="text-gray-500">
                                  ({p.reviews})
                                </span>
                              </div>
                              <div className="flex items-center gap-2 text-sm">
                                <span className="font-bold">{p.price}</span>
                                <span className="text-gray-500 line-through text-xs">
                                  {p.oldPrice}
                                </span>
                              </div>
                            </div>
                          </div>
                        </article>
                      ))}
                    </div>
                  </div>
                )}

                {/* ================= NOTIFICATIONS TAB ================= */}
                {activeTab === "Notifications" && (
                  <div>
                    <div className="flex justify-between items-end mb-8">
                      <div>
                        <span className="text-[10px] text-purple-500 tracking-widest uppercase mb-2 block">
                          Updates
                        </span>
                        <h2 className="text-3xl font-medium">Notifications</h2>
                      </div>
                      <button className="text-xs text-gray-500 hover:text-white transition-colors">
                        Mark all as read
                      </button>
                    </div>

                    <div className="flex flex-col gap-2">
                      <div className="flex gap-4 p-5 rounded-xl bg-purple-600/5 border border-purple-500/10">
                        <div className="w-10 h-10 rounded-full bg-purple-600/20 flex items-center justify-center text-purple-400 shrink-0">
                          <Truck size={18} />
                        </div>
                        <div>
                          <h4 className="text-sm font-medium">
                            Your order is in transit
                          </h4>
                          <p className="text-xs text-gray-400 mt-1">
                            Order #NX-240184 is moving through our delivery
                            network.
                          </p>
                          <span className="text-[10px] text-gray-600 mt-3 block">
                            12 mins ago
                          </span>
                        </div>
                      </div>

                      <div className="flex gap-4 p-5 rounded-xl hover:bg-white/5 transition-colors">
                        <div className="w-10 h-10 rounded-full bg-white/5 flex items-center justify-center text-gray-400 shrink-0">
                          <Star size={18} />
                        </div>
                        <div>
                          <h4 className="text-sm font-medium">
                            Private access unlocked
                          </h4>
                          <p className="text-xs text-gray-400 mt-1">
                            Discover the Monolith collection before its public
                            release.
                          </p>
                          <span className="text-[10px] text-gray-600 mt-3 block">
                            Yesterday
                          </span>
                        </div>
                      </div>

                      <div className="flex gap-4 p-5 rounded-xl hover:bg-white/5 transition-colors">
                        <div className="w-10 h-10 rounded-full bg-white/5 flex items-center justify-center text-gray-400 shrink-0">
                          <Tag size={18} />
                        </div>
                        <div>
                          <h4 className="text-sm font-medium">
                            A saved piece is now 20% off
                          </h4>
                          <p className="text-xs text-gray-400 mt-1">
                            The Vanta Runner from your wishlist is now available
                            at a preferred price.
                          </p>
                          <span className="text-[10px] text-gray-600 mt-3 block">
                            2 days ago
                          </span>
                        </div>
                      </div>
                    </div>
                  </div>
                )}

                {/* ================= SUPPORT TAB ================= */}
                {activeTab === "Support" && (
                  <div>
                    <span className="text-[10px] text-purple-500 tracking-widest uppercase mb-2 block">
                      Concierge
                    </span>
                    <h2 className="text-3xl font-medium mb-8">
                      How can we help?
                    </h2>

                    <div className="border border-white/10 rounded-xl bg-[#111] flex flex-col h-[400px]">
                      <div className="p-6 border-b border-white/5 flex flex-col items-center justify-center text-center">
                        <div className="w-12 h-12 rounded-full bg-purple-600/20 flex items-center justify-center text-purple-400 mb-3">
                          <Send size={20} />
                        </div>
                        <h4 className="font-medium text-sm">
                          NEXORA Concierge
                        </h4>
                        <p className="text-[10px] text-gray-500 mt-1">
                          Our specialists typically reply within a few minutes.
                        </p>
                      </div>

                      <div className="flex-1 p-6 overflow-y-auto">
                        <div className="bg-white/5 border border-white/10 p-4 rounded-xl rounded-tl-sm w-fit max-w-[80%]">
                          <p className="text-sm text-gray-300">
                            Hello Alex, welcome back. How may we assist you
                            today?
                          </p>
                          <span className="text-[9px] text-gray-600 mt-2 block">
                            10:34 AM
                          </span>
                        </div>
                      </div>

                      <div className="p-4 border-t border-white/5 flex gap-2">
                        <input
                          type="text"
                          placeholder="Write a message..."
                          className="flex-1 bg-transparent border border-white/10 rounded-sm px-4 text-sm text-white placeholder-gray-600 focus:outline-none focus:border-purple-500/50"
                        />
                        <button className="bg-purple-600 hover:bg-purple-500 text-white w-12 flex items-center justify-center rounded-sm transition-colors">
                          <Send size={18} />
                        </button>
                      </div>
                    </div>
                  </div>
                )}
              </motion.div>
            </AnimatePresence>
          </section>
        </div>
      </main>
      <Footer />
    </div>
  );
}
