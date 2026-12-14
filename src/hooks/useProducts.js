
import { useEffect, useState } from "react";
import axios from "axios";
import {
  fetchProducts,
  fetchProductsByCategory,
} from "../api/products";

export function useProducts({ category = "", limit = 12, skip = 0 } = {}) {
  const [products, setProducts] = useState([]);
  const [total, setTotal] = useState(0);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const controller = new AbortController();

    async function loadProducts() {
      setLoading(true);
      setError(null);

      try {
        const options = { limit, skip, signal: controller.signal };

        const data = category
          ? await fetchProductsByCategory(category, options)
          : await fetchProducts(options);

        setProducts(data.products);
        setTotal(data.total);
      } catch (err) {
        if (!axios.isCancel(err) && err.code !== "ERR_CANCELED") {
          setError(err.message);
        }
      } finally {
        if (!controller.signal.aborted) setLoading(false);
      }
    }

    loadProducts();
    return () => controller.abort();
  }, [category, limit, skip]);

  return { products, setProducts, total, loading, error };
}
