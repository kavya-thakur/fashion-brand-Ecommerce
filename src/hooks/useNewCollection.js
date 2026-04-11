import { useEffect, useState } from "react";
import { getProducts } from "../services/product.service";

let memoryCache = null;

export const useNewCollection = () => {
  const [products, setProducts] = useState(() => {
    if (memoryCache) return memoryCache;
    return [];
  });

  const [loading, setLoading] = useState(products.length === 0);

  useEffect(() => {
    let mounted = true;

    if (products.length > 0) return;

    async function fetchProducts() {
      try {
        const data = await getProducts();

        if (!mounted) return;

        const sliced = (data.products || []).slice(17, 25);

        memoryCache = sliced;
        setProducts(sliced);
      } catch (err) {
        console.log(err);
      } finally {
        if (mounted) setLoading(false);
      }
    }

    fetchProducts();

    return () => {
      mounted = false;
    };
  }, [products.length]);

  return { products, loading };
};
