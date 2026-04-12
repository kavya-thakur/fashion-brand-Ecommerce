import { useState, useEffect, useMemo } from "react";
import API from "../services/api";

export default function useOrders() {
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState("");
  const [statusFilter, setStatusFilter] = useState("all");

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

  const updateStatus = async (id, orderStatus) => {
    try {
      const res = await API.patch(`/api/orders/${id}`, { orderStatus });
      const updatedOrder = res.data.order;
      setOrders((prev) => prev.map((o) => (o._id === id ? updatedOrder : o)));
    } catch (err) {
      console.error("Update failed:", err);
    }
  };

  const filteredOrders = useMemo(() => {
    return orders.filter((o) => {
      const text =
        `${o?.orderId ?? ""} ${o?.orderStatus ?? ""} ${o?.customer?.name ?? ""} ${o?.customer?.email ?? ""} ${o?.customer?.phone ?? ""}`
          .toLowerCase()
          .trim();

      const matchesSearch = text.includes(search.toLowerCase().trim());
      const matchesStatus =
        statusFilter === "all"
          ? true
          : (o?.orderStatus ?? "").toLowerCase() === statusFilter;

      return matchesSearch && matchesStatus;
    });
  }, [orders, search, statusFilter]);

  return {
    loading,
    search,
    setSearch,
    statusFilter,
    setStatusFilter,
    filteredOrders,
    updateStatus,
  };
}
