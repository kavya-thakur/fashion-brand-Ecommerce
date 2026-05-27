import React from "react";
import { Route, Routes, useLocation } from "react-router-dom";
import HomePage from "./Pages/HomePage";
import WomensPage from "./Pages/WomensPage";
import MensPage from "./Pages/MensPage";
import ProductDetail from "./Components/Sections/ProductDetail";
import Cart from "./Pages/CartPage";
import Checkout from "./Pages/Checkout";
import PrivateRoute from "./Components/AuthPage/PrivateRoute";
import Login from "./Components/AuthPage/Login";
import Register from "./Components/AuthPage/Register";
import PaymentResult from "./Pages/PaymentResult";
import Account from "./Pages/Account";
import Orders from "./Components/Sections/Orders";
import Navbar from "./Components/smallComponents/Navbar";
import Dashboard from "./Components/Dashboard/Dashboard";
import ScrollToTop from "./ScrollToTop";
import { Toaster } from "react-hot-toast";
import Terms from "./Pages/legal/Terms";
import PrivacyPolicy from "./Pages/legal/Privacy.jsx";
import CookiePolicy from "./Pages/legal/Cookie.jsx";

const Layout = ({ children }) => {
  const location = useLocation();
  const isHome = location.pathname === "/";

  return <div className={isHome ? "" : "pt-[72px]"}>{children}</div>;
};

const App = () => {
  return (
    <div className="overflow-hidden ">
      <Toaster
        position="top-center"
        toastOptions={{
          duration: 3000,
          style: {
            borderRadius: "14px",
            background: "#111",
            color: "#fff",
          },
        }}
      />

      <Navbar />
      <ScrollToTop />

      <Layout>
        <Routes>
          <Route path="/" element={<HomePage />} />
          <Route path="/women" element={<WomensPage />} />
          <Route path="/men" element={<MensPage />} />
          <Route path="/product/:id" element={<ProductDetail />} />
          <Route path="/cart" element={<Cart />} />
          <Route
            path="/checkout"
            element={
              <PrivateRoute>
                <Checkout />
              </PrivateRoute>
            }
          />
          <Route path="/login" element={<Login />} />
          <Route path="/register" element={<Register />} />
          <Route path="/payment-result" element={<PaymentResult />} />
          <Route path="/account" element={<Account />} />
          <Route
            path="/orders"
            element={
              <PrivateRoute>
                <Orders />
              </PrivateRoute>
            }
          />
          <Route
            path="/admin/orders"
            element={
              <PrivateRoute>
                <Dashboard />
              </PrivateRoute>
            }
          />
          //privacy policy and term and condition and cookie policy
          <Route path="/terms" element={<Terms />} />
          <Route path="/privacy" element={<PrivacyPolicy />} />
          <Route path="/cookies" element={<CookiePolicy />} />
        </Routes>
      </Layout>
    </div>
  );
};

export default App;
