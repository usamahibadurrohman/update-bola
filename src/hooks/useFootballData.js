import { useState, useEffect } from "react";

export const useFootballData = (kodeLiga) => {
  const [klasemen, setKlasemen] = useState([]);
  const [loading, setLoading] = useState(true);
  useEffect(() => {
    const ambilDataBola = async () => {
      setLoading(true);
      try {
        const response = await fetch(
          `${import.meta.env.VITE_API_BASE_URL}/api/klasemen/${kodeLiga}`,
        );
        const data = await response.json();

        if (data.standings) {
          setKlasemen(data.standings[0].table);
        }
      } catch (e) {
        console.log("Gagal mengambil data : " + e);
      } finally {
        setLoading(false);
      }
    };
    if (kodeLiga) {
      ambilDataBola();
    }
  }, [kodeLiga]);

  return { klasemen, loading };
};
