import { useState } from "react";
import { useCart } from "../Context/CartContext";
import toast from "react-hot-toast";
import { addToCartAPI } from "../services/product.service";
import { useLocation, useNavigate } from "react-router-dom";

export const useAddToCart = () => {
  const { dispatch } = useCart();
  const [adding, setAdding] = useState(false);
  const navigate = useNavigate();
  const location = useLocation();
  const addToCart = async (product) => {
    if (!product) return;

    if (!product.size) {
      toast.error("Please select a size");
      return;
    }

    try {
      setAdding(true);

      const res = await addToCartAPI(
        product.productId,
        product.quantity,
        product.size,
      );

      dispatch({
        type: "SET",
        payload: res.data.cart.items.map((item) => ({
          product: item.product,
          quantity: item.quantity,
          size: item.size || "M",
        })),
      });

      toast.success("Added to Bag");
    } catch (err) {
      console.error(err);

      const status = err.response?.status;

      if (status === 401) {
        toast.error("Please login to continue");

        // 🔥 redirect with return path
        navigate(`/login?redirect=${location.pathname}`);
      } else {
        toast.error("Failed to add product");
      }
    } finally {
      setTimeout(() => setAdding(false), 800);
    }
  };

  return { addToCart, adding };
};
