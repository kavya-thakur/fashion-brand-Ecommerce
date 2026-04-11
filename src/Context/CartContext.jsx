import {
  createContext,
  useContext,
  useReducer,
  useMemo,
  useEffect,
} from "react";
import API from "../services/api";

const CartContext = createContext();

function reducer(state, action) {
  switch (action.type) {
    case "SET":
      return action.payload;

    case "CLEAR":
      return [];

    default:
      return state;
  }
}

export function CartProvider({ children }) {
  const [cart, dispatch] = useReducer(reducer, []);

  const fetchCart = async () => {
    try {
      const res = await API.get(`/api/cart`);

      dispatch({
        type: "SET",
        payload: (res.data.cart?.items || []).map((item) => ({
          product: item.product,
          quantity: item.quantity,
          size: item.size,
        })),
      });
    } catch (err) {
      console.log(err);
      dispatch({ type: "SET", payload: [] });
    }
  };

  useEffect(() => {
    fetchCart();
  }, []);

  const value = useMemo(() => {
    return { cart, dispatch, fetchCart };
  }, [cart]);

  return <CartContext.Provider value={value}>{children}</CartContext.Provider>;
}

export function useCart() {
  return useContext(CartContext);
}
