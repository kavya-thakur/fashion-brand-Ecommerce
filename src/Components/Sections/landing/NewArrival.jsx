import React, { memo } from "react";
import { motion, AnimatePresence } from "framer-motion";
import ProductCard from "../../smallComponents/ProductCard";
import TextReveal from "../../smallComponents/Textsplit";
import { useNewArrivals } from "../../../hooks/useNewArrivals";

const containerVariants = {
  hidden: {},
  visible: {
    transition: {
      staggerChildren: 0.1,
      delayChildren: 0.15,
    },
  },
};

const itemVariants = {
  hidden: { opacity: 0, y: 50 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.9, ease: "easeOut" },
  },
};

const NewArrival = () => {
  const { products, loading } = useNewArrivals();

  return (
    <div className="max-w-7xl mx-auto px-4 py-10">
      <div className="flex justify-between items-center py-10">
        <TextReveal
          text="READY TO WEAR"
          className="font-semibold tracking-tighter text-3xl md:text-5xl"
        />
      </div>

      <AnimatePresence mode="wait">
        {loading ? (
          <motion.div
            key="skeleton"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.3 }}
            className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-8"
          >
            {[...Array(8)].map((_, i) => (
              <div
                key={i}
                className="rounded-2xl border border-gray-200/60 bg-white/60 p-3 space-y-4"
              >
                <div className="w-full h-64 rounded-xl skeleton shimmer" />
                <div className="space-y-2 px-1">
                  <div className="h-4 w-3/4 skeleton shimmer" />
                  <div className="h-4 w-1/2 skeleton shimmer" />
                </div>
              </div>
            ))}
          </motion.div>
        ) : (
          <motion.div
            key="products"
            variants={containerVariants}
            initial="hidden"
            animate="visible"
            className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-8"
          >
            {products.map((p) =>
              p?._id ? (
                <motion.div key={p._id} variants={itemVariants}>
                  <ProductCard {...p} />
                </motion.div>
              ) : null,
            )}
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};

export default memo(NewArrival);
