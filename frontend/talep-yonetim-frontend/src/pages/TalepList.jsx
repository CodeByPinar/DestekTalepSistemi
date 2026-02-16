import { useEffect, useState } from "react";
import api from "../services/api";
import { Link } from "react-router-dom";

function TalepList() {
  const [talepler, setTalepler] = useState([]);
  const [arama, setArama] = useState("");
  const [filtre, setFiltre] = useState("Hepsi");
  const [modal, setModal] = useState(false);
  const [baslik, setBaslik] = useState("");
  const [aciklama, setAciklama] = useState("");

  useEffect(() => {
    yukle();
  }, []);

  const yukle = async () => {
    const res = await api.get("/Talepler");
    setTalepler(res.data);
  };

  const filtrelenmis = talepler.filter(t => {
    const aramaMatch = t.baslik
      .toLowerCase()
      .includes(arama.toLowerCase());

    const durumMatch =
      filtre === "Hepsi" || t.durum === filtre;

    return aramaMatch && durumMatch;
  });

  const toplam = talepler.length;
  const acik = talepler.filter(t => t.durum === "Açık").length;
  const kapali = talepler.filter(t => t.durum === "Kapalı").length;

  const durumSinif = (durum) => {
    if (durum === "Açık") return "badge acik";
    if (durum === "Kapalı") return "badge kapali";
    return "badge beklemede";
  };

  return (
    <>
      <h2 style={{ marginBottom: 20 }}>Dashboard</h2>

      <div className="stats-grid">
        <div className="stat-card">
          <h4>Toplam</h4>
          <h2>{toplam}</h2>
        </div>

        <div className="stat-card">
          <h4>Açık</h4>
          <h2 style={{ color: "#f59e0b" }}>{acik}</h2>
        </div>

        <div className="stat-card">
          <h4>Kapalı</h4>
          <h2 style={{ color: "#22c55e" }}>{kapali}</h2>
        </div>
      </div>

      <div style={{ display: "flex", gap: 10, marginBottom: 20 }}>
        <input
          placeholder="Ara..."
          value={arama}
          onChange={(e) => setArama(e.target.value)}
          style={{ padding: 8 }}
        />

        <select
          value={filtre}
          onChange={(e) => setFiltre(e.target.value)}
          style={{ padding: 8 }}
        >
          <option>Hepsi</option>
          <option>Açık</option>
          <option>Kapalı</option>
        </select>

        <button onClick={() => setModal(true)}>
          Yeni Talep
        </button>
      </div>

      {filtrelenmis.map(t => (
        <div className="card" key={t.id}>
          <h3>{t.baslik}</h3>
          <p style={{ color: "#94a3b8" }}>{t.aciklama}</p>

          <div style={{
            display: "flex",
            justifyContent: "space-between",
            marginTop: 15
          }}>
            <span className={durumSinif(t.durum)}>
              {t.durum}
            </span>

            <Link to={`/talepler/${t.id}`}>
              <button>Detay</button>
            </Link>
          </div>
        </div>
      ))}

      {modal && (
        <div className="modal-backdrop">
          <div className="modal">
            <h3>Yeni Talep</h3>

            <input
              placeholder="Başlık"
              value={baslik}
              onChange={(e) => setBaslik(e.target.value)}
            />

            <textarea
              placeholder="Açıklama"
              value={aciklama}
              onChange={(e) => setAciklama(e.target.value)}
              style={{ marginTop: 10 }}
            />

            <div style={{ marginTop: 15, display: "flex", gap: 10 }}>
              <button onClick={async () => {
                await api.post("/Talepler", {
                  baslik,
                  aciklama,
                  oncelik: "Orta"
                });

                setModal(false);
                yukle();
              }}>
                Kaydet
              </button>

              <button onClick={() => setModal(false)}>
                İptal
              </button>
            </div>
          </div>
        </div>
      )}
    </>
  );
}

export default TalepList;
