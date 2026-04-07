// klasemen table componen
const KlasemenTable = ({ loading, dataTampil, onTeamClick }) => {
  if (loading) {
    return (
      <p className="loading-text">Sedang mengambil data dari lapangan...</p>
    );
  }

  return (
    <table className="klasemen-table">
      <thead>
        <tr>
          <th>Pos</th>
          <th>Klub</th>
          <th>Main</th>
          <th>M</th>
          <th>S</th>
          <th>K</th>
          <th>Poin</th>
        </tr>
      </thead>
      <tbody>
        {dataTampil.length > 0 ? (
          dataTampil.map((tim) => (
            <tr
              key={tim.team.id}
              onClick={() => onTeamClick(tim)}
              style={{ cursor: "pointer" }}
            >
              <td>{tim.position}</td>
              <td className="klub-name">
                <img src={tim.team.crest} alt="logo" width="20" />
                {tim.team.name}
              </td>
              <td>{tim.playedGames}</td>
              <td>{tim.won}</td>
              <td>{tim.draw}</td>
              <td>{tim.lost}</td>
              <td>{tim.points}</td>
            </tr>
          ))
        ) : (
          <tr>
            <td colSpan="7" style={{ textAlign: "center", padding: "20px" }}>
              Klub tidak ditemukan di liga ini
            </td>
          </tr>
        )}
      </tbody>
    </table>
  );
};

export default KlasemenTable;
