import { motion, AnimatePresence } from "framer-motion";
import {
  ChevronDown,
  Mail,
  Phone,
  Package,
  User,
  Clock,
  CheckCircle2,
  XCircle,
  AlertCircle,
  Home,
} from "lucide-react";

// --- HELPERS ---
const STATUS_CONFIG = {
  processing: {
    label: "Order Confirmed",
    style: "bg-blue-50 text-blue-700 border-blue-100",
    icon: <Clock size={12} />,
  },
  delivered: {
    label: "Delivered",
    style: "bg-emerald-50 text-emerald-700 border-emerald-100",
    icon: <CheckCircle2 size={12} />,
  },
  cancelled: {
    label: "Cancelled",
    style: "bg-rose-50 text-rose-700 border-rose-100",
    icon: <XCircle size={12} />,
  },
};

const getStatusData = (status) =>
  STATUS_CONFIG[status] || {
    label: status,
    style: "bg-gray-50 text-gray-600 border-gray-100",
    icon: <AlertCircle size={12} />,
  };

// --- SUB-COMPONENTS ---

const CustomerDetails = ({ customer }) => (
  <div className="lg:col-span-4 space-y-4">
    <h5 className="text-[11px] font-medium text-gray-400 uppercase tracking-widest">
      Customer Details
    </h5>
    <div className="space-y-4 p-5 bg-white rounded-2xl border border-gray-100 shadow-sm">
      <div className="flex items-center gap-3 text-sm font-medium">
        <User size={16} className="text-gray-400 flex-shrink-0" />
        <span className="truncate">{customer?.name}</span>
      </div>
      <div className="flex items-center gap-3 text-sm font-medium">
        <Mail size={16} className="text-gray-400 flex-shrink-0" />
        <span className="break-all text-gray-600">{customer?.email}</span>
      </div>
      <div className="flex items-center gap-3 text-sm font-medium">
        <Phone size={16} className="text-gray-400 flex-shrink-0" />
        <span className="text-gray-600">{customer?.phone}</span>
      </div>
      <div className="flex items-center gap-3 text-sm font-medium">
        <Home size={16} className="text-gray-400 flex-shrink-0" />
        <span className="text-gray-600">{customer?.address}</span>
      </div>
    </div>
  </div>
);

const OrderItemsList = ({ items }) => (
  <div className="lg:col-span-5 space-y-4">
    <h5 className="text-[11px] text-gray-400 uppercase tracking-widest">
      Order Items
    </h5>
    <div className="space-y-3">
      {items?.map((item) => {
        const unitPrice = item.price ?? item.product?.price ?? 0;
        const quantity = item.quantity ?? 0;
        const total = unitPrice * quantity;

        return (
          <div
            key={item._id}
            className="flex items-center justify-between gap-4 p-4 bg-white border border-gray-100 rounded-2xl shadow-sm"
          >
            <div className="flex items-center gap-4 min-w-0">
              <div className="relative flex-shrink-0">
                <img
                  src={item.product?.image}
                  className="w-12 h-12 md:w-14 md:h-14 object-cover rounded-xl bg-gray-100"
                />
                <span className="absolute -top-2 -right-2 bg-black text-white text-[10px] font-black w-6 h-6 flex items-center justify-center rounded-full border-2 border-white">
                  {quantity}
                </span>
              </div>
              <div className="min-w-0">
                <p className="text-sm font-medium text-gray-900 truncate mb-1">
                  {item.product?.title}
                </p>
                <p className="text-[11px] text-gray-400 font-semibold uppercase ">
                  ₹{unitPrice.toLocaleString()} per unit
                </p>
              </div>
            </div>
            <div className="text-sm font-semibold text-right whitespace-nowrap text-gray-900">
              ₹{total.toLocaleString()}
            </div>
          </div>
        );
      })}
    </div>
  </div>
);

// --- MAIN COMPONENT ---

export default function OrderCard({ o, open, setOpen, updateStatus }) {
  const isOpen = open === o._id;
  const statusData = getStatusData(o.orderStatus);

  return (
    <div
      className={`bg-white rounded-[1.5rem] md:rounded-[2rem] border transition-all duration-300 ${
        isOpen
          ? "border-black/20 shadow-2xl"
          : "border-gray-100 hover:border-gray-300 shadow-sm"
      }`}
    >
      {/* CARD HEADER / TRIGGER */}
      <button
        onClick={() => setOpen(isOpen ? null : o._id)}
        className="w-full flex items-center justify-between px-5 md:px-8 py-5 md:py-6 gap-4"
      >
        <div className="flex items-center gap-4 min-w-0">
          <div className="hidden sm:flex w-12 h-12 rounded-2xl bg-gray-50 items-center justify-center text-gray-400 border border-gray-100 flex-shrink-0">
            <Package size={22} />
          </div>
          <div className="text-left min-w-0">
            <span className="block text-sm md:text-base font-semibold text-gray-900 truncate tracking-tight">
              #{o.orderId}
            </span>
            <span className="text-xs text-gray-500 font-bold tracking-tight truncate">
              {o.customer?.name}
            </span>

            {/* MOBILE SUMMARY */}
            <div className="flex md:hidden items-center gap-2 mt-2">
              <span className="text-xs font-semibold text-gray-900">
                ₹{(o.pricing?.total ?? 0).toLocaleString()}
              </span>
              <span
                className={`px-2 py-0.5 rounded text-[9px] font-black uppercase border ${statusData.style}`}
              >
                {statusData.label}
              </span>
            </div>
          </div>
        </div>

        <div className="flex items-center gap-4 md:gap-8 flex-shrink-0">
          <div className="hidden md:flex flex-col items-end">
            <span className="text-base font-bold text-gray-900">
              ₹{(o.pricing?.total ?? 0).toLocaleString()}
            </span>
            <span className="text-[12px]  text-gray-400 font-semibold">
              Total Amount
            </span>
          </div>

          <div
            className={`hidden md:flex items-center gap-1.5 px-4 py-2 rounded-full border text-[11px] font-black uppercase tracking-wide ${statusData.style}`}
          >
            {statusData.icon}
            {statusData.label}
          </div>

          <motion.div
            animate={{ rotate: isOpen ? 180 : 0 }}
            className="text-gray-400 cursor-pointer"
          >
            <ChevronDown size={20} />
          </motion.div>
        </div>
      </button>

      {/* EXPANDED CONTENT */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.3 }}
            className="overflow-hidden bg-gray-50/30"
          >
            <div className="px-5 md:px-8 pb-8 pt-4 grid grid-cols-1 lg:grid-cols-12 gap-8 border-t border-gray-100">
              <CustomerDetails customer={o.customer} />

              <OrderItemsList items={o.items} />

              {/* ACTION SECTION */}
              <div className="lg:col-span-3 space-y-4">
                <h5 className="text-[11px] font-medium text-gray-400 uppercase tracking-widest">
                  Action
                </h5>
                <div className="relative group">
                  <select
                    value={o.orderStatus}
                    onChange={(e) => updateStatus(o._id, e.target.value)}
                    className="w-full appearance-none bg-white border-2 border-gray-100 px-4 py-3.5 rounded-2xl text-sm font-semibold outline-none cursor-pointer shadow-sm"
                  >
                    <option value="processing">Order Confirmed</option>
                    <option value="delivered">Delivered</option>
                    <option value="cancelled">Cancelled</option>
                  </select>
                  <ChevronDown
                    className="absolute right-4 top-1/2 -translate-y-1/2 pointer-events-none text-gray-400"
                    size={16}
                  />
                </div>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
