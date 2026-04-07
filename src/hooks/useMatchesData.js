import { useState, useEffect } from "react";

export const useMatchesData = (kodeLiga) => {
  const [upComingMatches, setUpcomingMatches] = useState([]);
  const [finishedMatches, setFinishedMatches] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchMatches = async () => {
      setLoading(true);
      try {
        const response = await fetch(`/v4/competitions/${kodeLiga}/matches`, {
          headers: { "X-Auth-Token": "e7717f1bb7eb4e32b42448d99432a3a5" },
        });
        const data = await response.json();
        if (data.matches) {
          const sekarang = new Date();

          const selesai = data.matches
            .filter((match) => match.status === "FINISHED")
            .sort((a, b) => new Date(b.utcDate) - new Date(a.utcDate));

          const akanDatang = data.matches
            .filter(
              (match) =>
                match.status === "SCHEDULED" || match.status === "TIMED",
            )
            .filter((match) => new Date(match.utcDate) >= sekarang)
            .sort((a, b) => new Date(a.utcDate) - new Date(b.utcDate));

          setUpcomingMatches(akanDatang);
          setFinishedMatches(selesai);
        }
      } catch (e) {
        console.error(`Gagal mengambil data pertanding; ${e}`);
      } finally {
        setLoading(false);
      }
    };
    if (kodeLiga) {
      fetchMatches();
    }
  }, [kodeLiga]);
  return { upComingMatches, finishedMatches, loading };
};
