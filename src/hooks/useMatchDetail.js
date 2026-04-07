import { useState, useEffect } from "react";

export const useMatchDetail = (matchId) => {
  const [matchData, setMatchData] = useState(null);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    const fetchMatch = async () => {
      setLoading(true);
      try {
        const response = await fetch(`/v4/matches/${matchId}`, {
          headers: { "X-Auth-": "e7717f1bb7eb4e32b42448d99432a3a5" },
        });
        const data = await response.json();

        if (data && data.id) {
          setMatchData(data);
        } else {
          setMatchData(null);
        }
      } catch (e) {
        console.error(`Gagal mengambil data pertandingan: ${e}`);
        setMatchData(null);
      } finally {
        setLoading(false);
      }
    };
    if (matchId) {
      fetchMatch();
    }
  }, [matchId]);
  return { matchData, loading };
};
