import { useEffect, useState, useCallback } from "react";
import { getProducts } from "../services/product.service";

export const useProducts = (gender, selectedCategories, selectedPrice) => {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [currentPage, setCurrentPage] = useState(1);
  const [totalPages, setTotalPages] = useState(1);
  const [total, setTotal] = useState(0);

  const buildQuery = useCallback(() => {
    const params = {
      gender,
      page: currentPage,
      limit: 8,
    };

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
  }, [gender, selectedCategories, selectedPrice, currentPage]);

  useEffect(() => {
    setCurrentPage(1);
  }, [gender, selectedCategories, selectedPrice]);

  useEffect(() => {
    let mounted = true;

    setLoading(true);

    async function fetchProducts() {
      try {
        const data = await getProducts(buildQuery());

        if (!mounted) return;

        setProducts(data.products || []);
        setTotal(data.total || 0);

        setTotalPages(data.totalPages || 1);
      } catch (err) {
        console.log(err);
      } finally {
        if (mounted) {
          setLoading(false);
        }
      }
    }
    fetchProducts();

    return () => {
      mounted = false;
    };
  }, [buildQuery]);

  return {
    products,
    loading,
    currentPage,
    setCurrentPage,
    totalPages,
    loading,
    setLoading,
    total,
  };
};
