import { useState, memo, useCallback } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  SlidersHorizontal,
  SearchX,
  AlertCircle,
  RefreshCw,
} from "lucide-react";

import ProductCard from "../Components/smallComponents/ProductCard";
import Footer from "../Components/Sections/landing/Footer";
import MobileFilterDrawer from "../Components/Sections/MobileFilterDrawer";
import { ProductSkeleton } from "../Components/smallComponents/skeletons/ProductSkeleton";

import { useProducts } from "../hooks/useProducts";
import {
  PRICE_RANGES,
  containerVariants,
  cardVariants,
} from "../utils/productListing";

function ProductListing({ gender, title, categories }) {
  const [selectedCategories, setSelectedCategories] = useState([]);
  const [selectedPrice, setSelectedPrice] = useState(null);
  const [showFilters, setShowFilters] = useState(false);

  const { products, loading, setLoading, error } = useProducts(
    gender,
    selectedCategories,
    selectedPrice,
  );

  const handleCategory = useCallback(
    (category) => {
      const normalized = category.toLowerCase();
      setLoading(true);
      setSelectedCategories((prev) =>
        prev.includes(normalized)
          ? prev.filter((c) => c !== normalized)
          : [...prev, normalized],
      );
    },
    [setLoading],
  );

  const resetFilters = () => {
    setLoading(true);
    setSelectedCategories([]);
    setSelectedPrice(null);
  };

  return (
    <>
      <div className="max-w-7xl mx-auto px-4 pt-10 pb-20 text-black min-h-screen">
        {/* HEADER */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-12 gap-6">
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
          >
            <h1 className="text-4xl md:text-6xl font-light tracking-tighter uppercase mb-4">
              {title}
            </h1>
            <div className="flex items-center gap-6 text-[10px] tracking-[0.2em] uppercase font-bold text-neutral-400">
              <span className="tabular-nums">
                {products?.length || 0} Items
              </span>
              {(selectedCategories.length > 0 || selectedPrice) && (
                <button
                  onClick={resetFilters}
                  className="text-black underline cursor-pointer hover:text-red-500 transition-colors"
                >
                  Reset
                </button>
              )}
            </div>
          </motion.div>
          {/* PRICE RANGE */}
          <div className="hidden md:flex gap-2">
            {PRICE_RANGES.map((range) => (
              <button
                key={range.label}
                onClick={() => {
                  setLoading(true);
                  setSelectedPrice(
                    selectedPrice?.label === range.label ? null : range,
                  );
                }}
                className={`px-5 py-2 rounded-full text-[10px] uppercase tracking-widest border transition-all cursor-pointer ${
                  selectedPrice?.label === range.label
                    ? "bg-black text-white border-black"
                    : "border-neutral-200 text-neutral-400 hover:border-black"
                }`}
              >
                {range.label}
              </button>
            ))}
          </div>
        </div>

        {/* CATEGORY NAV */}
        <div className="hidden md:flex gap-3 mb-16 overflow-x-auto no-scrollbar pb-4 border-b border-neutral-100">
          {categories.map((c) => (
            <button
              key={c}
              onClick={() => handleCategory(c)}
              className={`px-8 py-2.5 rounded-full text-[11px] uppercase tracking-widest transition-all cursor-pointer whitespace-nowrap ${
                selectedCategories.includes(c.toLowerCase())
                  ? "bg-black text-white"
                  : "bg-neutral-50 text-neutral-500 hover:bg-neutral-100"
              }`}
            >
              {c}
            </button>
          ))}
        </div>

        {/* GRID DISPLAY */}

        <div className="relative min-h-[500px]">
          <AnimatePresence mode="popLayout">
            {loading && products.length === 0 ? (
              <motion.div
                key="initial-loading"
                variants={containerVariants}
                initial="hidden"
                animate="visible"
                exit={{ opacity: 0 }}
                className="grid grid-cols-2 md:grid-cols-4 gap-x-5 gap-y-12"
              >
                {[...Array(8)].map((_, i) => (
                  <ProductSkeleton key={i} />
                ))}
              </motion.div>
            ) : error ? (
              <motion.div
                key="error"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                className="flex flex-col items-center py-32 text-center"
              >
                <AlertCircle size={40} className="text-red-400 mb-4" />
                <button
                  onClick={() => window.location.reload()}
                  className="uppercase tracking-widest text-[10px] underline"
                >
                  Retry
                </button>
              </motion.div>
            ) : products.length === 0 ? (
              <motion.div
                key="empty"
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0 }}
                className="flex flex-col items-center py-40 text-center w-full"
              >
                <SearchX
                  size={48}
                  strokeWidth={1}
                  className="text-neutral-200 mb-4"
                />
                <p className="text-neutral-400 text-[10px] uppercase tracking-widest mb-6">
                  No products found
                </p>
                <button
                  onClick={resetFilters}
                  className="px-8 py-3 border border-neutral-200 rounded-full text-[10px] uppercase tracking-widest hover:border-black transition-colors"
                >
                  Clear Filters
                </button>
              </motion.div>
            ) : (
              <motion.div
                key="active-grid"
                variants={containerVariants}
                initial="hidden"
                animate="visible"
                exit={{ opacity: 0 }}
                className={`grid grid-cols-2 md:grid-cols-4 gap-x-5 gap-y-12 transition-all duration-500 ease-in-out ${
                  loading
                    ? "opacity-50 blur-[2px] grayscale-[0.5] pointer-events-none"
                    : "opacity-100 blur-0 grayscale-0"
                }`}
              >
                <AnimatePresence mode="popLayout">
                  {products.map((p) => (
                    <motion.div
                      key={p._id || p.id}
                      layout
                      variants={cardVariants}
                      initial="hidden"
                      animate="visible"
                      exit={{
                        opacity: 0,
                        scale: 0.9,
                        transition: { duration: 0.2 },
                      }}
                      whileHover={{ y: -4 }}
                      transition={{
                        type: "spring",
                        stiffness: 120,
                        damping: 18,
                      }}
                    >
                      <ProductCard {...p} />
                    </motion.div>
                  ))}
                </AnimatePresence>
              </motion.div>
            )}
          </AnimatePresence>
        </div>

        {/* MOBILE TRIGGER */}
        <div className="fixed bottom-10 left-1/2 -translate-x-1/2 md:hidden z-50">
          <motion.button
            whileTap={{ scale: 0.9 }}
            onClick={() => setShowFilters(true)}
            className="flex items-center gap-3 bg-black text-white px-10 py-4 rounded-full shadow-2xl"
          >
            <SlidersHorizontal size={16} />
            <span className="text-[10px] uppercase tracking-widest font-bold">
              Filter
            </span>
          </motion.button>
        </div>
        {/* MOBILE DRAWER */}
        <MobileFilterDrawer
          isOpen={showFilters}
          onClose={() => setShowFilters(false)}
          categories={categories}
          selectedCategories={selectedCategories}
          handleCategory={handleCategory}
          selectedPrice={selectedPrice}
          setSelectedPrice={setSelectedPrice}
          setLoading={setLoading}
        />
      </div>
      <Footer />
    </>
  );
}

export default memo(ProductListing);
