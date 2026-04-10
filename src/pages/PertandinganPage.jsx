// pertandingan page
import React from "react";
import { useMatchesData } from "../hooks/useMatchesData";
import { useNavigate } from "react-router-dom";
import { useState } from "react";

const MatchCard = ({ match }) => {
  const navigate = useNavigate();
  const dateObj = new Date(match.utcDate);
  const tanggal = dateObj.toLocaleDateString("id-ID", {
    weekday: "short",
    day: "numeric",
    month: "short",
    year: "numeric",
  });
  const jam = dateObj.toLocaleTimeString("id-ID", {
    hour: "2-digit",
    minute: "2-digit",
  });
  return (
    <div
      className="match-card"
      onClick={() =>
        navigate(`/pertandingan/${match.id}`, { state: { matchData: match } })
      }
      style={{ cursor: "pointer" }}
    >
      <div className="match-date">
        {tanggal} - {jam}
      </div>
      <div className="match-teams">
        <div className="team home">
          <img src={match.homeTeam.crest} alt="home" width="30" />
          <span>{match.homeTeam.shortName || match.homeTeam.name}</span>
        </div>
        <div className="score">
          {match.status === "FINISHED"
            ? `${match.score.fullTime.home} - ${match.score.fullTime.away}`
            : "VS"}
        </div>
        <div className="team away">
          <span>{match.awayTeam.shortName || match.awayTeam.name}</span>
          <img src={match.awayTeam.crest} alt="away" width="30" />
        </div>
      </div>
    </div>
  );
};

const PertandinganPage = () => {
  const [kodeLiga, setKodeLiga] = useState("SA");
  const [batasAkanDatang, setBatasAkanDatang] = useState(3);
  const [batasSelesai, setBatasSelesai] = useState(5);

  const { upComingMatches, finishedMatches, loadingMatches } =
    useMatchesData(kodeLiga);

  const gantiLiga = (liga) => {
    setKodeLiga(liga);
    setBatasAkanDatang(3);
    setBatasSelesai(5);
  };

  return (
    <div className="container">
      <h1>Jadwal Pertandingan</h1>
      <div style={{ marginBottom: "30px", textAlign: "center" }}>
        <button
          onClick={() => gantiLiga("SA")}
          className={`btn-liga ${kodeLiga === "SA" ? "active" : "inactive"}`}
        >
          Serie A
        </button>
        <button
          onClick={() => gantiLiga("PL")}
          className={`btn-liga ${kodeLiga === "PL" ? "active" : "inactive"}`}
        >
          Premier League
        </button>
        <button
          onClick={() => gantiLiga("PD")}
          className={`btn-liga ${kodeLiga === "PD" ? "active" : "inactive"}`}
        >
          La Liga
        </button>
      </div>
      {loadingMatches ? (
        <p className="loading-text">Sedang menyusun jadwal dari server</p>
      ) : (
        <>
          <div className="match-section">
            <h2 className="section-title">Akan Datang⏳</h2>
            {upComingMatches.length > 0 ? (
              <>
                {upComingMatches.slice(0, batasAkanDatang).map((match) => (
                  <MatchCard key={match.id} match={match} />
                ))}
                {batasAkanDatang < upComingMatches.length && (
                  <button
                    className="btn-load-more"
                    onClick={() => setBatasAkanDatang(upComingMatches.length)}
                  >
                    Lihat Semua jadwal mendatang
                  </button>
                )}
                {batasAkanDatang > 3 && (
                  <button
                    className="btn-load-less"
                    onClick={() => setBatasAkanDatang(3)}
                  >
                    Tutup jadwal
                  </button>
                )}
              </>
            ) : (
              <p style={{ textAlign: "center", color: "#666" }}>
                Tidak ada jadwal dalam waktu dekat
              </p>
            )}
          </div>
          <hr style={{ margin: "40px 0", border: "2px dashed #ccc" }} />
          <div className="match-section">
            <h2 className="section-title">Baru Selesai</h2>
            {finishedMatches.slice(0, batasSelesai).map((match) => (
              <MatchCard key={match.id} match={match} />
            ))}
            {batasSelesai < finishedMatches.length && (
              <button
                className="btn-load-more"
                onClick={() => setBatasSelesai(batasSelesai + 10)}
              >
                Tampilkan 10 lebih banyak
              </button>
            )}
          </div>
        </>
      )}
    </div>
  );
};
export default PertandinganPage;
