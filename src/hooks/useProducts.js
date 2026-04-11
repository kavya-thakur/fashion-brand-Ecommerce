import { useEffect, useState, useCallback } from "react";
import { getProducts } from "../services/product.service";

export const useProducts = (gender, selectedCategories, selectedPrice) => {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);

  const buildQuery = useCallback(() => {
    const params = { gender };

    if (selectedCategories.length > 0) {
      params.category = selectedCategories.join(",");
    }

    if (selectedPrice) {
      params.minPrice = selectedPrice.min;

      if (selectedPrice.max !== Infinity) {
        params.maxPrice = selectedPrice.max;
      }
    }

    return params;
  }, [gender, selectedCategories, selectedPrice]);

  useEffect(() => {
    let mounted = true;
    setLoading(true);

    async function fetchProducts() {
      try {
        const data = await getProducts(buildQuery());

        if (!mounted) return;

        setProducts(data.products || []);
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
  }, [buildQuery]);

  return { products, loading, setLoading };
};
