import { useState } from "react";
import { Search } from "lucide-react";
import useOrders from "../../hooks/useOrders";
import OrderCard from "./OrderCard";

export default function Dashboard() {
  const {
    loading,
    search,
    setSearch,
    statusFilter,
    setStatusFilter,
    filteredOrders,
    updateStatus,
  } = useOrders();

  const [open, setOpen] = useState(null);

  const statusStyle = (status) => {
    const styles = {
      processing: "bg-blue-50 text-blue-700 border-blue-100",
      delivered: "bg-emerald-50 text-emerald-700 border-emerald-100",
      cancelled: "bg-rose-50 text-rose-700 border-rose-100",
    };
    return styles[status] || "bg-gray-50 text-gray-600 border-gray-100";
  };

  if (loading) {
    return (
      <div className="max-w-7xl mx-auto p-6 space-y-4">
        <div className="h-10 w-48 bg-gray-100 animate-pulse rounded-lg mb-8" />
        {[1, 2, 3].map((i) => (
          <div
            key={i}
            className="h-20 bg-gray-50 animate-pulse rounded-2xl border border-gray-100"
          />
        ))}
      </div>
    );
  }

  return (
    <div className="max-w-7xl mx-auto p-4 md:p-6 min-h-screen font-sans antialiased text-slate-900">
      {/* HEADER */}
      <div className="flex flex-col lg:flex-row lg:items-center justify-between mb-8 gap-6">
        <div>
          <h1 className="text-3xl font-extrabold text-gray-900 ">Orders</h1>
          <p className="text-gray-500 text-sm mt-1 font-medium">
            Manage and track store fulfillment
          </p>
        </div>

        <div className="flex items-center gap-2 bg-white p-1.5 rounded-2xl shadow-sm border border-gray-100 overflow-x-auto no-scrollbar scroll-smooth">
          {["all", "processing", "delivered", "cancelled"].map((s) => (
            <button
              key={s}
              onClick={() => setStatusFilter(s)}
              className={`px-5 py-2 rounded-xl text-xs font-bold transition-all cursor-pointer duration-200 capitalize whitespace-nowrap ${
                statusFilter === s
                  ? "bg-black text-white shadow-md"
                  : "text-gray-500 hover:bg-gray-100"
              }`}
            >
              {s}
            </button>
          ))}
        </div>
      </div>

      {/* SEARCH */}
      <div className="relative mb-8 group">
        <Search
          className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400 group-focus-within:text-black transition-colors"
          size={18}
        />
        <input
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          placeholder="Search by ID, name, or contact..."
          className="w-full pl-12 pr-4 py-4 bg-white border border-gray-200 rounded-2xl shadow-sm focus:ring-4 focus:ring-black/5 focus:border-black outline-none transition-all font-medium"
        />
      </div>

      {/* LIST */}
      <div className="space-y-4">
        {filteredOrders.map((o) => (
          <OrderCard
            key={o._id}
            o={o}
            open={open}
            setOpen={setOpen}
            updateStatus={updateStatus}
            statusStyle={statusStyle}
          />
        ))}
      </div>

      <style jsx global>{`
        .no-scrollbar::-webkit-scrollbar {
          display: none;
        }
        .no-scrollbar {
          -ms-overflow-style: none;
          scrollbar-width: none;
        }
      `}</style>
    </div>
  );
}
