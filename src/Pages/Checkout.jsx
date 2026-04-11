import { motion, AnimatePresence } from "framer-motion";
import { useCart } from "../Context/CartContext";
import Ordersummary from "../Components/smallComponents/Ordersummary";
import { Loader2, ArrowRight } from "lucide-react";
import { CheckoutSkeleton } from "../Components/smallComponents/skeletons/CheckoutSkeleton";
import { useCheckout } from "../hooks/useCheckout";

export default function Checkout() {
  const { cart } = useCart();

  const {
    isInitialLoading,
    saveAddress,
    setSaveAddress,
    email,
    setEmail,
    phone,
    setPhone,
    first,
    setFirst,
    last,
    setLast,
    street,
    setStreet,
    city,
    setCity,
    zip,
    setZip,
    errors,
    loading,
    msg,
    handleSubmit,
  } = useCheckout(cart);

  const inputClass =
    "w-full border-b border-neutral-200 py-3 text-sm outline-none focus:border-black transition-colors bg-transparent placeholder:text-neutral-300 placeholder:uppercase placeholder:tracking-widest placeholder:text-[10px]";

  const errorStyle =
    "text-[9px] uppercase tracking-widest text-red-500 mt-1 block";

  return (
    <div className="max-w-7xl mx-auto px-6 pt-8 pb-20 font-sans text-black min-h-screen">
      <motion.h1
        initial={{ opacity: 0, x: -20 }}
        animate={{ opacity: 1, x: 0 }}
        className="text-4xl md:text-6xl font-light tracking-tighter uppercase mb-16"
      >
        Checkout
      </motion.h1>

      <AnimatePresence mode="wait">
        {isInitialLoading ? (
          <motion.div
            key="skeleton"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="grid lg:grid-cols-2 gap-16 lg:gap-24"
          >
            <CheckoutSkeleton />
            <div className="hidden lg:block h-[400px] bg-neutral-50 rounded-sm animate-pulse" />
          </motion.div>
        ) : (
          <motion.div
            key="content"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="grid lg:grid-cols-2 gap-16 lg:gap-24 items-start"
          >
            {/* FORM */}
            <form
              onSubmit={handleSubmit}
              id="checkout-form"
              className="space-y-16"
            >
              {/* CONTACT */}
              <section className="space-y-8">
                <h2 className="text-[10px] uppercase tracking-[0.3em] font-bold text-neutral-400">
                  01. Contact
                </h2>
                <div className="space-y-6">
                  <div>
                    <input
                      placeholder="Email"
                      className={inputClass}
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                    />
                    {errors.email && (
                      <span className={errorStyle}>{errors.email}</span>
                    )}
                  </div>

                  <div>
                    <input
                      placeholder="Phone"
                      className={inputClass}
                      value={phone}
                      onChange={(e) => setPhone(e.target.value)}
                    />
                    {errors.phone && (
                      <span className={errorStyle}>{errors.phone}</span>
                    )}
                  </div>
                </div>
              </section>

              {/* SHIPPING */}
              <section className="space-y-8">
                <h2 className="text-[10px] uppercase tracking-[0.3em] font-bold text-neutral-400">
                  02. Shipping
                </h2>

                <div className="space-y-6">
                  <div className="grid grid-cols-2 gap-8">
                    <div>
                      <input
                        placeholder="First Name"
                        className={inputClass}
                        value={first}
                        onChange={(e) => setFirst(e.target.value)}
                      />
                      {errors.first && (
                        <span className={errorStyle}>{errors.first}</span>
                      )}
                    </div>

                    <input
                      placeholder="Last Name"
                      className={inputClass}
                      value={last}
                      onChange={(e) => setLast(e.target.value)}
                    />
                  </div>

                  <div>
                    <input
                      placeholder="Street Address"
                      className={inputClass}
                      value={street}
                      onChange={(e) => setStreet(e.target.value)}
                    />
                    {errors.street && (
                      <span className={errorStyle}>{errors.street}</span>
                    )}
                  </div>

                  <div className="grid grid-cols-3 gap-8">
                    <div className="col-span-2">
                      <input
                        placeholder="City"
                        className={inputClass}
                        value={city}
                        onChange={(e) => setCity(e.target.value)}
                      />
                      {errors.city && (
                        <span className={errorStyle}>{errors.city}</span>
                      )}
                    </div>

                    <div>
                      <input
                        placeholder="Zip"
                        className={inputClass}
                        value={zip}
                        onChange={(e) => setZip(e.target.value)}
                      />
                      {errors.zip && (
                        <span className={errorStyle}>{errors.zip}</span>
                      )}
                    </div>
                  </div>

                  {/* SAVE ADDRESS */}
                  <div
                    onClick={() => setSaveAddress(!saveAddress)}
                    className="flex items-center gap-3 pt-6 cursor-pointer group select-none"
                  >
                    <div
                      className={`w-4 h-4 border border-black flex items-center justify-center transition-all ${
                        saveAddress ? "bg-black" : "bg-transparent"
                      }`}
                    >
                      {saveAddress && (
                        <motion.div
                          initial={{ scale: 0 }}
                          animate={{ scale: 1 }}
                          className="w-1.5 h-1.5 bg-white rounded-full"
                        />
                      )}
                    </div>

                    <span className="text-[10px] uppercase tracking-[0.2em] text-neutral-500 group-hover:text-black transition-colors">
                      Save address to my profile
                    </span>
                  </div>
                </div>
              </section>
            </form>

            {/* SUMMARY */}
            <div className="space-y-10 lg:sticky lg:top-24">
              <Ordersummary />

              <button
                type="submit"
                form="checkout-form"
                disabled={loading}
                className={`w-full py-5 rounded-full text-[10px] uppercase tracking-[0.3em] font-bold transition-all flex items-center justify-center gap-3 ${
                  loading
                    ? "bg-neutral-100 text-neutral-400 cursor-not-allowed"
                    : "bg-black text-white hover:bg-neutral-800 cursor-pointer"
                }`}
              >
                <AnimatePresence mode="wait">
                  {loading ? (
                    <motion.div key="l" className="flex items-center gap-3">
                      <Loader2 className="w-4 h-4 animate-spin" />
                      <span>Securing payment...</span>
                    </motion.div>
                  ) : (
                    <div className="flex items-center gap-2">
                      Proceed to Payment <ArrowRight size={14} />
                    </div>
                  )}
                </AnimatePresence>
              </button>

              {msg && (
                <p className="text-[10px] text-red-500 uppercase text-center tracking-widest">
                  {msg}
                </p>
              )}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
