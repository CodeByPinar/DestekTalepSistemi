import { useEffect, useRef, useState } from "react";
import { useParams } from "react-router-dom";
import api from "../services/api";
import { jwtDecode } from "jwt-decode";

function TalepDetay() {
  const { id } = useParams();
  const [talep, setTalep] = useState(null);
  const [mesajlar, setMesajlar] = useState([]);
  const [yeniMesaj, setYeniMesaj] = useState("");
  const mesajRef = useRef(null);

  const token = localStorage.getItem("token");
  const user = token ? jwtDecode(token) : null;
  const userId = user?.["http://schemas.xmlsoap.org/ws/2005/05/identity/claims/nameidentifier"];

  useEffect(() => {
    api.get(`/Talepler/${id}`).then(res => setTalep(res.data));
    yukleMesajlar();
  }, [id]);

  const yukleMesajlar = async () => {
    const res = await api.get(`/talepler/${id}/mesajlar`);
    setMesajlar(res.data);
  };

  useEffect(() => {
    if (mesajRef.current) {
      mesajRef.current.scrollTop = mesajRef.current.scrollHeight;
    }
  }, [mesajlar]);

  const mesajGonder = async () => {
    if (!yeniMesaj.trim()) return;

    await api.post(`/talepler/${id}/mesajlar`, `"${yeniMesaj}"`, {
      headers: { "Content-Type": "application/json" }
    });

    setYeniMesaj("");
    yukleMesajlar();
  };

  if (!talep) return null;

  return (
    <>
      <div className="card">
        <h2>{talep.baslik}</h2>
        <p style={{ color: "#94a3b8" }}>{talep.aciklama}</p>
      </div>

      <div className="card">
        <h3>Mesajlar</h3>

        <div
          ref={mesajRef}
          style={{ maxHeight: 400, overflowY: "auto", marginTop: 20 }}
        >
          {mesajlar.map(m => {
            const userMessage = m.gonderenKullaniciId == userId;
            const harf = user?.email?.charAt(0).toUpperCase();

            return (
              <div
                key={m.id}
                className={`message-row ${userMessage ? "user" : ""}`}
              >
                {!userMessage && <div className="avatar">D</div>}

                <div className={`message ${userMessage ? "user" : "support"}`}>
                  {m.mesaj}
                  <div className="message-time">
                    {new Date(m.olusturulmaTarihi).toLocaleString()}
                  </div>
                </div>

                {userMessage && <div className="avatar">{harf}</div>}
              </div>
            );
          })}
        </div>

        <div style={{ marginTop: 20 }}>
          <textarea
            rows="3"
            value={yeniMesaj}
            onChange={(e) => setYeniMesaj(e.target.value)}
            placeholder="Mesaj yaz..."
            style={{
              width: "100%",
              padding: 12,
              borderRadius: 8,
              border: "1px solid #334155",
              background: "#0f172a",
              color: "white"
            }}
          />

          <button style={{ marginTop: 10 }} onClick={mesajGonder}>
            Gönder
          </button>
        </div>
      </div>
    </>
  );
}

export default TalepDetay;
