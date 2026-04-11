import { motion, AnimatePresence } from "framer-motion";
import { SearchX, AlertCircle, RefreshCw } from "lucide-react";
import ProductCard from "./ProductCard";

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { staggerChildren: 0.06, delayChildren: 0.1 },
  },
};

const cardVariants = {
  hidden: { opacity: 0, y: 10 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { type: "spring", stiffness: 100, damping: 20 },
  },
};

const ProductSkeleton = () => (
  <div className="space-y-4">
    <div className="aspect-[3/4] bg-neutral-300 rounded-2xl animate-pulse" />
    <div className="space-y-2 px-2">
      <div className="h-3 bg-neutral-200 rounded w-2/3 animate-pulse" />
      <div className="h-3 bg-neutral-200 rounded w-1/2 animate-pulse" />
    </div>
  </div>
);

export default function ProductGrid({
  products,
  loading,
  error,
  resetFilters,
}) {
  return (
    <div className="relative min-h-[500px]">
      <AnimatePresence mode="wait">
        {loading ? (
          <motion.div
            key="loading-grid"
            variants={containerVariants}
            initial="hidden"
            animate="visible"
            exit={{ opacity: 0 }}
            className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-x-5 gap-y-12 w-full"
          >
            {[...Array(8)].map((_, i) => (
              <ProductSkeleton key={i} />
            ))}
          </motion.div>
        ) : error ? (
          <motion.div
            key="error-msg"
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0 }}
            className="flex flex-col items-center justify-center py-32 text-center w-full"
          >
            <AlertCircle size={40} className="text-red-400 mb-4" />
            <h3 className="text-lg uppercase tracking-widest font-medium">
              Unable to load collection
            </h3>
            <button
              onClick={() => window.location.reload()}
              className="mt-6 flex items-center gap-2 px-8 py-3 bg-black text-white text-[10px] uppercase tracking-widest rounded-full"
            >
              <RefreshCw size={14} /> Retry
            </button>
          </motion.div>
        ) : products.length === 0 ? (
          <motion.div
            key="empty-msg"
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0 }}
            className="flex flex-col items-center justify-center py-32 text-center w-full"
          >
            <SearchX size={48} className="text-neutral-200 mb-4" />
            <p className="text-neutral-400 text-sm uppercase tracking-widest">
              No products match your filters
            </p>
            <button
              onClick={resetFilters}
              className="mt-8 px-10 py-4 border border-neutral-200 text-[10px] uppercase tracking-widest rounded-full"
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
            layout
            className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-x-5 gap-y-12"
          >
            <AnimatePresence mode="popLayout">
              {products.map((p) => (
                <motion.div
                  key={p._id}
                  layout
                  variants={cardVariants}
                  initial="hidden"
                  animate="visible"
                  exit={{
                    opacity: 0,
                    scale: 0.8,
                    transition: { duration: 0.2 },
                  }}
                  whileHover={{ y: -6 }}
                  transition={{
                    type: "spring",
                    stiffness: 100,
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
  );
}
