//
import { useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import axios from "axios";

const RegisterPage = () => {
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [errorMsg, setErrorMsg] = useState("");

  const navigate = useNavigate();

  const handleRegister = async (e) => {
    e.preventDefault();
    setErrorMsg("");

    try {
      await axios.post(`${import.meta.env.VITE_API_BASE_URL}/api/register`, {
        username,
        password,
      });
      alert("Pendaftaran sukses silahkan login");
      navigate("/login");
    } catch (error) {
      setErrorMsg(error.response?.data?.message || "Gagal nyambung server");
    }
  };
  return (
    <div className="auth-container">
      <div className="auth-box">
        <h2>Daftar Akun</h2>
        {errorMsg && <div className="error-msg">{errorMsg}</div>}
        <form onSubmit={handleRegister}>
          <div className="input-grup">
            <label>Username</label>
            <input
              type="text"
              value={username}
              onChange={(e) => setUsername(e.target.value)}
              required
            />
          </div>
          <div className="input-grup">
            <label>Password</label>
            <input
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              required
            />
          </div>

          <button type="submit" className="btn-auth">
            Daftar
          </button>
        </form>
        <p className="auth-swtich">
          Sudah punya akun? <Link to="/login">Masuk di sini</Link>
        </p>
      </div>
    </div>
  );
};
export default RegisterPage;
