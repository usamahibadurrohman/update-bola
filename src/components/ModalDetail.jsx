// modal detail component
import React from "react";

const ModalDetail = ({ tim, bio, loadingBio, onClose }) => {
  if (!tim) return null;

  return (
    <div className="modal-overlay" onClick={onClose}>
      <div className="modal-content" onClick={(e) => e.stopPropagation()}>
        <button className="btn-close" onClick={onClose}>
          X
        </button>
        <div className="modal-header">
          <img src={tim.team.crest} alt="logo" width="80" />
          <div>
            <h2 style={{ margin: 0 }}>{tim.team.name}</h2>
            <p style={{ margin: 0, fontWeight: "bold", color: "#666" }}>
              Posisi Klasemen {tim.position}
            </p>
          </div>
        </div>
        <div className="modal-body">
          {loadingBio ? (
            <p style={{ fontStyle: "italic", textAlign: "center" }}>
              Menggali arsip Wikipedia
            </p>
          ) : (
            <p>{bio}</p>
          )}
          <hr />

          <div
            style={{
              display: "flex",
              justifyContent: "space-between",
              textAlign: "center",
            }}
          >
            <div>
              <small>Pertandingan Dimainkan</small>
              <br />
              <strong>{tim.playedGames}</strong>
            </div>
            <div>
              <small>Menang</small>
              <br />
              <strong>{tim.won}</strong>
            </div>
            <div>
              <small>Seri</small>
              <br />
              <strong>{tim.draw}</strong>
            </div>
            <div>
              <small>Kalah</small>
              <br />
              <strong>{tim.lost}</strong>
            </div>
            <div>
              <small>Poin</small>
              <br />
              <strong style={{ color: "red" }}>{tim.points}</strong>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ModalDetail;
