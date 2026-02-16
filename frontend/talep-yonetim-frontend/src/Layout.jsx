import { Link, useNavigate, useLocation } from "react-router-dom";

function Layout({ children }) {
  const navigate = useNavigate();
  const location = useLocation();

  const cikisYap = () => {
    localStorage.removeItem("token");
    navigate("/");
  };

  const aktifMi = (path) => location.pathname.startsWith(path);

  return (
    <div className="dashboard">
      <aside className="sidebar">
        <div className="logo">
          Talep Paneli
        </div>

        <nav>
          <Link
            to="/talepler"
            className={aktifMi("/talepler") ? "active" : ""}
          >
            Talepler
          </Link>
        </nav>

        <button className="logout" onClick={cikisYap}>
          Çıkış Yap
        </button>
      </aside>

      <main className="main">
        <header className="topbar">
          <div>Destek Yönetim Sistemi</div>
        </header>

        <div className="content">
          {children}
        </div>
      </main>
    </div>
  );
}

export default Layout;
