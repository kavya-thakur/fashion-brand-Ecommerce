import { useState, useEffect } from "react";
import { Link, useLocation } from "react-router-dom";
import {
  Search,
  CircleUser,
  ShoppingCart,
  X,
  LayoutDashboard,
} from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import SearchOverlay from "./SearchOverlay";
import { useCart } from "../../Context/CartContext";
import API from "../../services/api";

export default function Navbar() {
  const [open, setOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [user, setUser] = useState(null);

  const location = useLocation();
  const isHome = location.pathname === "/";
  const { cart } = useCart();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
  }, [open]);

  useEffect(() => {
    async function loadUser() {
      try {
        const res = await API.get("/api/auth/me");
        setUser(res.data.user);
      } catch {
        setUser(null);
      }
    }
    loadUser();
  }, []);

  const transparentNavbar = isHome && !scrolled;
  const themeClass = transparentNavbar ? "text-white" : "text-black";

  return (
    <>
      <header
        className={`fixed top-0 left-0 w-full z-[100] transition-all duration-500 
        ${transparentNavbar ? "bg-transparent" : "bg-white/40 backdrop-blur-md shadow-sm"}`}
      >
        {/* Main Nav Container: Using Grid to ensure perfect centering */}
        <div className="max-w-7xl mx-auto px-4 md:px-8 h-16 md:h-20 grid grid-cols-3 items-center">
          {/* LEFT SECTION */}
          <div className="flex items-center justify-start">
            {/* Desktop Links */}
            <nav className="hidden md:flex gap-6 text-xs font-medium uppercase tracking-[0.2em]">
              {["Women", "Men"].map((item) => (
                <Link
                  key={item}
                  to={`/${item.toLowerCase()}`}
                  className={`hover:opacity-50 transition-opacity ${themeClass}`}
                >
                  {item}
                </Link>
              ))}
            </nav>

            {/* Mobile Hamburger */}
            <button
              className="md:hidden flex items-center justify-center p-2 -ml-2 w-10 h-10 transition-transform active:scale-90 z-[110]"
              onClick={() => setOpen(true)}
              aria-label="Menu"
            >
              <div className="flex flex-col gap-1.5 items-center">
                <span
                  className={`block w-6 h-[1.5px] transition-colors duration-300 ${
                    transparentNavbar ? "bg-white" : "bg-black"
                  }`}
                />
                <span
                  className={`block w-6 h-[1.5px] transition-colors duration-300 ${
                    transparentNavbar ? "bg-white" : "bg-black"
                  }`}
                />
              </div>
            </button>
          </div>

          {/* CENTER SECTION: LOGO */}
          <div className="flex justify-center">
            <Link
              to="/"
              className={`font-black text-lg md:text-2xl tracking-[0.4em] transition-colors ${themeClass}`}
            >
              <h3> KAVYASS</h3>
            </Link>
          </div>

          {/* RIGHT SECTION: ICONS */}
          <div className="flex items-center justify-end gap-2 md:gap-5">
            <button
              onClick={() => setSearchOpen(true)}
              className={`p-2 hover:opacity-50 transition-opacity cursor-pointer ${themeClass}`}
            >
              <Search size={20} strokeWidth={1.5} />
            </button>

            <Link
              to="/account"
              className={`hidden sm:block p-2 hover:opacity-50 transition-opacity ${themeClass}`}
            >
              <CircleUser size={20} strokeWidth={1.5} />
            </Link>

            <Link
              to="/cart"
              className={`relative p-2 hover:opacity-50 transition-opacity ${themeClass}`}
            >
              <ShoppingCart size={20} strokeWidth={1.5} />
              {cart.length > 0 && (
                <span
                  className={`absolute top-1 right-0 w-4 h-4 rounded-full text-[9px] font-bold flex items-center justify-center border
                  ${transparentNavbar ? "bg-white text-black border-transparent" : "bg-black text-white border-white"}`}
                >
                  {cart.length}
                </span>
              )}
            </Link>

            {/* Admin Dashboard Pill */}
            {user?.role === "admin" && (
              <Link to="/admin/orders" className="hidden lg:block ml-2">
                <button
                  className={`px-3 py-2 rounded-full text-[11px] font-bold uppercase tracking-wider border transition-all
                  ${transparentNavbar ? "border-white/30 text-white hover:bg-white hover:text-black" : "border-black text-black hover:bg-black hover:text-white"}`}
                >
                  Dashboard
                </button>
              </Link>
            )}
          </div>
        </div>
      </header>

      {/* MOBILE FULL-SCREEN MENU */}
      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[1000] bg-white flex flex-col"
          >
            {/* Mobile Menu Header */}
            <div className="h-16 flex items-center justify-between px-6 border-b border-gray-50">
              <span className="text-xs font-black tracking-widest text-gray-400 uppercase">
                Menu
              </span>
              <button onClick={() => setOpen(false)} className="p-2">
                <X size={24} className="text-black" />
              </button>
            </div>

            {/* Mobile Menu Links */}
            <nav className="flex-1 flex flex-col justify-center px-10 gap-8">
              {["Women", "Men", "Account", "Cart"].map((label, i) => (
                <motion.div
                  key={label}
                  initial={{ x: -20, opacity: 0 }}
                  animate={{ x: 0, opacity: 1 }}
                  transition={{ delay: i * 0.1 }}
                >
                  <Link
                    to={`/${label.toLowerCase()}`}
                    onClick={() => setOpen(false)}
                    className="text-4xl font-bold uppercase tracking-tighter text-black hover:text-gray-400 transition-colors"
                  >
                    {label}
                  </Link>
                </motion.div>
              ))}

              {user?.role === "admin" && (
                <Link
                  to="/admin/orders"
                  onClick={() => setOpen(false)}
                  className="mt-4 flex items-center gap-2 text-sm font-bold uppercase tracking-widest text-blue-600"
                >
                  <LayoutDashboard size={18} /> Admin Dashboard
                </Link>
              )}
            </nav>

            <div className="p-10 border-t border-gray-50">
              <p className="text-[10px] font-bold text-gray-300 tracking-[0.3em] uppercase">
                © KAVYASS 2026
              </p>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* SEARCH OVERLAY */}
      {searchOpen && <SearchOverlay onClose={() => setSearchOpen(false)} />}
    </>
  );
}
