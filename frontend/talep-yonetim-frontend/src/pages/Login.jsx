import { useState } from "react";
import api from "../services/api";
import { useNavigate } from "react-router-dom";

function Login() {
  const [eposta, setEposta] = useState("");
  const [sifre, setSifre] = useState("");
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();

  const girisYap = async (e) => {
    e.preventDefault();
    setLoading(true);

    try {
      const res = await api.post("/Kimlik/giris", { eposta, sifre });
      localStorage.setItem("token", res.data.token);
      navigate("/talepler");
    } catch {
      alert("E-posta veya şifre hatalı");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div style={styles.wrapper}>
      <div style={styles.overlay}></div>

      <div style={styles.card}>
        <h1 style={styles.logo}>Talep Paneli</h1>
        <p style={styles.subtitle}>Destek sistemine giriş yapın</p>

        <form onSubmit={girisYap} style={{ width: "100%" }}>
          <div style={styles.inputGroup}>
            <label style={styles.label}>E-posta</label>
            <input
              type="email"
              value={eposta}
              onChange={(e) => setEposta(e.target.value)}
              required
              style={styles.input}
              placeholder="ornek@mail.com"
            />
          </div>

          <div style={styles.inputGroup}>
            <label style={styles.label}>Şifre</label>
            <input
              type="password"
              value={sifre}
              onChange={(e) => setSifre(e.target.value)}
              required
              style={styles.input}
              placeholder="••••••••"
            />
          </div>

          <button type="submit" style={styles.button} disabled={loading}>
            {loading ? "Giriş Yapılıyor..." : "Giriş Yap"}
          </button>
        </form>
      </div>
    </div>
  );
}

const styles = {
  wrapper: {
    height: "100vh",
    display: "flex",
    justifyContent: "center",
    alignItems: "center",
    background: "linear-gradient(135deg, #0f172a, #1e293b)",
    position: "relative"
  },

  overlay: {
    position: "absolute",
    width: "100%",
    height: "100%",
    background:
      "radial-gradient(circle at 30% 30%, rgba(59,130,246,0.3), transparent 40%), radial-gradient(circle at 70% 70%, rgba(99,102,241,0.3), transparent 40%)",
    filter: "blur(100px)"
  },

  card: {
    position: "relative",
    width: 420,
    padding: 40,
    borderRadius: 20,
    background: "rgba(255,255,255,0.05)",
    backdropFilter: "blur(30px)",
    border: "1px solid rgba(255,255,255,0.1)",
    boxShadow: "0 20px 60px rgba(0,0,0,0.4)",
    display: "flex",
    flexDirection: "column",
    alignItems: "center",
    color: "white",
    zIndex: 2
  },

  logo: {
    fontSize: 26,
    fontWeight: 600,
    marginBottom: 10
  },

  subtitle: {
    fontSize: 14,
    opacity: 0.7,
    marginBottom: 30
  },

  inputGroup: {
    width: "100%",
    marginBottom: 20
  },

  label: {
    fontSize: 13,
    opacity: 0.8
  },

  input: {
    marginTop: 6,
    width: "100%",
    padding: 12,
    borderRadius: 10,
    border: "1px solid rgba(255,255,255,0.2)",
    background: "rgba(255,255,255,0.08)",
    color: "white",
    fontSize: 14,
    outline: "none"
  },

  button: {
    width: "100%",
    padding: 12,
    marginTop: 10,
    borderRadius: 10,
    border: "none",
    background: "linear-gradient(90deg, #3b82f6, #6366f1)",
    color: "white",
    fontWeight: 500,
    fontSize: 15,
    cursor: "pointer",
    transition: "0.3s"
  }
};

export default Login;
