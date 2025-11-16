import { useEffect, useState } from "react";
import { FurnitureItem } from "app/shared/schema";

export function useFurnitureItems() {
  const [data, setData] = useState<FurnitureItem[] | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    async function fetchItems() {
      try {
        const res = await fetch("/api/items");

        if (!res.ok) throw new Error(`HTTP ${res.status}`);

        const json = await res.json();
        setData(json);
      } catch (err: any) {
        setError(err.message || "Failed to fetch");
      } finally {
        setIsLoading(false);
      }
    }

    fetchItems();
  }, []);

  return { data, isLoading, error };
}
