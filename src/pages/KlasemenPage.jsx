// app jsx
import { useState } from "react";
import "../App.css";
import KlasemenTablen from "../components/KlasemenTable";
import ModalDetail from "../components/ModalDetail";
import { useFootballData } from "../hooks/useFootballData";
import { useTeamDetail } from "../hooks/useTeamDetail";
function KlasemenPage() {
  const [kodeLiga, setKodeLiga] = useState("SA");
  const [cariKlub, setCariKlub] = useState("");
  const [batasData, setBatasData] = useState(10);
  const { klasemen, loading } = useFootballData(kodeLiga);
  const [timTerpilih, setTimTerpilih] = useState(null);
  const namaKlubWiki = timTerpilih ? timTerpilih.team.name : "";
  const { bio, loadingBio } = useTeamDetail(namaKlubWiki);

  const klasemenFilter = klasemen.filter((tim) =>
    tim.team.name.toLowerCase().includes(cariKlub.toLowerCase()),
  );

  const dataTampil = klasemenFilter.slice(0, batasData);

  const handleCari = (e) => {
    setCariKlub(e.target.value);
    setBatasData(10);
  };

  return (
    <div className="container">
      <h1>Update Bola</h1>

      <div style={{ marginBottom: "20px" }}>
        <button
          onClick={() => setKodeLiga("SA")}
          className={`btn-liga ${kodeLiga === "SA" ? "active" : "inactive"}`}
        >
          Serie A
        </button>
        <button
          onClick={() => setKodeLiga("PL")}
          className={`btn-liga ${kodeLiga === "PL" ? "active" : "inactive"}`}
        >
          Premier League
        </button>
        <button
          onClick={() => setKodeLiga("PD")}
          className={`btn-liga ${kodeLiga === "PD" ? "active" : "inactive"}`}
        >
          La Liga
        </button>
      </div>
      <h2>
        Klasemen{" "}
        {kodeLiga === "SA"
          ? "Serie A"
          : kodeLiga === "PL"
            ? "Premier League"
            : "La liga"}
      </h2>

      <div style={{ marginBottom: "15px", textAlign: "center" }}>
        <input
          type="text"
          placeholder="Cari Nama Klub"
          value={cariKlub}
          onChange={handleCari}
          style={{
            padding: "10px",
            width: "80%",
            maxWidth: "400px",
            borderRadius: "5px",
            border: "1px solid #ccc",
          }}
        />
      </div>
      <div className="table-wrapper">
        <KlasemenTablen
          loading={loading}
          dataTampil={dataTampil}
          onTeamClick={(tim) => setTimTerpilih(tim)}
        />
      </div>

      {klasemenFilter.length > batasData && !loading && (
        <div style={{ textAlign: "center", marginTop: "20px" }}>
          <button
            onClick={() => setBatasData(batasData + 10)}
            style={{
              padding: "10px 20px",
              backgroundColor: "#28a745",
              color: "white",
              border: "none",
              borderRadius: "5px",
              cursor: "pointer",
              fontWeight: "bold",
            }}
          >
            Tampilkan lebih banyak
          </button>
        </div>
      )}

      {batasData > 10 && !loading && (
        <div style={{ textAlign: "center", marginTop: "20px" }}>
          <button
            style={{
              padding: "10px 20px",
              backgroundColor: "#28a745",
              color: "white",
              border: "none",
              borderRadius: "5px",
              cursor: "pointer",
              fontWeight: "bold",
            }}
            onClick={() => setBatasData(10)}
          >
            Tampilkan lebih sedikit
          </button>
        </div>
      )}
      <ModalDetail
        tim={timTerpilih}
        bio={bio}
        loadingBio={loadingBio}
        onClose={() => setTimTerpilih(null)}
      />
    </div>
  );
}
export default KlasemenPage;
