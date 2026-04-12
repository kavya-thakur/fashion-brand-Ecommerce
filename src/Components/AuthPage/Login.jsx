import { useState } from "react";
import { Link, useNavigate, useLocation } from "react-router-dom";
import { easeIn, motion } from "framer-motion";
import toast from "react-hot-toast";
import { useCart } from "../../Context/CartContext";
import API from "../../services/api";
import { useAuth } from "../../Context/AuthContext";

export default function Login() {
  const { fetchCart } = useCart();
  const navigate = useNavigate();
  const location = useLocation();
  const { setUser } = useAuth();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const redirectPath =
    new URLSearchParams(location.search).get("redirect") || "/";

  const handleLogin = async (e) => {
    e.preventDefault();
    setError("");

    try {
      const loginRes = await API.post("/api/auth/login", {
        email,
        password,
      });

      localStorage.setItem("token", loginRes.data.token);

      setUser(loginRes.data.user);

      try {
        const res = await API.get("/api/auth/me");
        setUser(res.data.user);
      } catch (e) {
        console.warn("me failed, using login user");
      }

      await fetchCart();

      toast.success("Login Successfully");

      navigate(redirectPath);
    } catch (err) {
      console.log(err);

      setError(err.response?.data?.message || "Login failed");
    }
  };
  return (
    <motion.div
      initial={{ y: 24 }}
      animate={{ y: 0 }}
      transition={{ duration: 0.25, ease: easeIn }}
      className="h-[85vh] flex flex-col items-center justify-center px-6"
    >
      <div className="max-w-md w-full bg-gray-50/80 shadow-xl rounded-2xl p-8 space-y-6">
        <h1 className="text-3xl font-semibold tracking-tight">Welcome back</h1>
        <p className="text-gray-500 text-sm">
          Sign in to continue your shopping experience.
        </p>

        <form className="space-y-4" onSubmit={handleLogin}>
          <input
            type="email"
            placeholder="Email"
            required
            className="w-full bg-white rounded-xl px-4 py-3 text-sm outline-none shadow-inner"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
          />

          <input
            type="password"
            placeholder="Password"
            required
            className="w-full bg-white rounded-xl px-4 py-3 text-sm outline-none shadow-inner"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
          />

          {error && <p className="text-red-500 text-sm">{error}</p>}

          <button className="w-full bg-black text-white py-3 rounded-xl font-medium hover:opacity-90">
            Sign in
          </button>
        </form>

        <p className="text-sm text-gray-600 text-center">
          Don’t have an account?{" "}
          <Link to="/register" className="font-medium hover:underline">
            Create one
          </Link>
        </p>
      </div>
    </motion.div>
  );
}
