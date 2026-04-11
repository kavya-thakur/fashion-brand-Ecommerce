// import { useState, useEffect } from "react";
// import axios from "axios";
// import API from "../services/api";

// const api = "http://localhost:3000";

// export function useCheckout(cart) {
//   const [isInitialLoading, setIsInitialLoading] = useState(true);
//   const [saveAddress, setSaveAddress] = useState(false);
//   const [email, setEmail] = useState("");
//   const [phone, setPhone] = useState("");
//   const [first, setFirst] = useState("");
//   const [last, setLast] = useState("");
//   const [street, setStreet] = useState("");
//   const [city, setCity] = useState("");
//   const [zip, setZip] = useState("");

//   const [errors, setErrors] = useState({});
//   const [loading, setLoading] = useState(false);
//   const [msg, setMsg] = useState("");

//   const [user, setUser] = useState(null);

//   const subtotal = cart.reduce(
//     (s, i) => s + (i.product?.price || 0) * (i.quantity || 0),
//     0,
//   );
//   const shipping = subtotal > 0 ? 49 : 0;
//   const total = subtotal + shipping;

//   useEffect(() => {
//     const fetchUser = async () => {
//       try {
//         const res = await API.get(`/api/auth/me`);

//         const u = res.data.user;
//         setUser(u);

//         if (u?.address) {
//           setFirst(u.address.first || "");
//           setLast(u.address.last || "");
//           setPhone(u.address.phone || "");
//           setStreet(u.address.street || "");
//           setCity(u.address.city || "");
//           setZip(u.address.zip || "");
//         }

//         if (u?.email) setEmail(u.email);
//       } catch {
//         console.log("User not logged in");
//       }

//       setIsInitialLoading(false);
//     };

//     const timer = setTimeout(fetchUser, 800);
//     return () => clearTimeout(timer);
//   }, []);

//   // VALIDATION
//   const validate = () => {
//     const e = {};
//     if (!email) e.email = "Email is required";
//     else if (!/\S+@\S+\.\S+/.test(email)) e.email = "Enter a valid email";
//     if (!phone) e.phone = "Phone is required";
//     if (!first) e.first = "First name required";
//     if (!street) e.street = "Address required";
//     if (!city) e.city = "City required";
//     if (!zip) e.zip = "Zip code required";

//     setErrors(e);
//     return Object.keys(e).length === 0;
//   };

//   const createPaymentOrder = async (orderMetadata) => {
//     const cleanPhone = orderMetadata.phone.replace(/\D/g, "").slice(-10);

//     const res = await fetch(`${api}/api/payment/create`, {
//       method: "POST",
//       headers: { "Content-Type": "application/json" },

//       credentials: "include",

//       body: JSON.stringify({
//         amount: Number(orderMetadata.total),
//         orderId: "KAVYASS_" + Date.now(),

//         customer: {
//           id: orderMetadata.userId,
//           email: orderMetadata.email.trim(),
//           phone: cleanPhone,
//         },

//         metadata: {
//           items: orderMetadata.items.map((i) => ({
//             product: typeof i.product === "object" ? i.product._id : i.product,
//             quantity: i.quantity,
//           })),

//           userId: orderMetadata.userId,
//           customerName: orderMetadata.customerName,
//           address: orderMetadata.address,
//           subtotal: orderMetadata.subtotal,
//           shipping: orderMetadata.shipping,
//         },
//       }),
//     });

//     const data = await res.json();
//     if (!res.ok) throw new Error(data.message || "Server error");

//     return data;
//   };

//   // SUBMIT
//   const handleSubmit = async (e) => {
//     e.preventDefault();
//     setMsg("");

//     if (!validate()) return;

//     if (!user) {
//       setMsg("Please login to continue");
//       return;
//     }

//     setLoading(true);

//     try {
//       const orderMetadata = {
//         items: cart,
//         customerName: `${first} ${last}`,
//         phone,
//         email,
//         address: `${street}, ${city}, ${zip}`,
//         userId: user._id,
//         subtotal,
//         shipping,
//         total,
//       };

//       const order = await createPaymentOrder(orderMetadata);

//       if (!order?.payment_session_id) {
//         throw new Error("Unable to initialize payment session.");
//       }

//       //  SAVE ADDRESS
//       if (saveAddress) {
//         await API.patch(`/api/auth/address`, {
//           first,
//           last,
//           phone,
//           street,
//           city,
//           zip,
//         });
//       }

//       const cashfree = window.Cashfree({ mode: "sandbox" });

//       cashfree.checkout({
//         paymentSessionId: order.payment_session_id,
//         redirectTarget: "_self",
//       });
//     } catch (err) {
//       console.error(err);
//       setMsg(err.message || "Payment initialization failed.");
//     } finally {
//       setLoading(false);
//     }
//   };

//   useEffect(() => {
//     const script = document.createElement("script");
//     script.src = "https://sdk.cashfree.com/js/v3/cashfree.js";
//     script.async = true;
//     document.body.appendChild(script);

//     return () => {
//       if (document.body.contains(script)) {
//         document.body.removeChild(script);
//       }
//     };
//   }, []);

//   return {
//     isInitialLoading,
//     saveAddress,
//     setSaveAddress,
//     email,
//     setEmail,
//     phone,
//     setPhone,
//     first,
//     setFirst,
//     last,
//     setLast,
//     street,
//     setStreet,
//     city,
//     setCity,
//     zip,
//     setZip,
//     errors,
//     loading,
//     msg,
//     subtotal,
//     shipping,
//     total,
//     handleSubmit,
//   };
// }

import { useState, useEffect } from "react";
import API from "../services/api";
import { useAuth } from "../Context/AuthContext";

export function useCheckout(cart) {
  const { user } = useAuth(); // ✅ use global user

  const [isInitialLoading, setIsInitialLoading] = useState(true);
  const [saveAddress, setSaveAddress] = useState(false);

  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [first, setFirst] = useState("");
  const [last, setLast] = useState("");
  const [street, setStreet] = useState("");
  const [city, setCity] = useState("");
  const [zip, setZip] = useState("");

  const [errors, setErrors] = useState({});
  const [loading, setLoading] = useState(false);
  const [msg, setMsg] = useState("");

  // 🧮 totals
  const subtotal = cart.reduce(
    (s, i) => s + (i.product?.price || 0) * (i.quantity || 0),
    0,
  );
  const shipping = subtotal > 0 ? 49 : 0;
  const total = subtotal + shipping;

  // ✅ Prefill from AuthContext user
  useEffect(() => {
    if (!user) {
      setIsInitialLoading(false);
      return;
    }

    if (user.address) {
      setFirst(user.address.first || "");
      setLast(user.address.last || "");
      setPhone(user.address.phone || "");
      setStreet(user.address.street || "");
      setCity(user.address.city || "");
      setZip(user.address.zip || "");
    }

    if (user.email) setEmail(user.email);

    setIsInitialLoading(false);
  }, [user]);

  // ✅ validation
  const validate = () => {
    const e = {};
    if (!email) e.email = "Email is required";
    else if (!/\S+@\S+\.\S+/.test(email)) e.email = "Enter a valid email";
    if (!phone) e.phone = "Phone is required";
    if (!first) e.first = "First name required";
    if (!street) e.street = "Address required";
    if (!city) e.city = "City required";
    if (!zip) e.zip = "Zip code required";

    setErrors(e);
    return Object.keys(e).length === 0;
  };

  // ✅ payment order
  const createPaymentOrder = async (orderMetadata) => {
    const cleanPhone = orderMetadata.phone.replace(/\D/g, "").slice(-10);

    const res = await API.post("/api/payment/create", {
      amount: Number(orderMetadata.total),
      orderId: "KAVYASS_" + Date.now(),

      customer: {
        id: orderMetadata.userId,
        email: orderMetadata.email.trim(),
        phone: cleanPhone,
      },

      metadata: {
        items: orderMetadata.items.map((i) => ({
          product: typeof i.product === "object" ? i.product._id : i.product,
          quantity: i.quantity,
        })),

        userId: orderMetadata.userId,
        customerName: orderMetadata.customerName,
        address: orderMetadata.address,
        subtotal: orderMetadata.subtotal,
        shipping: orderMetadata.shipping,
      },
    });

    return res.data;
  };

  // ✅ submit
  const handleSubmit = async (e) => {
    e.preventDefault();
    setMsg("");

    if (!validate()) return;

    if (!user) {
      setMsg("Please login to continue");
      return;
    }

    setLoading(true);

    try {
      const orderMetadata = {
        items: cart,
        customerName: `${first} ${last}`,
        phone,
        email,
        address: `${street}, ${city}, ${zip}`,
        userId: user._id,
        subtotal,
        shipping,
        total,
      };

      const order = await createPaymentOrder(orderMetadata);

      if (!order?.payment_session_id) {
        throw new Error("Unable to initialize payment session.");
      }

      // ✅ save address
      if (saveAddress) {
        await API.patch("/api/auth/address", {
          first,
          last,
          phone,
          street,
          city,
          zip,
        });
      }

      const cashfree = window.Cashfree({ mode: "sandbox" });

      cashfree.checkout({
        paymentSessionId: order.payment_session_id,
        redirectTarget: "_self",
      });
    } catch (err) {
      console.error(err);
      setMsg(err.message || "Payment initialization failed.");
    } finally {
      setLoading(false);
    }
  };

  // ✅ load cashfree script
  useEffect(() => {
    const script = document.createElement("script");
    script.src = "https://sdk.cashfree.com/js/v3/cashfree.js";
    script.async = true;
    document.body.appendChild(script);

    return () => document.body.removeChild(script);
  }, []);

  return {
    isInitialLoading,
    saveAddress,
    setSaveAddress,
    email,
    setEmail,
    phone,
    setPhone,
    first,
    setFirst,
    last,
    setLast,
    street,
    setStreet,
    city,
    setCity,
    zip,
    setZip,
    errors,
    loading,
    msg,
    subtotal,
    shipping,
    total,
    handleSubmit,
  };
}
