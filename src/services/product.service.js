import axios from "axios";

const PRODUCT_URL = "http://localhost:3000/api/products";
const CART_URL = "http://localhost:3000/api/cart";

export const getProducts = async (params) => {
  try {
    const res = await axios.get(PRODUCT_URL, { params });
    return res.data;
  } catch (error) {
    console.log(error);
    throw error.response?.data || error.message;
  }
};

export const getSingleProduct = async (id) => {
  try {
    const res = await axios.get(`${PRODUCT_URL}/${id}`);
    return res.data;
  } catch (error) {
    console.log(error);
    throw error.response?.data || error.message;
  }
};

export const addToCartAPI = (productId, quantity = 1, size) => {
  return axios.post(
    CART_URL,
    {
      productId,
      quantity,
      size,
    },
    { withCredentials: true },
  );
};
