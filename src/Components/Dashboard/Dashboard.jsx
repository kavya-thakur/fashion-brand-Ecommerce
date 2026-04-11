import { useEffect, useState, useMemo } from "react";
import axios from "axios";
import { motion, AnimatePresence } from "framer-motion";
import { ChevronDown, Mail, Phone, MapPin } from "lucide-react";
import API from "../../services/api";

export default function Dashboard() {
  const [orders, setOrders] = useState([]);
  const [open, setOpen] = useState(null);
  const [loading, setLoading] = useState(true);

  const [search, setSearch] = useState("");
  const [statusFilter, setStatusFilter] = useState("all");

  //  FETCH FROM BACKEND
  useEffect(() => {
    async function load() {
      try {
        const res = await API.get("/api/orders/admin");
        setOrders(res.data.orders);
      } catch (err) {
        console.error("Fetch orders error:", err);
      } finally {
        setLoading(false);
      }
    }

    load();
  }, []);

  //  UPDATE STATUS (BACKEND)
  const updateStatus = async (id, status) => {
    try {
      await axios.patch(`${API}/${id}`, { status }, { withCredentials: true });

      setOrders((prev) =>
        prev.map((o) => (o._id === id ? { ...o, status } : o)),
      );
    } catch (err) {
      console.error("Update failed:", err);
    }
  };

  const statusStyle = (status) => {
    const styles = {
      pending: "bg-amber-50 text-amber-700",
      processing: "bg-blue-50 text-blue-700",
      shipped: "bg-indigo-50 text-indigo-700",
      delivered: "bg-emerald-50 text-emerald-700",
      cancelled: "bg-rose-50 text-rose-700",
    };
    return styles[status] || "bg-gray-100 text-gray-600";
  };

  // FILTER
  const filtered = useMemo(() => {
    return orders.filter((o) => {
      const text = `
        ${o?.orderId ?? ""}
        ${o?.status ?? ""}
        ${o?.customer?.name ?? ""}
        ${o?.customer?.email ?? ""}
        ${o?.customer?.phone ?? ""}
      `
        .toLowerCase()
        .trim();

      const matchesSearch = text.includes(search.toLowerCase().trim());
      const matchesStatus =
        statusFilter === "all"
          ? true
          : (o?.status ?? "").toLowerCase() === statusFilter;

      return matchesSearch && matchesStatus;
    });
  }, [orders, search, statusFilter]);

  if (loading) {
    return (
      <div className="max-w-6xl mx-auto p-6 space-y-3">
        {[1, 2, 3].map((i) => (
          <div key={i} className="h-14 bg-gray-100 animate-pulse rounded-xl" />
        ))}
      </div>
    );
  }

  return (
    <div className="max-w-7xl mx-auto p-6">
      <h1 className="text-3xl font-semibold mb-6">Orders Dashboard</h1>

      {/* SEARCH */}
      <div className="flex gap-3 mb-6">
        <input
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          placeholder="Search..."
          className="px-4 py-2 border rounded-xl w-full md:w-80"
        />

        {["all", "pending", "processing", "paid", "cancelled"].map((s) => (
          <button
            key={s}
            onClick={() => setStatusFilter(s)}
            className={`px-3 py-2 rounded-full text-xs ${
              statusFilter === s
                ? "bg-black text-white"
                : "bg-gray-100 text-gray-600"
            }`}
          >
            {s}
          </button>
        ))}
      </div>

      {/* LIST */}
      <div className="space-y-3">
        {filtered.map((o) => (
          <div key={o._id} className="bg-white rounded-xl shadow-sm">
            <button
              onClick={() => setOpen(open === o._id ? null : o._id)}
              className="w-full flex justify-between px-5 py-3"
            >
              <span>#{o.orderId}</span>

              <div className="flex gap-4 items-center">
                <span className={`px-3 py-1 rounded ${statusStyle(o.status)}`}>
                  {o.status}
                </span>
                <span>₹{o.pricing?.total}</span>
              </div>
            </button>

            <AnimatePresence>
              {open === o._id && (
                <motion.div
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  className="px-6 pb-5 space-y-6"
                >
                  {/* CUSTOMER */}
                  <div>
                    <p>{o.customer?.name}</p>
                    <p>{o.customer?.email}</p>
                    <p>{o.customer?.phone}</p>
                  </div>

                  {/* ITEMS */}
                  {o.items?.map((item) => (
                    <div key={item._id} className="flex gap-4">
                      <img
                        src={item.product?.image}
                        className="w-12 h-16 object-cover"
                      />
                      <div>
                        <p>{item.product?.title}</p>
                        <p>Qty: {item.quantity}</p>
                      </div>
                    </div>
                  ))}

                  {/* STATUS */}
                  <select
                    value={o.status}
                    onChange={(e) => updateStatus(o._id, e.target.value)}
                  >
                    <option>pending</option>
                    <option>processing</option>
                    <option>shipped</option>
                    <option>delivered</option>
                    <option>cancelled</option>
                  </select>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        ))}
      </div>
    </div>
  );
}
