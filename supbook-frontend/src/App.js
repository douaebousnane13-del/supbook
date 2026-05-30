import { useState } from "react";
import Inscription from "./pages/Inscription";
import Connexion from "./pages/Connexion";
import Bibliotheque from "./pages/Bibliotheque";
import Auteurs from "./pages/Auteurs";
import Collections from "./pages/Collections";

function App() {
  const token = localStorage.getItem("token");
  const [page, setPage] = useState(token ? "bibliotheque" : "connexion");

  if (page === "inscription") {
    return <Inscription allerVers={setPage} />;
  }

  if (page === "auteurs" && token) {
    return <Auteurs allerVers={setPage} />;
  }

  if (page === "collections" && token) {
    return <Collections allerVers={setPage} />;
  }

  if (page === "bibliotheque" && token) {
    return <Bibliotheque allerVers={setPage} />;
  }

  return <Connexion allerVers={setPage} />;
}

export default App;