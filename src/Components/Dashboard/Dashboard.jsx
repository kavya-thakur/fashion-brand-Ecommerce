// import { useEffect, useState, useMemo } from "react";
// import { motion, AnimatePresence } from "framer-motion";
// import {
//   ChevronDown,
//   Mail,
//   Phone,
//   Search,
//   Package,
//   User,
//   Clock,
//   CheckCircle2,
//   XCircle,
//   AlertCircle,
// } from "lucide-react";
// import API from "../../services/api";

// export default function Dashboard() {
//   const [orders, setOrders] = useState([]);
//   const [open, setOpen] = useState(null);
//   const [loading, setLoading] = useState(true);

//   const [search, setSearch] = useState("");
//   const [statusFilter, setStatusFilter] = useState("all");

//   useEffect(() => {
//     async function load() {
//       try {
//         const res = await API.get("/api/orders/admin");
//         setOrders(res.data.orders);
//       } catch (err) {
//         console.error("Fetch orders error:", err);
//       } finally {
//         setLoading(false);
//       }
//     }
//     load();
//   }, []);

//   const updateStatus = async (id, orderStatus) => {
//     try {
//       const res = await API.patch(`/api/orders/${id}`, {
//         orderStatus,
//       });

//       const updatedOrder = res.data.order;

//       setOrders((prev) => prev.map((o) => (o._id === id ? updatedOrder : o)));
//     } catch (err) {
//       console.error("Update failed:", err);
//     }
//   };

//   const statusStyle = (status) => {
//     const styles = {
//       processing: "bg-blue-50 text-blue-700 border-blue-100",
//       delivered: "bg-emerald-50 text-emerald-700 border-emerald-100",
//       cancelled: "bg-rose-50 text-rose-700 border-rose-100",
//     };
//     return styles[status] || "bg-gray-50 text-gray-600 border-gray-100";
//   };

//   const getStatusIcon = (status) => {
//     switch (status) {
//       case "processing":
//         return <Clock size={12} />;
//       case "delivered":
//         return <CheckCircle2 size={12} />;
//       case "cancelled":
//         return <XCircle size={12} />;
//       default:
//         return <AlertCircle size={12} />;
//     }
//   };
//   const filtered = useMemo(() => {
//     return orders.filter((o) => {
//       const text =
//         `${o?.orderId ?? ""} ${o?.orderStatus ?? ""} ${o?.customer?.name ?? ""} ${o?.customer?.email ?? ""} ${o?.customer?.phone ?? ""}`
//           .toLowerCase()
//           .trim();

//       const matchesSearch = text.includes(search.toLowerCase().trim());

//       const matchesStatus =
//         statusFilter === "all"
//           ? true
//           : (o?.orderStatus ?? "").toLowerCase() === statusFilter;

//       return matchesSearch && matchesStatus;
//     });
//   }, [orders, search, statusFilter]);

//   if (loading) {
//     return (
//       <div className="max-w-7xl mx-auto p-6 space-y-4">
//         <div className="h-10 w-48 bg-gray-100 animate-pulse rounded-lg mb-8" />
//         {[1, 2, 3].map((i) => (
//           <div
//             key={i}
//             className="h-20 bg-gray-50 animate-pulse rounded-2xl border border-gray-100"
//           />
//         ))}
//       </div>
//     );
//   }

//   return (
//     <div className="max-w-7xl mx-auto p-4 md:p-6 min-h-screen font-sans antialiased text-slate-900 ">
//       {/* HEADER SECTION */}
//       <div className="flex flex-col lg:flex-row lg:items-center justify-between mb-8 gap-6">
//         <div>
//           <h1 className="text-3xl font-extrabold text-gray-900 tracking-tight">
//             Orders
//           </h1>
//           <p className="text-gray-500 text-sm mt-1 font-medium">
//             Manage and track store fulfillment
//           </p>
//         </div>

//         {/* SCROLLABLE FILTER BAR (NO SCROLLBAR) */}
//         <div className="flex items-center gap-2 bg-white p-1.5 rounded-2xl shadow-sm border border-gray-100 overflow-x-auto no-scrollbar scroll-smooth">
//           {["all", "processing", "delivered", "cancelled"].map((s) => (
//             <button
//               key={s}
//               onClick={() => setStatusFilter(s)}
//               className={`px-5 py-2 rounded-xl text-xs font-bold transition-all duration-200 capitalize whitespace-nowrap ${
//                 statusFilter === s
//                   ? "bg-black text-white shadow-md"
//                   : "text-gray-500 hover:bg-gray-50"
//               }`}
//             >
//               {s}
//             </button>
//           ))}
//         </div>
//       </div>

//       {/* SEARCH BAR */}
//       <div className="relative mb-8 group">
//         <Search
//           className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400 group-focus-within:text-black transition-colors"
//           size={18}
//         />
//         <input
//           value={search}
//           onChange={(e) => setSearch(e.target.value)}
//           placeholder="Search by ID, name, or contact..."
//           className="w-full pl-12 pr-4 py-4 bg-white border border-gray-200 rounded-2xl shadow-sm focus:ring-4 focus:ring-black/5 focus:border-black outline-none transition-all font-medium"
//         />
//       </div>

//       {/* ORDERS LIST */}
//       <div className="space-y-4">
//         {filtered.map((o) => (
//           <div
//             key={o._id}
//             className={`bg-white rounded-[1.5rem] md:rounded-[2rem] border transition-all duration-300 ${
//               open === o._id
//                 ? "border-black shadow-2xl"
//                 : "border-gray-100 hover:border-gray-300 shadow-sm"
//             }`}
//           >
//             <button
//               onClick={() => setOpen(open === o._id ? null : o._id)}
//               className="w-full flex items-center justify-between px-5 md:px-8 py-5 md:py-6 gap-4"
//             >
//               <div className="flex items-center gap-4 min-w-0">
//                 <div className="hidden sm:flex w-12 h-12 rounded-2xl bg-gray-50 items-center justify-center text-gray-400 border border-gray-100 flex-shrink-0">
//                   <Package size={22} />
//                 </div>
//                 <div className="text-left min-w-0">
//                   <span className="block text-sm md:text-base font-black text-gray-900 truncate tracking-tight">
//                     #{o.orderId}
//                   </span>
//                   <span className="text-xs text-gray-500 font-bold tracking-tight truncate">
//                     {o.customer?.name}
//                   </span>
//                   {/* MOBILE SUMMARY - Price & Status always visible */}
//                   <div className="flex md:hidden items-center gap-2 mt-2">
//                     <span className="text-xs font-black text-gray-900">
//                       ₹{(o.pricing?.total ?? 0).toLocaleString()}
//                     </span>
//                     <span
//                       className={`px-2 py-0.5 rounded text-[9px] font-black uppercase border ${statusStyle(o.orderStatus)}`}
//                     >
//                       {{
//                         processing: "Order Confirmed",
//                         delivered: "Delivered",
//                         cancelled: "Cancelled",
//                       }[o.orderStatus] || o.orderStatus}
//                     </span>
//                   </div>
//                 </div>
//               </div>

//               <div className="flex items-center gap-4 md:gap-8 flex-shrink-0">
//                 <div className="hidden md:flex flex-col items-end">
//                   <span className="text-base font-black text-gray-900">
//                     ₹{(o.pricing?.total ?? 0).toLocaleString()}
//                   </span>
//                   <span className="text-[10px] uppercase tracking-[0.1em] text-gray-400 font-black">
//                     Total Amount
//                   </span>
//                 </div>

//                 <div
//                   className={`hidden md:flex items-center gap-1.5 px-4 py-2 rounded-full border text-[11px] font-black uppercase tracking-wide ${statusStyle(o.orderStatus)}`}
//                 >
//                   {getStatusIcon(o.orderStatus)}
//                   {{
//                     processing: "Order Confirmed",
//                     delivered: "Delivered",
//                     cancelled: "Cancelled",
//                   }[o.orderStatus] || o.orderStatus}
//                 </div>

//                 <motion.div
//                   animate={{ rotate: open === o._id ? 180 : 0 }}
//                   className="text-gray-400"
//                 >
//                   <ChevronDown size={20} />
//                 </motion.div>
//               </div>
//             </button>

//             <AnimatePresence>
//               {open === o._id && (
//                 <motion.div
//                   initial={{ height: 0, opacity: 0 }}
//                   animate={{ height: "auto", opacity: 1 }}
//                   exit={{ height: 0, opacity: 0 }}
//                   transition={{ duration: 0.3 }}
//                   className="overflow-hidden bg-gray-50/30"
//                 >
//                   <div className="px-5 md:px-8 pb-8 pt-4 grid grid-cols-1 lg:grid-cols-12 gap-8 border-t border-gray-100">
//                     {/* CUSTOMER INFO */}
//                     <div className="lg:col-span-4 space-y-4">
//                       <h4 className="text-[10px] font-black text-gray-400 uppercase tracking-widest">
//                         Customer Details
//                       </h4>
//                       <div className="space-y-4 p-5 bg-white rounded-2xl border border-gray-100 shadow-sm">
//                         <div className="flex items-center gap-3 text-sm font-bold">
//                           <User
//                             size={16}
//                             className="text-gray-400 flex-shrink-0"
//                           />
//                           <span className="truncate">{o.customer?.name}</span>
//                         </div>
//                         <div className="flex items-center gap-3 text-sm font-bold">
//                           <Mail
//                             size={16}
//                             className="text-gray-400 flex-shrink-0"
//                           />
//                           <span className="break-all text-gray-600">
//                             {o.customer?.email}
//                           </span>
//                         </div>
//                         <div className="flex items-center gap-3 text-sm font-bold">
//                           <Phone
//                             size={16}
//                             className="text-gray-400 flex-shrink-0"
//                           />
//                           <span className="text-gray-600">
//                             {o.customer?.phone}
//                           </span>
//                         </div>
//                       </div>
//                     </div>

//                     {/* ORDER ITEMS */}
//                     <div className="lg:col-span-5 space-y-4">
//                       <h4 className="text-[10px] font-black text-gray-400 uppercase tracking-widest">
//                         Order Items
//                       </h4>
//                       <div className="space-y-3">
//                         {o.items?.map((item) => {
//                           const unitPrice =
//                             item.price ?? item.product?.price ?? 0;
//                           const quantity = item.quantity ?? 0;
//                           const total = unitPrice * quantity;

//                           return (
//                             <div
//                               key={item._id}
//                               className="flex items-center justify-between gap-4 p-4 bg-white border border-gray-100 rounded-2xl shadow-sm"
//                             >
//                               <div className="flex items-center gap-4 min-w-0">
//                                 <div className="relative flex-shrink-0">
//                                   <img
//                                     src={item.product?.image}
//                                     className="w-12 h-12 md:w-14 md:h-14 object-cover rounded-xl bg-gray-100"
//                                   />
//                                   <span className="absolute -top-2 -right-2 bg-black text-white text-[10px] font-black w-6 h-6 flex items-center justify-center rounded-full border-2 border-white">
//                                     {quantity}
//                                   </span>
//                                 </div>
//                                 <div className="min-w-0">
//                                   <p className="text-sm font-bold text-gray-900 truncate mb-1">
//                                     {item.product?.title}
//                                   </p>
//                                   <p className="text-[10px] text-gray-400 font-black uppercase tracking-tight">
//                                     ₹{unitPrice.toLocaleString()} per unit
//                                   </p>
//                                 </div>
//                               </div>
//                               <div className="text-sm font-black text-right whitespace-nowrap text-gray-900">
//                                 ₹{total.toLocaleString()}
//                               </div>
//                             </div>
//                           );
//                         })}
//                       </div>
//                     </div>

//                     {/* STATUS ACTION */}
//                     <div className="lg:col-span-3 space-y-4">
//                       <h4 className="text-[10px] font-black text-gray-400 uppercase tracking-widest">
//                         Action
//                       </h4>
//                       <div className="relative group">
//                         <select
//                           value={o.orderStatus}
//                           onChange={(e) => updateStatus(o._id, e.target.value)}
//                           className="w-full appearance-none bg-white border-2 border-gray-100 px-4 py-3.5 rounded-2xl text-sm font-bold focus:border-black outline-none cursor-pointer shadow-sm"
//                         >
//                           <option value="processing">Order Confirmed</option>
//                           <option value="delivered">Delivered</option>
//                           <option value="cancelled">Cancelled</option>
//                         </select>
//                         <ChevronDown
//                           className="absolute right-4 top-1/2 -translate-y-1/2 pointer-events-none text-gray-400"
//                           size={16}
//                         />
//                       </div>
//                     </div>
//                   </div>
//                 </motion.div>
//               )}
//             </AnimatePresence>
//           </div>
//         ))}
//       </div>

//       <style jsx global>{`
//         .no-scrollbar::-webkit-scrollbar {
//           display: none;
//         }
//         .no-scrollbar {
//           -ms-overflow-style: none;
//           scrollbar-width: none;
//         }
//       `}</style>
//     </div>
//   );
// }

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
