import { useLocation, useNavigate } from "react-router-dom";
const MatchDetailPage = () => {
  const location = useLocation();
  const navigate = useNavigate();
  const matchData = location.state?.matchData;

  if (!matchData) {
    return (
      <div className="container">
        <div className="detail-center">
          <h2 style={{ color: "#dc3545" }}>Oops data hilang</h2>
          <p className="loading-text">
            Kamu merefresh halaman ya? Silahkan pilih ulang pertandingan dari
            jadwal
          </p>
          <button
            onClick={() => navigate("/pertandingan")}
            className="btn-liga btn-back"
            style={{ marginTop: "20px" }}
          >
            ⬅ Kembali
          </button>
        </div>
      </div>
    );
  }

  // if (loading) {
  //   return (
  //     <div className="container">
  //       <p
  //         className="loading-text"
  //         style={{ marginTop: "50px", textAlign: "center" }}
  //       >
  //         Menyiapkan laporan pandangan mata ... 🏟️
  //       </p>
  //     </div>
  //   );
  // }

  const match = matchData;
  const dateObj = new Date(match.utcDate);
  const tanggal = dateObj.toLocaleDateString("id-ID", {
    weekday: "long",
    day: "numeric",
    month: "long",
    year: "numeric",
  });
  const jamStr = dateObj.toLocaleTimeString("id-ID", {
    hour: "2-digit",
    minute: "2-digit",
  });
  const jamAngka = dateObj.getHours();

  let deskripsi;

  if (match.status === "FINISHED") {
    const pemenang = match.score.winner;
    if (pemenang === "DRAW") {
      deskripsi = `Pertandingan panas ini berakhir seri dengan skor ${match.score.fullTime.home} - ${match.score.fullTime.away}. kedua tim saling jual beli serrangan namun harus puas berbagi poin`;
    } else {
      const timMenang =
        pemenang === "HOME_TEAM"
          ? match.homeTeam.shortName
          : match.awayTeam.shortName;
      deskripsi = `Pertandingan yang sangat intens! Laga ini akhirnya dimenangkan oleh ${timMenang} dengan skor akhir ${match.score.fullTime.home} - ${match.score.fullTime.away}.`;
    }
  } else {
    const kalimatWaktu =
      jamAngka >= 17 || jamAngka < 5
        ? "Tentu ini akan menjadi malam yang panas di lapangan🔥"
        : "Apakah para pemain dapat bermain lebih bringas dari teriknya mentari☀️?";
    deskripsi = `Pertandingan ini bakalan sangata seru! Banyak dari ${match.homeTeam.shortName} yang menuntut kemenangan, namun ${match.awayTeam.shortName} pasti tidak akan menyerah begitu saja meski bermain tandang. Pertandingan krusial ini akan di selenggarakn pada ${tanggal} pukul ${jamStr} WIB. ${kalimatWaktu}`;
  }

  return (
    <div className="container">
      <button
        onClick={() => navigate(-1)}
        className="btn-liga"
        style={{ marginBottom: "20px" }}
      >
        ⬅ Kembali
      </button>

      <div className="detail-header">
        <h1>Match Center</h1>
        <p className="match-date-large">
          {tanggal} | {jamStr} WIB
        </p>
      </div>

      <div className="scoreboard-large">
        <div className="team-large">
          <img src={match.homeTeam.crest} alt="Home" />{" "}
          <h2>{match.homeTeam.shortName}</h2>
        </div>
        <div className="score-large">
          {match.status === "FINISHED"
            ? `${match.score.fullTime.home} - ${match.score.fullTime.away}`
            : "VS"}
        </div>
        <div className="team-large">
          <img src={match.awayTeam.crest} alt="Away" />{" "}
          <h2>{match.awayTeam.shortName}</h2>
        </div>
      </div>
      <div className="match-description-box">
        <h3 className="description-title">Laporan Pandangan Mata</h3>
        <p>{deskripsi}</p>
      </div>
    </div>
  );
};
export default MatchDetailPage;
