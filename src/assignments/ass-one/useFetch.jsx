import { useState, useEffect } from "react";

export default function useFetch(url) {
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    if (!url) return;

    async function getData() {
      setLoading(true);

      const res = await fetch(url);

      const result = await res.json();

      setData(result);
      setLoading(false);
    }

    getData();
  }, [url]);

  return { data, loading };
}
