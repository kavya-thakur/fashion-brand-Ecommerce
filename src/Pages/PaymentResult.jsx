import { useEffect, useState, useRef } from "react";
import { useSearchParams, Link } from "react-router-dom";
import { motion, AnimatePresence } from "framer-motion";
import { CheckCircle2, XCircle, Loader2 } from "lucide-react";
import { useCart } from "../Context/CartContext";
import API from "../services/api";

export default function PaymentResult() {
  const { dispatch } = useCart();
  const [params] = useSearchParams();
  const orderId = params.get("order_id");

  const [status, setStatus] = useState("checking");

  const statusRef = useRef("checking");
  const pollIntervalRef = useRef(null);
  const hasClearedRef = useRef(false);

  useEffect(() => {
    if (!orderId) {
      setStatus("failed");
      return;
    }

    const stopPolling = () => {
      if (pollIntervalRef.current) {
        clearInterval(pollIntervalRef.current);
        pollIntervalRef.current = null;
      }
    };

    const checkPayment = async () => {
      try {
        const res = await API.get(`/api/payment/verify/${orderId}`);
        const currentStatus = res.data.status?.toLowerCase();

        if (currentStatus === "paid") {
          setStatus("success");
          statusRef.current = "success";
          stopPolling();
        } else if (currentStatus === "failed") {
          setStatus("failed");
          statusRef.current = "failed";
          stopPolling();
        } else {
          setStatus("checking");
          statusRef.current = "checking";
        }
      } catch (err) {
        console.error("Polling error:", err);
        setStatus("failed");
        stopPolling();
      }
    };

    // initial check
    checkPayment();

    // polling
    pollIntervalRef.current = setInterval(checkPayment, 4000);

    // safety timeout (60s)
    const safetyTimeout = setTimeout(() => {
      if (statusRef.current === "checking") {
        stopPolling();
        setStatus("failed");
      }
    }, 60000);

    return () => {
      stopPolling();
      clearTimeout(safetyTimeout);
    };
  }, [orderId]);

  // ✅ Clear cart ONLY after success (backend first)
  useEffect(() => {
    if (status === "success" && !hasClearedRef.current) {
      hasClearedRef.current = true;

      const clearCart = async () => {
        try {
          await API.delete("/api/cart/clear"); // 🔥 backend first
          dispatch({ type: "CLEAR" }); // 🔥 then frontend
        } catch (err) {
          console.error("Cart clear failed:", err);
        }
      };

      clearCart();
    }
  }, [status, dispatch]);

  return (
    <div className="min-h-[80vh] flex items-center justify-center bg-white px-6">
      <AnimatePresence mode="wait">
        {/* 🔄 Checking */}
        {status === "checking" && (
          <motion.div
            key="checking"
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 1.1 }}
            className="text-center space-y-6"
          >
            <Loader2
              className="w-12 h-12 animate-spin mx-auto text-neutral-300"
              strokeWidth={1}
            />
            <div className="space-y-2">
              <h2 className="text-xs uppercase tracking-[0.3em] font-bold">
                Verifying Payment
              </h2>
              <p className="text-[10px] text-neutral-400 uppercase tracking-widest">
                Please do not refresh or close this window
              </p>
            </div>
          </motion.div>
        )}

        {/* ✅ Success */}
        {status === "success" && (
          <motion.div
            key="success"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-center space-y-8 max-w-md"
          >
            <div className="flex justify-center">
              <div className="w-20 h-20 bg-neutral-900 rounded-full flex items-center justify-center">
                <CheckCircle2
                  className="w-10 h-10 text-white"
                  strokeWidth={1.5}
                />
              </div>
            </div>

            <div className="space-y-3">
              <h1 className="text-2xl md:text-3xl font-light uppercase tracking-tighter italic">
                Thank You for Your Order
              </h1>
              <p className="text-[11px] text-neutral-500 uppercase tracking-[0.2em] leading-relaxed">
                Your payment was successful. A confirmation has been sent to
                your email.
              </p>
            </div>

            <div className="pt-4 space-y-4">
              <p className="text-[10px] uppercase tracking-widest text-neutral-400">
                Order ID: #{orderId}
              </p>

              <Link
                to="/"
                className="inline-block bg-black text-white text-[10px] uppercase tracking-[0.3em] px-10 py-4 rounded-full hover:bg-neutral-800 transition-colors"
              >
                Continue Shopping
              </Link>
            </div>
          </motion.div>
        )}

        {/* ❌ Failed */}
        {status === "failed" && (
          <motion.div
            key="failed"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-center space-y-8 max-w-md"
          >
            <div className="flex justify-center">
              <XCircle className="w-20 h-20 text-red-500" strokeWidth={1} />
            </div>

            <div className="space-y-3">
              <h1 className="text-2xl md:text-3xl font-light uppercase tracking-tighter">
                Payment Failed
              </h1>
              <p className="text-[11px] text-neutral-500 uppercase tracking-[0.2em] leading-relaxed">
                Something went wrong. No amount was charged or refund will be
                processed.
              </p>
            </div>

            <div className="pt-4 flex flex-col gap-3">
              <Link
                to="/cart"
                className="bg-black text-white text-[10px] uppercase tracking-[0.3em] px-10 py-4 rounded-full"
              >
                Return to Cart
              </Link>

              <Link
                to="/"
                className="text-[10px] uppercase tracking-widest text-neutral-400 underline underline-offset-4"
              >
                Back to Home
              </Link>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
