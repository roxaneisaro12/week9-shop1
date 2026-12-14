
import { useEffect, useState } from "react";
import axios from "axios";
import { fetchProduct } from "../api/products";

export function useProduct(id) {
  const [product, setProduct] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    if (!id) return;

    const controller = new AbortController();

    async function loadProduct() {
      setLoading(true);
      setError(null);

      try {
        const data = await fetchProduct(id, { signal: controller.signal });
        setProduct(data);
      } catch (err) {
        if (!axios.isCancel(err) && err.code !== "ERR_CANCELED") {
          setError(err.message);
        }
      } finally {
        if (!controller.signal.aborted) setLoading(false);
      }
    }

    loadProduct();

    return () => controller.abort();
  }, [id]);

  return { product, loading, error };
}
