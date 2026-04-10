// app jsx di src

import { Routes, Route } from "react-router-dom";
import Navbar from "./components/Navbar";
import KlasemenPage from "./pages/KlasemenPage";
import PertandinganPage from "./pages/PertandinganPage";
import MatchDetailPage from "./pages/MatchDetailPage";
import LoginPage from "./pages/LoginPage";
import RegisterPage from "./pages/RegisterPage";

function App() {
  return (
    <>
      <Navbar />
      <Routes>
        <Route path="/" element={<KlasemenPage />} />
        <Route path="/pertandingan" element={<PertandinganPage />} />
        <Route path="/pertandingan/:id" element={<MatchDetailPage />} />
        <Route path="/login" element={<LoginPage />} />
        <Route path="/register" element={<RegisterPage />} />
      </Routes>
    </>
  );
}

export default App;
