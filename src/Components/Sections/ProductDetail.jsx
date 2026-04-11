import { useNavigate, useParams } from "react-router-dom";
import { useState } from "react";
import {
  ArrowLeft,
  Box,
  RotateCcw,
  ShieldCheck,
  ShoppingCart,
  Truck,
  Star,
} from "lucide-react";
import { motion } from "framer-motion";
import { useProduct } from "../../hooks/useProduct";
import { useAddToCart } from "../../hooks/useAddToCart";
import Footer from "./landing/Footer";

export default function ProductDetail() {
  const { id } = useParams();
  const navigate = useNavigate();
  const { product, loading } = useProduct(id);
  const { addToCart, adding } = useAddToCart();
  const [selectedSize, setSelectedSize] = useState("M");

  if (loading) return <ProductSkeleton />;

  if (!product)
    return (
      <div className="flex flex-col items-center justify-center min-h-[60vh] uppercase tracking-tighter">
        <h2 className="text-2xl font-light">Product not found</h2>
        <button
          onClick={() => navigate("/")}
          className="mt-4 underline text-sm"
        >
          Return Home
        </button>
      </div>
    );

  return (
    <div className="bg-white">
      <main className="max-w-7xl mx-auto px-6 pt-8 pb-24 text-neutral-900">
        {/* Navigation */}
        <motion.button
          initial={{ opacity: 0, x: -10 }}
          animate={{ opacity: 1, x: 0 }}
          onClick={() => navigate(-1)}
          className="group inline-flex items-center gap-2 mb-8 text-[11px] uppercase tracking-[0.2em] font-medium text-neutral-500 hover:text-black transition-colors"
        >
          <ArrowLeft
            size={14}
            className="group-hover:-translate-x-1 transition-transform"
          />
          Back to Collection
        </motion.button>

        <div className="grid md:grid-cols-2 lg:grid-cols-12 gap-12 xl:gap-24">
          {/* IMAGE SECTION - Sticky on Desktop */}
          <div className="lg:col-span-7">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              className="aspect-[4/5] bg-neutral-100 overflow-hidden sticky top-8"
            >
              <img
                src={product.image}
                alt={product.title}
                className="w-full h-full object-cover hover:scale-105 transition-transform duration-700 ease-out"
              />
            </motion.div>
          </div>

          {/* CONTENT SECTION */}
          <div className="lg:col-span-5 flex flex-col ">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.1 }}
            >
              <span className="text-sm lg:text-base uppercase tracking-[0.3em] text-neutral-400 font-semibold">
                {product.category}
              </span>

              <h1 className="text-4xl md:text-5xl font-light tracking-tight mt-3 mb-4 leading-tight uppercase">
                {product.title}
              </h1>

              <div className="flex items-center gap-4 mb-8">
                <p className="text-2xl font-medium tracking-tight text-neutral-900">
                  ₹{Number(product.price).toLocaleString()}
                </p>
                <div className="h-4 w-[1px] bg-neutral-200" />
                <div className="flex items-center text-neutral-400">
                  <Star
                    size={12}
                    fill="currentColor"
                    className="text-yellow-500 mr-1"
                  />
                  <span className="text-xs font-medium text-neutral-600">
                    {Number(product.rating).toLocaleString()}
                  </span>
                </div>
              </div>
            </motion.div>

            <p className="text-neutral-500 leading-relaxed font-light mb-10 border-b border-neutral-100 pb-10">
              {product.description}
            </p>

            {/* SIZE SELECTION */}
            <div className="mb-8">
              <div className="flex justify-between items-end mb-4">
                <label className="text-[11px] uppercase tracking-widest font-bold">
                  Select Size
                </label>
                <button className="text-[10px] uppercase underline text-neutral-400 hover:text-black">
                  Size Guide
                </button>
              </div>
              <div className="grid grid-cols-4 gap-3">
                {["S", "M", "L", "XL"].map((s) => (
                  <button
                    key={s}
                    onClick={() => setSelectedSize(s)}
                    className={`py-4 text-xs font-medium border transition-all duration-300 ${
                      selectedSize === s
                        ? "bg-black border-black text-white shadow-lg"
                        : "bg-white border-neutral-200 text-neutral-500 hover:border-black"
                    }`}
                  >
                    {s}
                  </button>
                ))}
              </div>
            </div>

            {/* ADD TO CART ACTION */}
            <div className="flex flex-col gap-4">
              <motion.button
                whileTap={{ scale: 0.98 }}
                onClick={() =>
                  addToCart({
                    productId: product._id,
                    quantity: 1,
                    size: selectedSize,
                  })
                }
                disabled={adding}
                className="w-full bg-black text-white py-6 text-xs uppercase tracking-[0.2em] font-bold flex items-center justify-center gap-3 hover:bg-neutral-800 transition-colors disabled:bg-neutral-400"
              >
                {adding ? (
                  "Adding..."
                ) : (
                  <>
                    <ShoppingCart size={16} />
                    Add to Bag
                  </>
                )}
              </motion.button>
            </div>

            {/* VALUE PROPOSITION GRID */}
            <div className="grid grid-cols-2 gap-px bg-neutral-100 border border-neutral-100 mt-12 overflow-hidden rounded-sm">
              {[
                {
                  icon: <Truck size={18} strokeWidth={1.5} />,
                  label: "Express Delivery",
                  sub: "2-3 business days",
                },
                {
                  icon: <RotateCcw size={18} strokeWidth={1.5} />,
                  label: "Easy Returns",
                  sub: "30-day window",
                },
                {
                  icon: <ShieldCheck size={18} strokeWidth={1.5} />,
                  label: "Authentic",
                  sub: "100% Certified",
                },
                {
                  icon: <Box size={18} strokeWidth={1.5} />,
                  label: "Luxury Box",
                  sub: "Premium Unboxing",
                },
              ].map((s, i) => (
                <div key={i} className="flex flex-col gap-2 p-5 bg-white">
                  <div className="text-neutral-900">{s.icon}</div>
                  <div>
                    <p className="text-[11px] font-bold uppercase tracking-wider">
                      {s.label}
                    </p>
                    <p className="text-[10px] text-neutral-400">{s.sub}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </main>
      <Footer />
    </div>
  );
}

// Refined Skeleton Loader
function ProductSkeleton() {
  return (
    <div className="max-w-7xl mx-auto px-6 py-20 grid lg:grid-cols-2 gap-20">
      <div className="aspect-[4/5] bg-neutral-100 animate-pulse rounded-sm" />
      <div className="space-y-8 py-4">
        <div className="space-y-4">
          <div className="h-3 w-20 bg-neutral-100 animate-pulse" />
          <div className="h-12 w-3/4 bg-neutral-100 animate-pulse" />
          <div className="h-8 w-32 bg-neutral-100 animate-pulse" />
        </div>
        <div className="h-32 w-full bg-neutral-50 animate-pulse" />
        <div className="grid grid-cols-4 gap-4">
          {[1, 2, 3, 4].map((i) => (
            <div key={i} className="h-12 bg-neutral-100 animate-pulse" />
          ))}
        </div>
        <div className="h-16 bg-neutral-200 animate-pulse" />
      </div>
    </div>
  );
}
