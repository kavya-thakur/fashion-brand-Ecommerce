import { useEffect, useState } from "react";
import { getSingleProduct } from "../services/product.service";

export const useProduct = (id) => {
  const [product, setProduct] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    if (!id) return;

    let mounted = true;

    setProduct(null);
    setLoading(true);
    setError(null);

    async function fetchProduct() {
      try {
        const data = await getSingleProduct(id);

        if (!mounted) return;

        setProduct(data.product || data);
      } catch (err) {
        console.log(err);
        if (mounted) setError("Failed to load product");
      } finally {
        if (mounted) setLoading(false);
      }
    }

    fetchProduct();

    return () => {
      mounted = false;
    };
  }, [id]);

  return { product, loading, error };
};
