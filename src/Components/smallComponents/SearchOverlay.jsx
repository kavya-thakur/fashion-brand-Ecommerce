import { useEffect, useState } from "react";
import { createPortal } from "react-dom";
import { X, Search as SearchIcon } from "lucide-react";

import { Link } from "react-router-dom";
import { motion, AnimatePresence } from "framer-motion";
import API from "../../services/api";

const containerVariants = {
  hidden: { opacity: 0 },
  visible: { opacity: 1, transition: { staggerChildren: 0.04 } },
};

const itemVariants = {
  hidden: { opacity: 0, y: 15 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { type: "spring", stiffness: 120, damping: 20 },
  },
};

export default function SearchOverlay({ onClose }) {
  const [query, setQuery] = useState("");
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    const delay = setTimeout(async () => {
      if (!query.trim()) {
        setProducts([]);
        return;
      }

      try {
        setLoading(true);

        const { data } = await API.get(`/api/products/search`, {
          params: { q: query },
        });

        setProducts(data.products || []);
      } catch (err) {
        console.error("Search fetch failed", err);
      } finally {
        setLoading(false);
      }
    }, 300);

    return () => clearTimeout(delay);
  }, [query]);

  // LOCK SCROLL (same as yours)
  useEffect(() => {
    document.body.style.overflow = "hidden";
    return () => {
      document.body.style.overflow = "unset";
    };
  }, []);

  return createPortal(
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="fixed inset-0 bg-white z-[10000] flex flex-col text-black"
    >
      {/* SEARCH HEADER */}
      <div className="w-full border-b border-neutral-100 bg-white sticky top-0 z-[10001]">
        <div className="max-w-7xl mx-auto px-4 md:px-6 py-4 md:py-6 flex items-center gap-4">
          <SearchIcon size={20} className="text-neutral-900" />

          <input
            autoFocus
            placeholder="SEARCH CLOTHES HERE..."
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            className="flex-1 text-lg md:text-2xl outline-none bg-transparent font-normal tracking-tight text-black placeholder:text-neutral-300 uppercase"
          />

          <button
            className="p-1 hover:bg-neutral-100 rounded-full transition-colors cursor-pointer"
            onClick={onClose}
          >
            <X size={28} strokeWidth={1.2} className="text-black" />
          </button>
        </div>
      </div>

      {/* RESULTS AREA */}
      <div className="flex-1 overflow-y-auto bg-white">
        <div className="max-w-7xl mx-auto px-4 md:px-6 py-10">
          <AnimatePresence mode="wait">
            {query && (
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                className="mb-8 flex justify-between items-end border-b border-neutral-50 pb-2"
              >
                <h2 className="text-[10px] uppercase tracking-[0.2em] text-neutral-400 font-bold">
                  Results ({products.length})
                </h2>
              </motion.div>
            )}
          </AnimatePresence>

          {/* LOADING STATE (NO DESIGN CHANGE) */}
          {loading && (
            <div className="text-center py-10 text-neutral-400 text-xs uppercase tracking-widest">
              Searching...
            </div>
          )}

          {/* PRODUCT GRID */}
          <motion.div
            variants={containerVariants}
            initial="hidden"
            animate="visible"
            className="grid grid-cols-3 sm:grid-cols-4 lg:grid-cols-6 gap-x-3 gap-y-8 md:gap-x-6 md:gap-y-12"
          >
            <AnimatePresence>
              {products.map((p) => (
                <motion.div
                  key={p._id}
                  variants={itemVariants}
                  layout
                  whileHover={{ y: -5 }}
                >
                  <Link
                    to={`/product/${p._id}`}
                    onClick={onClose}
                    className="group flex flex-col h-full cursor-pointer"
                  >
                    <div className="aspect-[3/4] overflow-hidden bg-neutral-50 mb-3 rounded-sm">
                      <img
                        src={p.image}
                        alt={p.title}
                        className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                      />
                    </div>

                    <div className="space-y-1">
                      <h3 className="text-[10px] md:text-[11px] leading-tight uppercase tracking-widest font-semibold text-neutral-900 line-clamp-2">
                        {p.title}
                      </h3>

                      <p className="text-[10px] md:text-[12px] text-neutral-500 font-light">
                        ₹{Number(p.price).toLocaleString()}
                      </p>
                    </div>
                  </Link>
                </motion.div>
              ))}
            </AnimatePresence>
          </motion.div>

          {/* EMPTY STATE */}
          {query && !loading && products.length === 0 && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              className="text-center py-20"
            >
              <p className="text-neutral-400 font-light text-xs tracking-[0.2em] uppercase">
                No matching items found
              </p>
            </motion.div>
          )}
        </div>
      </div>
    </motion.div>,
    document.body,
  );
}
