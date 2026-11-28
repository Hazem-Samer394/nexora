import React, { useState, useEffect, useMemo } from "react";
import Header from "../components/Header";
import Footer from "../components/Footer";
import { fetchProducts } from "../services/productService";
import { useCart } from "../context/CartContext"; // 1. استدعاء السلة
import {
  Search,
  ChevronDown,
  ChevronLeft,
  ChevronRight,
  Star,
  Heart,
  Plus,
  SlidersHorizontal,
} from "lucide-react";

export default function Shop() {
  const [mobileFiltersOpen, setMobileFiltersOpen] = useState(false);

  // 2. جلب دالة الإضافة من السلة
  const { addToCart } = useCart();

  const [products, setProducts] = useState([]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState(null);

  const [selectedCategory, setSelectedCategory] = useState("All products");
  const [maxPrice, setMaxPrice] = useState(1000);
  const [minRating, setMinRating] = useState(0);

  const [searchQuery, setSearchQuery] = useState("");
  const [sortBy, setSortBy] = useState("featured");

  const [currentPage, setCurrentPage] = useState(1);
  const itemsPerPage = 6;

  useEffect(() => {
    const getProducts = async () => {
      try {
        setIsLoading(true);
        const data = await fetchProducts();
        setProducts(data);
      } catch (err) {
        setError("حدث خطأ أثناء تحميل المنتجات. تأكد من اتصالك بالإنترنت.");
      } finally {
        setIsLoading(false);
      }
    };
    getProducts();
  }, []);

  const categoriesList = useMemo(() => {
    const cats = products.map((p) => p.categories?.name).filter(Boolean);
    return ["All products", ...new Set(cats)];
  }, [products]);

  const filteredAndSortedProducts = useMemo(() => {
    let result = products.filter((product) => {
      const matchSearch = product.name
        .toLowerCase()
        .includes(searchQuery.toLowerCase());
      const matchCategory =
        selectedCategory === "All products" ||
        product.categories?.name === selectedCategory;
      const matchPrice = product.price <= maxPrice;
      const matchRating = (product.rating || 0) >= minRating;
      return matchSearch && matchCategory && matchPrice && matchRating;
    });

    if (sortBy === "price-low") {
      result.sort((a, b) => a.price - b.price);
    } else if (sortBy === "price-high") {
      result.sort((a, b) => b.price - a.price);
    } else if (sortBy === "rating") {
      result.sort((a, b) => (b.rating || 0) - (a.rating || 0));
    } else if (sortBy === "newest") {
      result.sort((a, b) => new Date(b.created_at) - new Date(a.created_at));
    }

    return result;
  }, [products, selectedCategory, maxPrice, minRating, searchQuery, sortBy]);

  const totalPages = Math.ceil(filteredAndSortedProducts.length / itemsPerPage);
  const indexOfLastItem = currentPage * itemsPerPage;
  const indexOfFirstItem = indexOfLastItem - itemsPerPage;
  const currentProducts = filteredAndSortedProducts.slice(
    indexOfFirstItem,
    indexOfLastItem,
  );

  useEffect(() => {
    setCurrentPage(1);
  }, [selectedCategory, maxPrice, minRating, searchQuery, sortBy]);

  const resetFilters = () => {
    setSelectedCategory("All products");
    setMaxPrice(1000);
    setMinRating(0);
    setSearchQuery("");
    setSortBy("featured");
  };

  // 3. دالة للإضافة مع منع الـ Refresh
  const handleAddToCart = (e, product) => {
    e.preventDefault(); // عشان الصفحة متعملش ريفريش لو الكارت جواه لينك
    addToCart(product);
  };

  if (isLoading) {
    return (
      <div className="min-h-screen bg-[#050505] flex flex-col font-sans text-white">
        <Header />
        <div className="flex-grow flex flex-col items-center justify-center gap-6">
          <div className="w-12 h-12 border-4 border-purple-500/30 border-t-purple-500 rounded-full animate-spin"></div>
          <p className="text-gray-400 text-sm tracking-widest uppercase animate-pulse">
            Loading Collection...
          </p>
        </div>
        <Footer />
      </div>
    );
  }

  if (error) {
    return (
      <div className="min-h-screen bg-[#050505] flex flex-col font-sans text-white">
        <Header />
        <div className="flex-grow flex flex-col items-center justify-center gap-4">
          <p className="text-red-400 text-lg">{error}</p>
          <button
            onClick={() => window.location.reload()}
            className="px-6 py-2 bg-purple-600 rounded-sm text-sm hover:bg-purple-500 transition-colors"
          >
            Try Again
          </button>
        </div>
        <Footer />
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-[#050505] flex flex-col font-sans text-white">
      <Header />

      <main className="flex-grow max-w-[1440px] mx-auto w-full px-6 py-16">
        <div className="text-center mb-16 flex flex-col items-center gap-4">
          <span className="text-[10px] sm:text-xs text-purple-500 tracking-[0.2em] uppercase font-semibold">
            THE COLLECTION · {filteredAndSortedProducts.length} PIECES
          </span>
          <h1 className="text-4xl sm:text-5xl lg:text-6xl font-medium tracking-tight">
            Designed for the <br />
            <em className="text-purple-500 not-italic font-serif italic">
              extraordinary.
            </em>
          </h1>
        </div>

        <button
          onClick={() => setMobileFiltersOpen(!mobileFiltersOpen)}
          className="lg:hidden flex items-center justify-center gap-2 w-full py-3 mb-6 border border-white/10 rounded-sm bg-[#111] text-sm font-medium hover:bg-white/5 transition-colors"
        >
          <SlidersHorizontal size={18} /> Filters & categories
        </button>

        <div className="flex flex-col lg:flex-row gap-12">
          <aside
            className={`w-full lg:w-64 flex-shrink-0 ${mobileFiltersOpen ? "block" : "hidden lg:block"}`}
          >
            <div className="flex justify-between items-center mb-6 border-b border-white/10 pb-4">
              <h3 className="font-semibold text-sm tracking-wide">Filters</h3>
              <button
                onClick={resetFilters}
                className="text-[11px] text-purple-400 hover:text-purple-300 transition-colors"
              >
                RESET
              </button>
            </div>

            <div className="mb-8 space-y-4">
              <h4 className="text-[11px] text-gray-500 tracking-wider font-semibold uppercase mb-4">
                Categories
              </h4>
              {categoriesList.map((catName, idx) => (
                <label
                  key={idx}
                  onClick={() => setSelectedCategory(catName)}
                  className="flex items-center justify-between group cursor-pointer"
                >
                  <div className="flex items-center gap-3">
                    <div
                      className={`w-4 h-4 rounded-full border flex items-center justify-center transition-colors ${selectedCategory === catName ? "border-purple-500" : "border-gray-500 group-hover:border-gray-300"}`}
                    >
                      {selectedCategory === catName && (
                        <div className="w-2 h-2 rounded-full bg-purple-500"></div>
                      )}
                    </div>
                    <span
                      className={`text-sm ${selectedCategory === catName ? "text-white" : "text-gray-400 group-hover:text-gray-200"}`}
                    >
                      {catName}
                    </span>
                  </div>
                  <span className="text-xs text-gray-600">
                    {catName === "All products"
                      ? products.length
                      : products.filter((p) => p.categories?.name === catName)
                          .length}
                  </span>
                </label>
              ))}
            </div>

            <div className="mb-8">
              <h4 className="text-[11px] text-gray-500 tracking-wider font-semibold uppercase mb-4">
                Price range
              </h4>
              <div className="relative">
                <input
                  type="range"
                  min="0"
                  max="1000"
                  value={maxPrice}
                  onChange={(e) => setMaxPrice(Number(e.target.value))}
                  className="w-full absolute top-0 left-0 opacity-0 cursor-pointer z-10 h-4"
                />
                <div className="h-1 bg-white/10 rounded-full mb-4 relative pointer-events-none">
                  <div
                    className="absolute top-0 left-0 h-full bg-purple-500 rounded-full transition-all duration-300"
                    style={{ width: `${(maxPrice / 1000) * 100}%` }}
                  ></div>
                  <div
                    className="absolute top-1/2 -translate-y-1/2 w-3 h-3 bg-purple-500 rounded-full border border-white shadow-[0_0_10px_rgba(147,51,234,0.8)]"
                    style={{ left: `calc(${(maxPrice / 1000) * 100}% - 6px)` }}
                  ></div>
                </div>
              </div>
              <div className="flex justify-between text-xs text-gray-500 mt-2">
                <span>$0</span>
                <span className="text-white font-medium">${maxPrice}</span>
              </div>
            </div>

            <div className="space-y-3">
              <h4 className="text-[11px] text-gray-500 tracking-wider font-semibold uppercase mb-4">
                Rating
              </h4>
              {[5, 4, 3].map((rating) => (
                <label
                  key={rating}
                  onClick={() =>
                    setMinRating(minRating === rating ? 0 : rating)
                  }
                  className="flex items-center gap-3 group cursor-pointer"
                >
                  <div
                    className={`w-4 h-4 rounded-sm border flex items-center justify-center transition-colors ${minRating === rating ? "border-purple-500 bg-purple-500/20" : "border-gray-500 group-hover:border-gray-300"}`}
                  >
                    {minRating === rating && (
                      <div className="w-2 h-2 bg-purple-500 rounded-sm"></div>
                    )}
                  </div>
                  <div className="flex items-center gap-1">
                    {[...Array(5)].map((_, i) => (
                      <Star
                        key={i}
                        size={12}
                        className={
                          i < rating
                            ? "fill-purple-500 text-purple-500"
                            : "fill-transparent text-gray-600"
                        }
                      />
                    ))}
                    <span className="text-xs text-gray-500 ml-1">& up</span>
                  </div>
                </label>
              ))}
            </div>
          </aside>

          <div className="flex-1">
            <div className="flex flex-col sm:flex-row justify-between items-center gap-4 mb-8">
              <div className="relative w-full sm:w-96">
                <Search
                  size={18}
                  className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-500"
                />
                <input
                  type="text"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder="Search the collection..."
                  className="w-full bg-[#111] border border-white/10 rounded-sm py-3 pl-12 pr-4 text-sm text-white placeholder-gray-500 focus:outline-none focus:border-purple-500/50 transition-colors"
                />
              </div>

              <div className="flex items-center justify-between w-full sm:w-auto gap-6">
                <span className="text-xs text-gray-500">
                  {filteredAndSortedProducts.length} results
                </span>
                <div className="relative">
                  <select
                    value={sortBy}
                    onChange={(e) => setSortBy(e.target.value)}
                    className="appearance-none bg-[#111] border border-white/10 text-sm text-gray-300 py-2.5 pl-4 pr-10 rounded-sm focus:outline-none focus:border-purple-500/50 cursor-pointer"
                  >
                    <option value="featured">Featured</option>
                    <option value="price-low">Price: Low to high</option>
                    <option value="price-high">Price: High to low</option>
                    <option value="newest">Newest</option>
                    <option value="rating">Rating</option>
                  </select>
                  <ChevronDown
                    size={14}
                    className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-500 pointer-events-none"
                  />
                </div>
              </div>
            </div>

            {currentProducts.length > 0 ? (
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
                {currentProducts.map((p) => (
                  <article key={p.id} className="group cursor-pointer">
                    <div
                      className={`relative aspect-[4/5] ${p.bg_color || "bg-[#111]"} rounded-xl overflow-hidden mb-4 flex items-center justify-center`}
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

                      {/* 4. ربط زرار الإضافة السريعة هنا */}
                      <button
                        onClick={(e) => handleAddToCart(e, p)}
                        className="absolute bottom-0 left-0 w-full bg-white text-black py-3 text-sm font-semibold flex items-center justify-center gap-2 translate-y-full group-hover:translate-y-0 transition-transform duration-300 hover:bg-gray-200"
                      >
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
                          <Star
                            size={12}
                            className="fill-purple-500 text-purple-500"
                          />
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
            ) : (
              <div className="flex flex-col items-center justify-center py-20 text-center bg-[#111]/30 border border-white/5 rounded-xl">
                <Search size={48} className="text-gray-700 mb-4" />
                <h3 className="text-xl font-medium text-white mb-2">
                  No products found
                </h3>
                <p className="text-gray-500 text-sm">
                  We couldn't find anything matching "{searchQuery}".
                </p>
                <button
                  onClick={resetFilters}
                  className="mt-6 px-6 py-2 border border-white/20 rounded-sm text-sm hover:bg-white/5 transition-colors"
                >
                  Clear Search & Filters
                </button>
              </div>
            )}

            {totalPages > 1 && (
              <div className="flex justify-center items-center gap-2 mt-16 border-t border-white/10 pt-8">
                <button
                  onClick={() =>
                    setCurrentPage((prev) => Math.max(prev - 1, 1))
                  }
                  disabled={currentPage === 1}
                  className="w-10 h-10 flex items-center justify-center border border-white/10 rounded-sm text-gray-500 hover:text-white hover:border-white/30 transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
                >
                  <ChevronLeft size={18} />
                </button>
                {[...Array(totalPages)].map((_, index) => (
                  <button
                    key={index}
                    onClick={() => setCurrentPage(index + 1)}
                    className={`w-10 h-10 flex items-center justify-center rounded-sm text-sm font-medium transition-colors ${currentPage === index + 1 ? "bg-purple-600 text-white" : "border border-white/10 text-gray-400 hover:text-white hover:border-white/30"}`}
                  >
                    {index + 1}
                  </button>
                ))}
                <button
                  onClick={() =>
                    setCurrentPage((prev) => Math.min(prev + 1, totalPages))
                  }
                  disabled={currentPage === totalPages}
                  className="w-10 h-10 flex items-center justify-center border border-white/10 rounded-sm text-gray-500 hover:text-white hover:border-white/30 transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
                >
                  <ChevronRight size={18} />
                </button>
              </div>
            )}
          </div>
        </div>
      </main>

      <Footer />
    </div>
  );
}
