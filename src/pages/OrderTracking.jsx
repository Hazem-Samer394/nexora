import React, { useState } from "react";
import Header from "../components/Header";
import Footer from "../components/Footer";
import { ArrowRight, Check } from "lucide-react";
import { motion } from "framer-motion";

export default function OrderTracking() {
  // 1. حالة الطلب الحالية (بيبدأ من 2 = In Transit)
  const [currentStep, setCurrentStep] = useState(2);

  const steps = [
    { label: "Order confirmed", date: "10 Jun, 9:42 AM" },
    { label: "Prepared & dispatched", date: "11 Jun, 2:15 PM" },
    { label: "In transit", date: "Today" },
    { label: "Out for delivery", date: "Expected 14 Jun" },
    { label: "Delivered", date: "Expected 14 Jun" },
  ];

  const orderStatuses = [
    "Confirmed",
    "Dispatched",
    "In transit",
    "Out for delivery",
    "Delivered",
  ];

  // دالة للانتقال للخطوة التالية
  const handleNextStep = () => {
    if (currentStep < steps.length - 1) {
      setCurrentStep((prev) => prev + 1);
    }
  };

  // دالة لمعرفة حالة الدايرة (مكتملة - نشطة - منتظرة)
  const getStatus = (index) => {
    if (index < currentStep) return "complete";
    if (index === currentStep) return "active";
    return "pending";
  };

  return (
    <div className="min-h-screen bg-[#050505] flex flex-col font-sans text-white">
      <Header />

      <main className="flex-grow max-w-[1200px] mx-auto w-full px-6 py-16">
        <div className="flex flex-col lg:flex-row gap-16">
          {/* الجزء الأيسر: معلومات التتبع */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            className="w-full lg:w-1/3 flex flex-col justify-center"
          >
            <span className="text-[10px] text-purple-500 tracking-[0.2em] uppercase font-semibold mb-4">
              Order Tracking
            </span>
            <h1 className="text-4xl sm:text-5xl font-medium tracking-tight leading-[1.1] mb-6">
              Your order,
              <br />
              <span className="text-purple-500">in motion.</span>
            </h1>
            <p className="text-gray-400 text-sm mb-10">
              Enter your order details for a precise delivery update.
            </p>

            <form className="flex flex-col gap-4">
              <label className="flex flex-col gap-2 text-[10px] text-gray-500 uppercase tracking-wider">
                Order number
                <input
                  type="text"
                  defaultValue="NX-240184"
                  className="w-full bg-[#111] border border-white/10 rounded-sm px-4 py-3 text-sm text-white focus:outline-none focus:border-purple-500/50"
                />
              </label>
              <label className="flex flex-col gap-2 text-[10px] text-gray-500 uppercase tracking-wider">
                Phone number
                <input
                  type="tel"
                  defaultValue="+1 555 000 0000"
                  className="w-full bg-[#111] border border-white/10 rounded-sm px-4 py-3 text-sm text-white focus:outline-none focus:border-purple-500/50"
                />
              </label>
              <button
                type="button"
                className="bg-purple-600 hover:bg-purple-500 text-white w-full py-4 rounded-sm text-sm font-semibold tracking-wide flex items-center justify-center gap-2 transition-all duration-300 mt-2"
              >
                Track order <ArrowRight size={18} />
              </button>
            </form>

            {/* زرار تجريبي لمحاكاة تقدم الطلب */}
            <div className="mt-8 p-4 border border-dashed border-purple-500/30 rounded-lg bg-purple-500/5">
              <span className="text-[10px] text-purple-400 font-bold block mb-2 uppercase tracking-wider">
                Admin/Prototype Action
              </span>
              <button
                onClick={handleNextStep}
                disabled={currentStep === steps.length - 1}
                className={`w-full py-2 rounded-sm text-xs font-semibold transition-colors ${
                  currentStep === steps.length - 1
                    ? "bg-gray-800 text-gray-500 cursor-not-allowed"
                    : "bg-white text-black hover:bg-gray-200"
                }`}
              >
                {currentStep === steps.length - 1
                  ? "Order Delivered"
                  : "Simulate Next Step →"}
              </button>
            </div>
          </motion.div>

          {/* الجزء الأيمن: تفاصيل الطلب */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="w-full lg:w-2/3"
          >
            <div className="bg-[#0a0a0a] border border-white/10 rounded-xl p-6 sm:p-10">
              {/* رأس الكارت */}
              <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 mb-10 border-b border-white/10 pb-6">
                <div>
                  <span className="text-[10px] text-gray-500 tracking-wider uppercase block mb-1">
                    Order #NX-240184
                  </span>
                  <h2 className="text-3xl font-medium transition-colors duration-500">
                    {orderStatuses[currentStep]}
                  </h2>
                  <p className="text-xs text-gray-400 mt-1">
                    Estimated arrival:{" "}
                    <span className="text-white">Friday, 14 June</span>
                  </p>
                </div>
                <span
                  className={`border text-[10px] font-bold px-3 py-1.5 rounded-sm tracking-wider uppercase transition-colors duration-500 ${
                    currentStep === steps.length - 1
                      ? "border-green-500/30 bg-green-500/10 text-green-400"
                      : "border-purple-500/30 bg-purple-500/10 text-purple-400"
                  }`}
                >
                  {currentStep === steps.length - 1
                    ? "Completed"
                    : "On Schedule"}
                </span>
              </div>

              {/* 🚀 الخط الزمني (Timeline) */}
              <div className="relative mb-16 px-2">
                {/* الخط الرمادي الخلفي */}
                <div className="absolute top-4 left-4 right-4 h-[1px] bg-gray-800"></div>

                {/* الخط البنفسجي النشط (بيتحرك ديناميكياً) */}
                <div
                  className="absolute top-4 left-4 h-[1px] bg-purple-500 transition-all duration-700 ease-in-out"
                  style={{
                    width: `calc(${(currentStep / (steps.length - 1)) * 100}% - ${(currentStep / (steps.length - 1)) * 32}px)`,
                  }}
                ></div>

                <div className="flex justify-between relative z-10">
                  {steps.map((step, idx) => {
                    const status = getStatus(idx);

                    return (
                      <div
                        key={idx}
                        className="flex flex-col items-center text-center w-1/5"
                      >
                        {/* الدائرة */}
                        <div
                          className={`w-8 h-8 rounded-full flex items-center justify-center mb-3 ring-4 ring-[#0a0a0a] transition-all duration-500 ${
                            status === "complete"
                              ? "bg-purple-500"
                              : status === "active"
                                ? "bg-[#0a0a0a] border-2 border-purple-500"
                                : "bg-[#0a0a0a] border-2 border-gray-700"
                          }`}
                        >
                          {status === "complete" && (
                            <Check size={14} className="text-white" />
                          )}
                          {status === "active" && (
                            <div className="w-2 h-2 bg-purple-500 rounded-full animate-pulse"></div>
                          )}
                        </div>
                        {/* النص */}
                        <span
                          className={`text-[11px] font-medium leading-tight transition-colors duration-500 ${
                            status === "active"
                              ? "text-purple-400"
                              : status === "complete"
                                ? "text-white"
                                : "text-gray-500"
                          }`}
                        >
                          {step.label}
                        </span>
                        <span className="text-[9px] text-gray-600 mt-1">
                          {step.date}
                        </span>
                      </div>
                    );
                  })}
                </div>
              </div>

              {/* تفاصيل التوصيل */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-8 mb-10 border-b border-white/10 pb-8">
                <div>
                  <span className="text-[10px] text-gray-500 tracking-wider uppercase block mb-3">
                    Delivery Address
                  </span>
                  <p className="text-sm font-medium text-white">
                    Capital District
                  </p>
                  <p className="text-xs text-gray-500 mt-1">
                    Address details protected
                  </p>
                </div>
                <div>
                  <div className="flex justify-between items-start">
                    <div>
                      <span className="text-[10px] text-gray-500 tracking-wider uppercase block mb-3">
                        Delivery Partner
                      </span>
                      <p className="text-sm font-medium text-white">
                        NEXORA Express
                      </p>
                      <p className="text-xs text-gray-500 mt-1">
                        Tracking: NXES40201
                      </p>
                    </div>
                    <button className="text-[11px] text-purple-400 hover:text-purple-300 flex items-center gap-1 transition-colors">
                      Get support <ArrowRight size={12} />
                    </button>
                  </div>
                </div>
              </div>

              {/* المنتج */}
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-4">
                  <div className="w-16 h-16 bg-black rounded-lg p-2 flex items-center justify-center border border-white/10">
                    <img
                      src="https://pngimg.com/uploads/headphones/headphones_PNG7645.png"
                      alt="NOVA X1"
                      className="w-full h-full object-contain"
                    />
                  </div>
                  <div>
                    <h4 className="font-medium text-sm">NOVA X1 Headphones</h4>
                    <p className="text-xs text-gray-500 mt-1">Onyx · Qty 1</p>
                  </div>
                </div>
                <strong className="text-lg">$289</strong>
              </div>
            </div>
          </motion.div>
        </div>
      </main>

      <Footer />
    </div>
  );
}
