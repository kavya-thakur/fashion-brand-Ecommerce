import { motion, AnimatePresence } from "framer-motion";
import { useState, useEffect } from "react";
import CartItem from "../Components/smallComponents/CartItem";
import CartSummary from "../Components/smallComponents/CartSummary";
import { useCart } from "../Context/CartContext";

function CartPage() {
  const { cart } = useCart();
  const [loading, setLoading] = useState(true);

  const subtotal = cart.reduce(
    (sum, i) => sum + i.product.price * i.quantity,
    0,
  );

  const shipping = subtotal > 0 ? 49 : 0;
  const total = subtotal + shipping;

  useEffect(() => {
    const timer = setTimeout(() => setLoading(false), 800);
    return () => clearTimeout(timer);
  }, []);

  return (
    <div className="max-w-7xl mx-auto px-6 pt-5 pb-20 min-h-[80vh] font-sans">
      {/* HEADER */}
      <motion.h1
        initial={{ opacity: 0, x: -20 }}
        animate={{ opacity: 1, x: 0 }}
        className="text-4xl md:text-6xl font-light tracking-tighter uppercase mb-12 text-black"
      >
        Shopping Bag
      </motion.h1>

      <AnimatePresence mode="wait">
        {loading ? (
          <motion.div key="loader" exit={{ opacity: 0 }}>
            <div className="py-40 text-center uppercase tracking-widest animate-pulse">
              Loading...
            </div>
          </motion.div>
        ) : cart.length === 0 ? (
          <motion.div
            key="empty"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="flex flex-col items-center justify-center py-20 text-center"
          >
            <div className="w-64 h-80 bg-neutral-50 rounded-sm mb-8 overflow-hidden relative">
              <img
                src="./empty.png"
                className="w-full h-full object-cover grayscale opacity-60"
                alt="empty cart"
              />
            </div>

            <h3 className="text-xl md:text-2xl font-light uppercase tracking-widest text-black">
              Your bag is empty
            </h3>
            <button>
              
            </button>
          </motion.div>
        ) : (
          /* MAIN GRID */
          <motion.div
            key="content"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="grid grid-cols-1 lg:grid-cols-3 gap-12 lg:gap-20"
          >
            {/* LEFT */}
            <div className="lg:col-span-2 space-y-10">
              <AnimatePresence mode="popLayout">
                {cart.map((item) => (
                  <CartItem key={item.product._id || id} item={item} />
                ))}
              </AnimatePresence>
            </div>

            {/* RIGHT */}
            <div className="lg:col-span-1">
              <CartSummary
                subtotal={subtotal}
                shipping={shipping}
                total={total}
              />
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

export default CartPage;
