import { useState, memo, useCallback, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { SlidersHorizontal, SearchX, AlertCircle } from "lucide-react";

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

const premiumEase = [0.16, 1, 0.3, 1];

function ProductListing({ gender, title, categories }) {
  const [selectedCategories, setSelectedCategories] = useState([]);
  const [selectedPrice, setSelectedPrice] = useState(null);
  const [showFilters, setShowFilters] = useState(false);

  const {
    products,
    loading,
    setLoading,
    error,
    currentPage,
    setCurrentPage,
    totalPages,
    total,
  } = useProducts(gender, selectedCategories, selectedPrice);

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

  // For going to the top after switching the pages
  useEffect(() => {
    window.scrollTo({
      top: 0,
      behavior: "smooth",
    });
  }, [currentPage]);

  const gridSyncKey = `${currentPage}-${products.map((p) => p._id || p.id).join(",")}`;

  return (
    <>
      <div className="max-w-7xl mx-auto px-4 pt-10 pb-20 text-black min-h-screen">
        {/* HEADER */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-12 gap-6">
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.5, ease: premiumEase }}
          >
            <h1 className="text-4xl md:text-6xl font-light tracking-tighter uppercase mb-4">
              {title}
            </h1>
            <div className="flex items-center gap-6 text-[10px] tracking-[0.2em] uppercase font-bold text-neutral-400">
              <span className="tabular-nums">{total} Items</span>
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
                exit={{
                  opacity: 0,
                  y: -12,
                  filter: "blur(4px)",
                  transition: { duration: 0.3, ease: premiumEase },
                }}
                className="grid grid-cols-2 md:grid-cols-4 gap-x-5 gap-y-12"
              >
                {[...Array(8)].map((_, i) => (
                  <ProductSkeleton key={i} />
                ))}
              </motion.div>
            ) : error ? (
              <motion.div
                key="error"
                initial={{ opacity: 0, y: 10, filter: "blur(2px)" }}
                animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
                exit={{ opacity: 0, y: -10, filter: "blur(2px)" }}
                transition={{ duration: 0.4, ease: premiumEase }}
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
                initial={{ opacity: 0, y: 15, filter: "blur(4px)" }}
                animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
                exit={{ opacity: 0, y: -15, filter: "blur(4px)" }}
                transition={{ duration: 0.4, ease: premiumEase }}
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
                key={`active-grid-${gridSyncKey}`}
                initial="hidden"
                animate={loading ? "shimmering" : "visible"}
                exit={{
                  opacity: 0,
                  y: 15,
                  filter: "blur(6px)",
                  transition: { duration: 0.3, ease: premiumEase },
                }}
                variants={{
                  hidden: { opacity: 0 },
                  visible: {
                    opacity: 1,
                    filter: "blur(0px)",
                    transition: { staggerChildren: 0.04, delayChildren: 0.01 },
                  },
                  shimmering: {
                    opacity: 0.4,
                    filter: "blur(2px)",
                    transition: { duration: 0.3, ease: premiumEase },
                  },
                }}
                className={`grid grid-cols-2 md:grid-cols-4 gap-x-5 gap-y-12 ${
                  loading ? "pointer-events-none" : ""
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
                        scale: 0.93,
                        y: 12,
                        filter: "blur(4px)",
                        transition: { duration: 0.25, ease: premiumEase },
                      }}
                      whileHover={{ y: -6 }}
                      transition={{
                        type: "spring",
                        stiffness: 140,
                        damping: 20,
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

      {/* PAGINATION */}
      {totalPages > 1 && (
        <div className="flex items-center justify-center gap-3 my-10 flex-wrap">
          <button
            disabled={currentPage === 1}
            onClick={() => setCurrentPage((prev) => prev - 1)}
            className="px-5 py-2 border border-neutral-200 rounded-full text-[10px] uppercase tracking-[0.2em] disabled:opacity-40 disabled:cursor-not-allowed hover:border-black transition-all"
          >
            Prev
          </button>

          {[...Array(totalPages)].map((_, index) => (
            <button
              key={index}
              onClick={() => setCurrentPage(index + 1)}
              className={`w-10 h-10 rounded-full text-[10px] font-medium transition-all ${
                currentPage === index + 1
                  ? "bg-black text-white"
                  : "border border-neutral-200 text-neutral-500 hover:border-black"
              }`}
            >
              {index + 1}
            </button>
          ))}

          <button
            disabled={currentPage === totalPages}
            onClick={() => setCurrentPage((prev) => prev + 1)}
            className="px-5 py-2 border border-neutral-200 rounded-full text-[10px] uppercase tracking-[0.2em] disabled:opacity-40 disabled:cursor-not-allowed hover:border-black transition-all"
          >
            Next
          </button>
        </div>
      )}
      <Footer />
    </>
  );
}

export default memo(ProductListing);
