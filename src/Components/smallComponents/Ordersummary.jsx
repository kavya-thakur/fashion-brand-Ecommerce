import { motion } from "framer-motion";
import React from "react";
import { useCart } from "../../Context/CartContext";

const Ordersummary = () => {
  const { cart } = useCart();

  const subtotal = cart.reduce((s, i) => s + i.product.price * i.quantity, 0);

  const shipping = subtotal > 1500 ? 0 : subtotal > 0 ? 49 : 0;
  const total = subtotal + shipping;

  return (
    <motion.div
      initial={{ opacity: 0, x: 20 }}
      animate={{ opacity: 1, x: 0 }}
      transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
      className="bg-white border border-neutral-100 rounded-sm p-6 md:p-8 h-fit space-y-8 sticky top-24"
    >
      <h3 className="text-xs uppercase tracking-[0.3em] font-bold text-neutral-900 border-b border-neutral-50 pb-4">
        Order Summary
      </h3>

      {/* ITEM MINI-LIST */}
      <div className="space-y-6 max-h-[300px] overflow-y-auto custom-scrollbar pr-2">
        {cart.map((item) => (
          <div key={item.product?._id} className="flex gap-4 items-center py-2">
            <div className="relative">
              <img
                src={item.product.image}
                className="w-16 h-20 rounded-sm object-cover bg-neutral-50"
              />
              <span className="absolute -top-2 -right-2 bg-black text-white text-[9px] w-5 h-5 flex items-center justify-center rounded-full border border-white">
                {item.quantity}
              </span>
            </div>

            <div className="flex-1 space-y-1">
              <p className="text-[11px] uppercase tracking-wider font-semibold line-clamp-1">
                {item.product.title}
              </p>

              <p className="text-[10px] text-neutral-400 uppercase tracking-widest font-light">
                Size: — {/* keeping your UI same */}
              </p>
            </div>

            <span className="text-[11px] font-medium">
              ₹{(item.product.price * item.quantity).toLocaleString()}{" "}
            </span>
          </div>
        ))}
      </div>

      {/* CALCULATIONS */}
      <div className="pt-2 space-y-4 border-t border-neutral-50">
        <div className="flex justify-between text-[11px] uppercase tracking-widest">
          <span className="text-neutral-500 font-light">Subtotal</span>
          <span className="font-medium">₹{subtotal.toLocaleString()}</span>
        </div>

        <div className="flex justify-between text-[11px] uppercase tracking-widest">
          <span className="text-neutral-500 font-light">
            Estimated Shipping
          </span>
          <span className="font-medium">
            {shipping ? `₹${shipping}` : "Complimentary"}
          </span>
        </div>

        <div className="flex justify-between text-sm uppercase tracking-[0.2em] font-bold pt-4 border-t border-neutral-900">
          <span>Total</span>
          <span>₹{total.toLocaleString()}</span>
        </div>
      </div>

      <div className="pt-4 flex flex-col items-center gap-3">
        <div className="flex items-center gap-2 text-neutral-400">
          <svg
            className="w-3 h-3"
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth="1.5"
              d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z"
            />
          </svg>

          <p className="text-[9px] uppercase tracking-[0.2em] font-medium italic">
            Secure Encrypted Checkout
          </p>
        </div>
      </div>
    </motion.div>
  );
};

export default Ordersummary;
