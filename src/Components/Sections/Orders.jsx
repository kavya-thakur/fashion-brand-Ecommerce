import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { ArrowLeft, Package } from "lucide-react";
import { AccountSkeleton } from "../../Pages/Account";
import API from "../../services/api";
import { useNavigate } from "react-router-dom";
import Footer from "./landing/Footer";

export default function Orders() {
  const navigate = useNavigate();
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);
  const statusMap = {
    processing: "Order Confirmed",
    delivered: "Delivered",
    cancelled: "Cancelled",
  };

  const statusStyle = {
    processing: "text-yellow-500 bg-yellow-50",
    delivered: "text-green-600 bg-green-50",
    cancelled: "text-red-500 bg-red-50",
  };

  useEffect(() => {
    const fetchOrders = async () => {
      try {
        const res = await API.get("/api/orders");

        setOrders(res.data.orders);
      } catch (err) {
        console.error("Error fetching orders:", err);
      } finally {
        setLoading(false);
      }
    };

    fetchOrders();
  }, []);

  if (loading)
    return (
      <div className="font-medium">
        <AccountSkeleton />
      </div>
    );

  if (orders.length === 0)
    return (
      <div className="min-h-[60vh] flex flex-col items-center justify-center">
        <Package className="w-12 h-12 text-gray-300 mb-4" />
        <h3 className="text-xl font-semibold">No orders found</h3>
        <p className="text-gray-500">Your recent purchases will appear here.</p>
      </div>
    );

  return (
    <>
      <div className="max-w-7xl mx-auto px-6 py-10">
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
          Back to Account
        </motion.button>
        <h1 className="text-3xl font-bold tracking-tight mb-10">Your Orders</h1>

        <div className="space-y-10">
          {orders.map((order) => (
            <motion.div
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              key={order._id}
              className="rounded-2xl border border-gray-200 bg-white overflow-hidden shadow-sm hover:shadow-md transition-shadow"
            >
              {/* Header */}
              <div className="bg-gray-50/50 px-6 py-4 border-b border-gray-100">
                {/* TOP ROW */}
                <div className="flex justify-between items-start gap-4">
                  <div className="min-w-0">
                    <p className="text-[10px] text-gray-400 uppercase tracking-widest font-bold">
                      Order ID
                    </p>

                    <p className="text-sm font-mono text-gray-700 break-all">
                      {order.orderId}
                    </p>
                  </div>

                  {/* STATUS BADGE */}
                  <span
                    className={`shrink-0 px-3 py-1 rounded-full text-[10px] sm:text-xs font-bold border uppercase whitespace-nowrap ${
                      statusStyle[order.orderStatus] ||
                      "bg-gray-100 text-gray-600 border-gray-200"
                    }`}
                  >
                    {statusMap[order.orderStatus] || order.orderStatus}
                  </span>
                </div>

                {/* 🔥 MESSAGE BELOW (NOT IN FLEX ROW) */}
                {order.orderStatus === "processing" && (
                  <p className="text-[11px] text-gray-500 mt-2">
                    Payment successful • Preparing your order
                  </p>
                )}
              </div>

              {/* Items */}
              <div className="px-6 divide-y divide-gray-50">
                {order.items?.map((item, idx) => (
                  <div key={idx} className="flex items-center gap-6 py-6">
                    <div className=" w-18 h-18 md:w-24 md:h-28 rounded-xl overflow-hidden bg-gray-100 ">
                      <img
                        src={
                          item.product?.image || "https://placehold.co/400x500"
                        }
                        className="w-full h-full object-cover"
                      />
                    </div>

                    <div className="flex-1">
                      <p className="font-bold text-gray-900 text-sm md:text-lg">
                        {item.product?.title || "Product"}
                      </p>
                      <p className="text-gray-500 text-sm mt-1">
                        Quantity: {item.quantity}
                      </p>
                    </div>

                    <div className="text-right">
                      <p className="font-medium text-base md:text-xl text-gray-900">
                        ₹{(item.product?.price || 0) * item.quantity}
                      </p>
                    </div>
                  </div>
                ))}
              </div>

              {/* Footer */}
              <div className="bg-gray-50/30 px-6 py-6 border-t border-gray-100 grid md:grid-cols-2 gap-6">
                <div>
                  <p className="text-[10px] text-gray-400 uppercase tracking-widest font-bold mb-1.5">
                    Shipping Address
                  </p>
                  <p className="text-sm text-gray-700">
                    {order.customer?.address}
                  </p>
                </div>

                <div className="md:text-right">
                  <p className="text-[10px] text-gray-400 uppercase tracking-widest font-bold mb-0.5">
                    Total Paid
                  </p>
                  <p className="text-3xl font-semibold text-gray-900">
                    ₹{order.pricing?.total}
                  </p>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
      <Footer />
    </>
  );
}
