import React, { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import { fetchProducts } from "../services/productService";
import {
  ArrowRight,
  Star,
  Heart,
  Plus,
  ShieldCheck,
  Truck,
  Headphones,
} from "lucide-react";

export default function MainContent() {
  // 1. حالات جلب البيانات
  const [products, setProducts] = useState([]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState(null);

  // 2. جلب البيانات من الساب بيز
  useEffect(() => {
    const getProducts = async () => {
      try {
        setIsLoading(true);
        const data = await fetchProducts();
        setProducts(data);
      } catch (err) {
        setError("حدث خطأ أثناء تحميل المنتجات.");
      } finally {
        setIsLoading(false);
      }
    };
    getProducts();
  }, []);

  // 3. استخراج الأقسام ديناميكياً من المنتجات
  const uniqueCategories = [
    ...new Set(products.map((p) => p.categories?.name).filter(Boolean)),
  ];

  // 4. تقسيم المنتجات (أول 4 مميزين، والباقي وصل حديثاً)
  const featuredProducts = products.slice(0, 4);
  const newArrivals = products.slice(4, 8);

  // شاشة التحميل
  if (isLoading) {
    return (
      <div className="min-h-screen bg-[#050505] flex flex-col items-center justify-center gap-6 text-white">
        <div className="w-12 h-12 border-4 border-purple-500/30 border-t-purple-500 rounded-full animate-spin"></div>
        <p className="text-gray-400 text-sm tracking-widest uppercase animate-pulse">
          Loading NEXORA...
        </p>
      </div>
    );
  }

  return (
    <main className="bg-[#050505] text-white overflow-hidden font-sans">
      {/* ================= 1. HERO SECTION ================= */}
      <section className="relative max-w-[1440px] mx-auto px-6 py-20 lg:py-32 flex flex-col lg:flex-row items-center justify-between min-h-[90vh]">
        {/* خلفية الإضاءة البنفسجية */}
        <div className="absolute top-1/2 left-3/4 -translate-y-1/2 w-[600px] h-[600px] bg-purple-600/20 blur-[120px] rounded-full pointer-events-none"></div>

        {/* النص */}
        <div className="relative z-10 w-full lg:w-1/2 flex flex-col items-start gap-6">
          <span className="flex items-center gap-3 text-xs tracking-[0.2em] text-gray-400 uppercase">
            <i className="w-8 h-[1px] bg-purple-500"></i> The future of
            exceptional
          </span>

          <h1 className="text-5xl sm:text-6xl lg:text-8xl font-medium tracking-tight leading-[1.1]">
            Discover <br />
            Beyond{" "}
            <em className="text-purple-500 not-italic font-serif italic">
              Ordinary.
            </em>
          </h1>

          <p className="text-gray-400 text-base sm:text-lg max-w-md leading-relaxed mt-2">
            Curated objects at the intersection of innovation and artistry.
            Designed to elevate every dimension of modern life.
          </p>

          <div className="flex flex-wrap gap-4 mt-6">
            <Link
              to="/shop"
              className="bg-purple-600 hover:bg-purple-500 text-white px-8 py-4 rounded-sm text-sm font-semibold tracking-wide flex items-center gap-3 transition-all duration-300 shadow-[0_0_30px_-5px_rgba(147,51,234,0.6)] hover:shadow-[0_0_40px_-5px_rgba(147,51,234,0.8)] group"
            >
              Shop now{" "}
              <ArrowRight
                size={18}
                className="group-hover:translate-x-1 transition-transform"
              />
            </Link>
            <Link
              to="/shop"
              className="border border-white/20 hover:border-white/50 hover:bg-white/5 text-white px-8 py-4 rounded-sm text-sm font-semibold tracking-wide transition-all duration-300"
            >
              Explore collections
            </Link>
          </div>

          {/* التقييم */}
          <div className="flex items-center gap-4 mt-12">
            <div className="flex -space-x-3">
              {["AR", "LK", "MN"].map((initials, i) => (
                <div
                  key={i}
                  className="w-10 h-10 rounded-full bg-[#1a1a1a] border border-white/10 flex items-center justify-center text-xs font-medium text-gray-300"
                >
                  {initials}
                </div>
              ))}
            </div>
            <div className="flex flex-col text-sm">
              <span className="font-bold flex items-center gap-1">
                4.9 / 5 <Star size={14} className="fill-white" />
              </span>
              <span className="text-gray-500 text-xs">
                Trusted by 24,000+ tastemakers
              </span>
            </div>
          </div>
        </div>

        {/* صورة السماعة والكروت الطايرة */}
        <div className="relative w-full lg:w-1/2 mt-20 lg:mt-0 flex justify-center items-center h-[400px] lg:h-[600px]">
          <div className="absolute w-[300px] h-[300px] sm:w-[450px] sm:h-[450px] border border-purple-500/20 rounded-full animate-pulse"></div>

          <img
            src="https://pngimg.com/uploads/headphones/headphones_PNG7645.png"
            alt="NOVA X1 premium headphones"
            className="relative z-10 w-[75%] lg:w-[85%] max-h-[450px] lg:max-h-[550px] object-contain drop-shadow-[0_20px_50px_rgba(147,51,234,0.3)] hover:scale-105 transition-transform duration-700"
          />

          <div className="absolute top-10 right-0 sm:right-10 bg-white/5 backdrop-blur-md border border-white/10 p-4 rounded-lg shadow-2xl flex flex-col gap-1 w-32">
            <span className="text-[9px] text-purple-400 tracking-wider font-bold">
              NEW RELEASE
            </span>
            <span className="font-bold text-sm text-white">NOVA X1</span>
            <span className="text-[10px] text-gray-400">
              Spatial audio redefined
            </span>
          </div>

          <div className="absolute bottom-16 left-0 sm:left-10 bg-[#111]/80 backdrop-blur-md border border-white/10 p-4 rounded-lg shadow-2xl flex items-center gap-3">
            <div className="bg-purple-600/20 p-2 rounded-full">
              <Star size={16} className="text-purple-500 fill-purple-500" />
            </div>
            <div className="flex flex-col">
              <span className="font-bold text-sm">Studio precision</span>
              <span className="text-[10px] text-gray-400">
                40hr immersive sound
              </span>
            </div>
          </div>
        </div>
      </section>

      {/* ================= 2. TRUST STRIP ================= */}
      <div className="border-y border-white/10 bg-[#0a0a0a]">
        <div className="max-w-[1440px] mx-auto px-6 py-5 flex flex-wrap justify-between items-center gap-4 text-xs tracking-widest text-gray-400 font-medium">
          <span>CURATED EXCELLENCE</span>
          <i className="w-1 h-1 bg-purple-500 rounded-full hidden sm:block"></i>
          <span>WORLDWIDE DELIVERY</span>
          <i className="w-1 h-1 bg-purple-500 rounded-full hidden sm:block"></i>
          <span>EXCLUSIVE EDITIONS</span>
          <i className="w-1 h-1 bg-purple-500 rounded-full hidden sm:block"></i>
          <span>SECURE EXPERIENCE</span>
        </div>
      </div>

      {/* ================= 3. CATEGORIES (ديناميكية) ================= */}
      <section className="max-w-[1440px] mx-auto px-6 py-24">
        <div className="flex justify-between items-end mb-12">
          <div>
            <span className="text-xs text-purple-500 tracking-widest uppercase mb-2 block">
              Explore the edit
            </span>
            <h2 className="text-4xl font-medium">Shop by category</h2>
          </div>
          <Link
            to="/shop"
            className="text-sm text-gray-400 hover:text-white flex items-center gap-2 border-b border-transparent hover:border-white transition-all pb-1 hidden sm:flex"
          >
            View all categories <ArrowRight size={16} />
          </Link>
        </div>

        {/* Grid بيعرض الأقسام اللي جاية من الساب بيز */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {uniqueCategories.slice(0, 3).map((catName, idx) => (
            <Link
              to="/shop"
              key={idx}
              className="group relative rounded-xl overflow-hidden h-[350px] cursor-pointer"
            >
              {/* صورة عشوائية للقسم كخلفية */}
              <img
                src={`https://images.unsplash.com/photo-${idx === 0 ? "1498049794561-7780e7231661" : idx === 1 ? "1523170335258-f5ed11844a49" : "1618221195710-dd6b41faaea6"}?auto=format&fit=crop&w=900&q=80`}
                alt={catName}
                className="absolute inset-0 w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/20 to-transparent"></div>
              <div className="absolute bottom-6 left-6 right-6 flex justify-between items-center">
                <div>
                  <small className="text-gray-400 text-xs tracking-wider mb-1 block">
                    Explore{" "}
                    {
                      products.filter((p) => p.categories?.name === catName)
                        .length
                    }{" "}
                    Products
                  </small>
                  <h3 className="text-xl font-medium">{catName}</h3>
                </div>
                <span className="w-8 h-8 rounded-full bg-white/10 backdrop-blur flex items-center justify-center group-hover:bg-purple-600 transition-colors">
                  <ArrowRight size={16} />
                </span>
              </div>
            </Link>
          ))}
        </div>
      </section>

      {/* ================= 4. PRODUCTS (FEATURED) ================= */}
      {featuredProducts.length > 0 && (
        <ProductSection
          title="The NEXORA selection"
          heading="Featured essentials"
          buttonText="Shop all products"
          products={featuredProducts}
        />
      )}

      {/* ================= 5. EDITORIAL BANNER ================= */}
      <section className="max-w-[1440px] mx-auto px-6 py-12">
        <div className="flex flex-col lg:flex-row bg-[#0a0a0a] border border-white/10 rounded-2xl overflow-hidden min-h-[500px]">
          <div className="w-full lg:w-1/2 relative overflow-hidden group">
            <img
              src="https://images.unsplash.com/photo-1517336714731-489689fd1ca8?auto=format&fit=crop&w=1200&q=80"
              alt="Monolith Collection"
              className="absolute inset-0 w-full h-full object-cover group-hover:scale-105 transition-transform duration-1000"
            />
            <div className="absolute inset-0 bg-black/20 group-hover:bg-transparent transition-colors duration-500"></div>
          </div>
          <div className="w-full lg:w-1/2 p-10 lg:p-20 flex flex-col justify-center relative">
            <span className="text-purple-500 text-xs font-bold tracking-widest mb-4 block">
              PRIVATE EDITION · 2025
            </span>
            <h2 className="text-4xl lg:text-5xl font-medium leading-tight mb-6">
              Objects that shape <br /> the way we live.
            </h2>
            <p className="text-gray-400 mb-8 max-w-md">
              Meet the Monolith Collection — a study in form, material, and
              understated intelligence.
            </p>
            <Link
              to="/shop"
              className="bg-purple-600 hover:bg-purple-500 text-white w-fit px-8 py-4 rounded-sm text-sm font-semibold tracking-wide flex items-center gap-3 transition-all duration-300 shadow-[0_0_30px_-5px_rgba(147,51,234,0.6)]"
            >
              Discover the collection <ArrowRight size={18} />
            </Link>
            <div className="absolute bottom-10 right-10 text-xs text-gray-600 tracking-widest font-mono">
              N° 01—24
            </div>
          </div>
        </div>
      </section>

      {/* ================= 6. PRODUCTS (NEW ARRIVALS) ================= */}
      {newArrivals.length > 0 && (
        <ProductSection
          title="Just landed"
          heading="New arrivals"
          buttonText="Discover new arrivals"
          products={newArrivals}
        />
      )}

      {/* ================= 7. BENEFITS ================= */}
      <section className="border-t border-white/10 bg-[#0a0a0a]">
        <div className="max-w-[1440px] mx-auto px-6 py-20 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-12">
          {[
            {
              icon: <Star size={24} />,
              title: "Curated quality",
              desc: "Every object is selected for exceptional design, performance, and longevity.",
            },
            {
              icon: <Truck size={24} />,
              title: "Express delivery",
              desc: "Complimentary, tracked delivery with considered packaging worldwide.",
            },
            {
              icon: <ShieldCheck size={24} />,
              title: "Protected purchase",
              desc: "Secure checkout and a straightforward 30-day return promise.",
            },
            {
              icon: <Headphones size={24} />,
              title: "Personal support",
              desc: "Our specialists are available seven days a week for tailored advice.",
            },
          ].map((item, i) => (
            <div key={i} className="flex flex-col gap-4 group cursor-default">
              <span className="w-12 h-12 flex items-center justify-center border border-white/10 rounded-sm text-gray-400 group-hover:text-purple-400 group-hover:border-purple-500/50 transition-colors duration-300">
                {item.icon}
              </span>
              <h3 className="text-lg font-medium text-white">{item.title}</h3>
              <p className="text-sm text-gray-500 leading-relaxed">
                {item.desc}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* ================= 8. NEWSLETTER ================= */}
      <section className="relative py-32 border-t border-white/5 overflow-hidden">
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[300px] bg-purple-600/10 blur-[100px] rounded-full pointer-events-none"></div>
        <div className="relative max-w-2xl mx-auto px-6 text-center z-10">
          <span className="text-xs text-purple-500 tracking-widest uppercase mb-4 block">
            NEXORA JOURNAL
          </span>
          <h2 className="text-4xl lg:text-5xl font-medium mb-4">
            Stay ahead of the ordinary.
          </h2>
          <p className="text-gray-400 mb-10">
            New releases, editorial stories, and private access — delivered
            thoughtfully.
          </p>

          <form className="flex items-center border-b border-white/20 pb-2 mb-4 group focus-within:border-purple-500 transition-colors">
            <input
              type="email"
              placeholder="Your email address"
              className="bg-transparent border-none outline-none text-white w-full placeholder:text-gray-600 text-lg"
              required
            />
            <button
              type="submit"
              className="text-sm font-semibold text-white flex items-center gap-2 hover:text-purple-400 transition-colors whitespace-nowrap"
            >
              Join the journal <ArrowRight size={16} />
            </button>
          </form>
          <small className="text-xs text-gray-600">
            By subscribing, you agree to our privacy policy.
          </small>
        </div>
      </section>
    </main>
  );
}

// ================= مكون فرعي لعرض المنتجات =================
function ProductSection({ title, heading, buttonText, products }) {
  return (
    <section className="max-w-[1440px] mx-auto px-6 py-24">
      <div className="flex justify-between items-end mb-12">
        <div>
          <span className="text-xs text-purple-500 tracking-widest uppercase mb-2 block">
            {title}
          </span>
          <h2 className="text-4xl font-medium">{heading}</h2>
        </div>
        <Link
          to="/shop"
          className="text-sm text-gray-400 hover:text-white flex items-center gap-2 border-b border-transparent hover:border-white transition-all pb-1 hidden sm:flex"
        >
          {buttonText} <ArrowRight size={16} />
        </Link>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
        {products.map((p) => (
          <article key={p.id} className="group cursor-pointer">
            <div
              className={`relative aspect-[4/5] ${p.bg_color || "bg-[#1a1a1a]"} rounded-xl overflow-hidden mb-4 flex items-center justify-center`}
            >
              <img
                src={p.images?.[0] || "https://via.placeholder.com/600"}
                alt={p.name}
                className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
              />

              {p.badge && (
                <span className="absolute top-4 left-4 bg-black/80 backdrop-blur text-white text-[10px] font-bold px-3 py-1 rounded-sm uppercase tracking-wider">
                  {p.badge}
                </span>
              )}

              <button className="absolute top-4 right-4 w-9 h-9 bg-white/20 backdrop-blur rounded-full flex items-center justify-center hover:bg-purple-600 hover:text-white transition-colors duration-300">
                <Heart size={16} />
              </button>

              <button className="absolute bottom-0 left-0 w-full bg-white text-black py-3 text-sm font-semibold flex items-center justify-center gap-2 translate-y-full group-hover:translate-y-0 transition-transform duration-300 hover:bg-gray-200">
                Quick add <Plus size={16} />
              </button>
            </div>

            <div className="flex flex-col gap-1">
              <p className="text-[10px] text-gray-500 uppercase tracking-wider">
                {p.categories?.name || "Uncategorized"}
              </p>
              <h3 className="text-base font-medium text-white group-hover:text-purple-400 transition-colors">
                {p.name}
              </h3>
              <div className="flex justify-between items-center mt-2">
                <div className="flex items-center gap-1 text-xs">
                  <Star size={12} className="fill-purple-500 text-purple-500" />
                  <span className="font-bold">{p.rating || 0}</span>
                  <span className="text-gray-500">
                    ({p.reviews_count || 0})
                  </span>
                </div>
                <div className="flex items-center gap-2 text-sm">
                  <span className="font-bold">${p.price}</span>
                  {p.old_price && (
                    <span className="text-gray-500 line-through text-xs">
                      ${p.old_price}
                    </span>
                  )}
                </div>
              </div>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}
