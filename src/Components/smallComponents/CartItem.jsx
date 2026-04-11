import { motion } from "framer-motion";
import { Trash2, Plus, Minus } from "lucide-react";
import { useCart } from "../../Context/CartContext";
import API from "../../services/api";

export default function CartItem({ item }) {
  const { dispatch } = useCart();

  const handleRemove = async () => {
    try {
      const res = await API.delete(`/api/cart/${item.product._id}`, {
        data: { size: item.size },
        withCredentials: true,
      });

      dispatch({
        type: "SET",
        payload: res.data.cart.items.map((i) => ({
          product: i.product,
          quantity: i.quantity,
          size: i.size,
        })),
      });
    } catch (err) {
      console.log(err);
    }
  };

  const updateQty = async (newQty) => {
    if (newQty < 1) return;

    try {
      const res = await API.patch(`/api/cart/${item.product._id}`, {
        quantity: newQty,
        size: item.size,
      });

      dispatch({
        type: "SET",
        payload: res.data.cart.items.map((i) => ({
          product: i.product,
          quantity: i.quantity,
          size: i.size,
        })),
      });
    } catch (err) {
      console.log(err);
    }
  };

  return (
    <motion.div
      layout
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, x: -20 }}
      className="flex gap-6 pb-10 border-b border-neutral-100 group"
    >
      {/* IMAGE */}
      <div className="w-24 h-32 md:w-32 md:h-40 bg-neutral-50 flex-shrink-0 overflow-hidden rounded-sm">
        <img
          src={item.product.image}
          className="w-full h-full object-cover"
          alt={item.product.title}
        />
      </div>

      {/* CONTENT */}
      <div className="flex-1 flex flex-col justify-between py-1">
        <div className="flex justify-between items-start">
          <div className="space-y-1">
            <h2 className="text-sm md:text-lg uppercase tracking-tight font-medium text-black">
              {item.product.title}
            </h2>

            {/* SIZE */}
            <p className="text-[10px] md:text-xs text-neutral-400 uppercase tracking-widest">
              Size: <span className="text-black">{item.size}</span>
            </p>
          </div>

          <button
            onClick={handleRemove}
            className="text-neutral-300 hover:text-red-500 transition-colors cursor-pointer p-1"
          >
            <Trash2 size={18} strokeWidth={1.5} />
          </button>
        </div>

        {/* QUANTITY + PRICE */}
        <div className="flex items-center justify-between mt-4">
          <div className="flex items-center border border-neutral-200 rounded-full px-1 py-1">
            <button
              onClick={() => updateQty(item.quantity - 1)}
              className="w-8 h-8 flex items-center justify-center hover:bg-neutral-50 rounded-full cursor-pointer transition-colors"
            >
              <Minus size={14} />
            </button>

            <span className="text-xs font-bold w-8 text-center">
              {item.quantity}
            </span>

            <button
              onClick={() => updateQty(item.quantity + 1)}
              className="w-8 h-8 flex items-center justify-center hover:bg-neutral-50 rounded-full cursor-pointer transition-colors"
            >
              <Plus size={14} />
            </button>
          </div>

          <p className="text-sm md:text-lg font-medium text-black">
            ₹{(item.product.price * item.quantity).toLocaleString()}
          </p>
        </div>
      </div>
    </motion.div>
  );
}
