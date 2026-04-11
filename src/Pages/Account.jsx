import { useNavigate, Link } from "react-router-dom";
import { motion } from "framer-motion";
import { User, LogOut, Package, ChevronRight } from "lucide-react";
import { useEffect, useState } from "react";
import axios from "axios";
import toast from "react-hot-toast";
import { useCart } from "../Context/CartContext";

export default function Account() {
  const { dispatch } = useCart();
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);
  const navigate = useNavigate();

  useEffect(() => {
    async function fetchUser() {
      try {
        const res = await axios.get("http://localhost:3000/api/auth/me", {
          withCredentials: true,
        });
        setUser(res.data.user);
      } catch (err) {
        navigate("/login");
      } finally {
        setLoading(false);
      }
    }
    fetchUser();
  }, [navigate]);

  const handleLogout = async () => {
    try {
      await axios.post(
        "http://localhost:3000/api/auth/logout",
        {},
        { withCredentials: true },
      );
      dispatch({ type: "CLEAR" });
      toast.success("Logged out successfully");
      navigate("/login");
    } catch (err) {
      toast.error("Failed to logout");
    }
  };

  if (loading) return <AccountSkeleton />;

  return (
    <div className="max-w-3xl mx-auto px-6 py-12">
      {/* Header */}
      <motion.header
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        className="mb-10"
      >
        <h1 className="text-3xl font-bold tracking-tight text-neutral-900">
          Account
        </h1>
        <p className="text-neutral-500 mt-1">
          Manage your profile and preferences.
        </p>
      </motion.header>

      <div className="space-y-6">
        {/* Profile Card */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="rounded-2xl border border-neutral-200 bg-white p-6 shadow-sm flex flex-col md:flex-row md:items-center justify-between gap-6"
        >
          <div className="flex items-center gap-4">
            <div className="w-14 h-14 rounded-full bg-neutral-100 flex items-center justify-center border border-neutral-200">
              <User className="w-7 h-7 text-neutral-600" />
            </div>
            <div>
              <p className="text-lg font-semibold text-neutral-900">
                {user?.name || "User"}
              </p>
              <p className="text-neutral-500 text-sm">{user?.email}</p>
            </div>
          </div>

          <motion.button
            whileTap={{ scale: 0.97 }}
            onClick={handleLogout}
            className="inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded-xl border border-red-200 text-red-600 text-sm font-medium hover:bg-red-50 transition-colors"
          >
            <LogOut className="w-4 h-4" />
            Sign Out
          </motion.button>
        </motion.div>

        {/* Navigation Section */}
        <div className="grid gap-4">
          <h2 className="text-xs font-bold uppercase tracking-widest text-neutral-400 ml-1">
            Shopping
          </h2>
          <Link to="/orders">
            <motion.div
              whileHover={{ scale: 1.01, borderColor: "rgba(0,0,0,0.1)" }}
              whileTap={{ scale: 0.99 }}
              className="group flex items-center justify-between p-5 rounded-2xl border border-neutral-200 bg-white shadow-sm transition-all"
            >
              <div className="flex items-center gap-4">
                <div className="w-11 h-11 rounded-xl bg-neutral-50 flex items-center justify-center group-hover:bg-black group-hover:text-white transition-colors">
                  <Package className="w-5 h-5" />
                </div>
                <div>
                  <p className="font-semibold text-neutral-900">
                    Order History
                  </p>
                  <p className="text-sm text-neutral-500">
                    Track and manage your purchases
                  </p>
                </div>
              </div>
              <ChevronRight className="w-5 h-5 text-neutral-300 group-hover:text-neutral-900 transition-colors" />
            </motion.div>
          </Link>
        </div>
      </div>
    </div>
  );
}

// Clean Loading State
export function AccountSkeleton() {
  return (
    <div className="max-w-3xl mx-auto px-6 py-12 animate-pulse">
      <div className="h-8 w-32 bg-neutral-200 rounded-md mb-2" />
      <div className="h-4 w-48 bg-neutral-100 rounded-md mb-10" />
      <div className="h-32 w-full bg-neutral-100 rounded-2xl mb-6" />
      <div className="h-20 w-full bg-neutral-100 rounded-2xl" />
    </div>
  );
}
