import { BrowserRouter, Routes, Route } from "react-router-dom";
import Login from "./pages/Login";
import TalepList from "./pages/TalepList";
import TalepDetay from "./pages/TalepDetay";
import Layout from "./Layout";

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Login />} />

        <Route path="/talepler" element={
          <Layout>
            <TalepList />
          </Layout>
        } />

        <Route path="/talepler/:id" element={
          <Layout>
            <TalepDetay />
          </Layout>
        } />
      </Routes>
    </BrowserRouter>
  );
}

export default App;
