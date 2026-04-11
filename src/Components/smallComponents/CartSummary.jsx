import { Link } from "react-router-dom";
import { ArrowRight } from "lucide-react";

export default function CartSummary({ subtotal, shipping, total }) {
  return (
    <div className="sticky top-28 p-8 border border-neutral-100 rounded-sm space-y-8 bg-white">
      <h2 className="text-[10px] uppercase tracking-[0.3em] font-bold text-neutral-400">
        Order Summary
      </h2>

      <div className="space-y-4 border-b border-neutral-50 pb-6">
        <div className="flex justify-between text-[11px] uppercase tracking-widest text-black">
          <span className="text-neutral-500 font-light">Subtotal</span>
          <span className="font-medium">₹{subtotal.toLocaleString()}</span>
        </div>

        <div className="flex justify-between text-[11px] uppercase tracking-widest text-black">
          <span className="text-neutral-500 font-light">Shipping</span>
          <span className="font-medium">
            {shipping ? `₹${shipping}` : "Free"}
          </span>
        </div>
      </div>

      <div className="flex justify-between text-sm uppercase tracking-[0.2em] font-bold text-black">
        <span>Total</span>
        <span>₹{total.toLocaleString()}</span>
      </div>

      <div className="flex gap-2 pt-4">
        <input
          placeholder="PROMO CODE"
          className="flex-1 bg-neutral-50 border-none rounded-sm px-4 py-3 text-[10px] uppercase tracking-widest focus:ring-1 focus:ring-neutral-200 outline-none"
        />
        <button className="px-6 py-3 border border-neutral-900 text-[10px] uppercase tracking-widest hover:bg-black hover:text-white transition-all cursor-pointer">
          Apply
        </button>
      </div>

      <Link to="/checkout" className="block">
        <button className="w-full bg-black text-white py-5 rounded-full text-[10px] uppercase tracking-[0.3em] font-bold hover:bg-neutral-800 transition-all flex items-center justify-center gap-3 group cursor-pointer">
          Proceed to Checkout
          <ArrowRight
            size={14}
            className="group-hover:translate-x-1 transition-transform"
          />
        </button>
      </Link>

      <p className="text-[9px] text-neutral-400 text-center uppercase tracking-[0.2em] font-medium italic">
        Secure checkout • Free returns within 7 days
      </p>
    </div>
  );
}
