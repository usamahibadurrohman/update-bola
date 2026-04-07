import { useState, useEffect } from "react";

export const useFootballData = (kodeLiga) => {
  const [klasemen, setKlasemen] = useState([]);
  const [loading, setLoading] = useState(true);
  useEffect(() => {
    const ambilDataBola = async () => {
      setLoading(true);
      try {
        const response = await fetch(`/v4/competitions/${kodeLiga}/standings`, {
          headers: { "X-Auth-Token": "e7717f1bb7eb4e32b42448d99432a3a5" },
        });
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

  return {klasemen, loading};
};
