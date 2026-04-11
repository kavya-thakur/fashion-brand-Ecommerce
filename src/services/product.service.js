import API from "./api";

// PRODUCTS
export const getProducts = async (params) => {
  try {
    const res = await API.get("/api/products", { params });
    return res.data;
  } catch (error) {
    console.log(error);
    throw error.response?.data || error.message;
  }
};

export const getSingleProduct = async (id) => {
  try {
    const res = await API.get(`/api/products/${id}`);
    return res.data;
  } catch (error) {
    console.log(error);
    throw error.response?.data || error.message;
  }
};

// CART
export const addToCartAPI = (productId, quantity = 1, size) => {
  return API.post("/api/cart", {
    productId,
    quantity,
    size,
  });
};
