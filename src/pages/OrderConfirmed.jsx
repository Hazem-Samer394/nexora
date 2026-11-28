import React from "react";
import { Link } from "react-router-dom";
import Header from "../components/Header";
import Footer from "../components/Footer";
import { Check, ArrowRight } from "lucide-react";
import { motion } from "framer-motion";

export default function OrderConfirmed() {
  return (
    <div className="min-h-screen bg-[#050505] flex flex-col font-sans text-white">
      <Header />

      <main className="flex-grow flex items-center justify-center px-6 py-20">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="max-w-2xl w-full flex flex-col items-center text-center"
        >
          <div className="w-16 h-16 rounded-full bg-purple-600/20 border border-purple-500/30 flex items-center justify-center mb-6">
            <Check size={32} className="text-purple-500" />
          </div>

          <span className="text-[10px] text-purple-500 tracking-[0.2em] uppercase font-semibold mb-4">
            Order Confirmed
          </span>

          <h1 className="text-5xl sm:text-6xl font-medium tracking-tight mb-4">
            Thank you, Alex.
          </h1>

          <p className="text-gray-400 text-sm sm:text-base max-w-md mx-auto mb-12">
            Your prototype order{" "}
            <span className="text-white font-medium">#NX-240184</span> has been
            placed. A confirmation would be sent to your email in a connected
            experience.
          </p>

          <div className="w-full max-w-md bg-[#111] border border-white/10 rounded-xl p-6 mb-10 text-left">
            <span className="text-[10px] text-gray-500 uppercase tracking-wider block mb-1">
              Estimated arrival
            </span>
            <h3 className="text-lg font-medium mb-4">Friday, 14 June</h3>
            <div className="relative h-[2px] w-full bg-gray-800 rounded-full mb-3">
              <div className="absolute top-0 left-0 h-full w-1/4 bg-purple-500 rounded-full"></div>
            </div>
            <span className="text-[10px] text-gray-500">Order received</span>
          </div>

          <div className="flex flex-col sm:flex-row gap-4 w-full max-w-md">
            <Link
              to="/track-order"
              className="flex-1 bg-purple-600 hover:bg-purple-500 text-white py-4 rounded-sm text-sm font-semibold tracking-wide flex items-center justify-center gap-2 transition-all duration-300 shadow-[0_0_20px_-5px_rgba(147,51,234,0.5)]"
            >
              Track Order
            </Link>
            <Link
              to="/shop"
              className="flex-1 border border-white/20 hover:border-white/50 hover:bg-white/5 text-white py-4 rounded-sm text-sm font-semibold tracking-wide flex items-center justify-center transition-all duration-300"
            >
              Continue Shopping
            </Link>
          </div>
        </motion.div>
      </main>
      <Footer />
    </div>
  );
}
