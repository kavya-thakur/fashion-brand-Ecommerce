import { useEffect, useState } from "react";
import { Navigate, useLocation } from "react-router-dom";
import API from "../../services/api";
export default function PrivateRoute({ children }) {
  const [user, setUser] = useState(undefined);
  const location = useLocation();

  useEffect(() => {
    let mounted = true;

    async function checkAuth() {
      try {
        const res = await API.get("/api/auth/me");

        if (!mounted) return;

        setUser(res.data.user);
      } catch (err) {
        if (!mounted) return;

        setUser(null);
      }
    }

    checkAuth();

    return () => {
      mounted = false;
    };
  }, []);

  if (user === undefined) {
    return (
      <div className="min-h-[60vh] flex items-center justify-center">
        <p className="text-xs uppercase tracking-widest text-neutral-400">
          Checking authentication...
        </p>
      </div>
    );
  }

  if (user) return children;

  return (
    <Navigate
      to={`/login?redirect=${encodeURIComponent(location.pathname)}`}
      replace
    />
  );
}
