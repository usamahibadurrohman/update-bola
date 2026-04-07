// app jsx di src

import { Routes, Route } from "react-router-dom";
import Navbar from "./components/Navbar";
import KlasemenPage from "./pages/KlasemenPage";
import PertandinganPage from "./pages/PertandinganPage";
import MatchDetailPage from "./pages/MatchDetailPage";

function App() {
  return (
    <>
      <Navbar />
      <Routes>
        <Route path="/" element={<KlasemenPage />} />
        <Route path="/pertandingan" element={<PertandinganPage />} />
        <Route path="/pertandingan/:id" element={<MatchDetailPage />} />
      </Routes>
    </>
  );
}

export default App;
