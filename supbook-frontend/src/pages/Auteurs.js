import { useState, useEffect } from "react";
import { getAuteurs, ajouterAuteur, supprimerAuteur } from "../services/api";

const SERIF = "'Playfair Display', serif";

function Auteurs({ allerVers }) {
  const [auteurs, setAuteurs] = useState([]);
  const [nom, setNom] = useState("");
  const [prenom, setPrenom] = useState("");
  const [afficherFormulaire, setAfficherFormulaire] = useState(false);
  const [succes, setSucces] = useState("");
  const [erreur, setErreur] = useState("");

  useEffect(() => {
    chargerAuteurs();
  }, []);

  async function chargerAuteurs() {
    const data = await getAuteurs();
    if (data.data) setAuteurs(data.data);
  }

  async function handleAjouterAuteur(e) {
    e.preventDefault();
    setErreur("");
    const data = await ajouterAuteur(nom, prenom);
    if (data.data) {
      setSucces("Auteur ajouté !");
      setNom("");
      setPrenom("");
      setAfficherFormulaire(false);
      chargerAuteurs();
      setTimeout(() => setSucces(""), 3000);
    } else {
      setErreur("Erreur lors de l'ajout de l'auteur");
      setTimeout(() => setErreur(""), 3000);
    }
  }

  async function handleSupprimerAuteur(documentId) {
    if (!window.confirm("Êtes-vous sûr de vouloir supprimer cet auteur ?")) return;
    await supprimerAuteur(documentId);
    setSucces("Auteur supprimé !");
    chargerAuteurs();
    setTimeout(() => setSucces(""), 3000);
  }

  const btnStyle = (primary) => ({
    fontFamily: SERIF,
    fontWeight: "700",
    fontSize: "14px",
    borderRadius: "6px",
    cursor: "pointer",
    padding: "7px 16px",
    border: primary ? "none" : "1px solid #d1d5db",
    background: primary ? "#1a1a2e" : "transparent",
    color: primary ? "white" : "#374151",
  });

  return (
    <div style={{ minHeight: "100vh", background: "#f9f6f2" }}>

      {succes && (
        <div style={{ position: "fixed", bottom: "24px", right: "24px", zIndex: 2000, background: "white", border: "1px solid #e5e7eb", borderLeft: "4px solid #1a1a2e", color: "#1a1a2e", padding: "14px 20px", borderRadius: "8px", fontSize: "14px", fontWeight: "700", fontFamily: SERIF, boxShadow: "0 4px 20px rgba(0,0,0,0.12)", minWidth: "220px" }}>
          {succes}
        </div>
      )}
      {erreur && (
        <div style={{ position: "fixed", bottom: "24px", right: "24px", zIndex: 2000, background: "white", border: "1px solid #e5e7eb", borderLeft: "4px solid #991b1b", color: "#991b1b", padding: "14px 20px", borderRadius: "8px", fontSize: "14px", fontWeight: "700", fontFamily: SERIF, boxShadow: "0 4px 20px rgba(0,0,0,0.12)", minWidth: "220px" }}>
          {erreur}
        </div>
      )}

      <nav style={{ background: "#fff", borderBottom: "1px solid #e5e7eb", padding: "0 40px", height: "60px", display: "flex", alignItems: "center", justifyContent: "space-between" }}>
        <span style={{ fontSize: "22px", fontWeight: "800", color: "#1a1a2e", fontFamily: SERIF }}>SupBook</span>
        <button onClick={() => allerVers("bibliotheque")} style={btnStyle(false)}>
          Retour à la bibliothèque
        </button>
      </nav>

      <div style={{ maxWidth: "1000px", margin: "0 auto", padding: "32px 24px" }}>
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: "28px", flexWrap: "wrap", gap: "12px" }}>
          <div>
            <h2 style={{ fontSize: "28px", fontWeight: "800", color: "#1a1a2e", fontFamily: SERIF, marginBottom: "6px" }}>Auteurs</h2>
            <p style={{ fontFamily: SERIF, fontSize: "13px", color: "#9ca3af" }}>{auteurs.length} auteur{auteurs.length !== 1 ? "s" : ""}</p>
          </div>
          <button onClick={() => setAfficherFormulaire(!afficherFormulaire)} style={{ ...btnStyle(true), padding: "10px 22px" }}>
            {afficherFormulaire ? "Annuler" : "+ Ajouter un auteur"}
          </button>
        </div>

        {afficherFormulaire && (
          <div style={{ background: "white", padding: "28px", marginBottom: "28px", borderRadius: "12px", border: "1px solid #e5e7eb", boxShadow: "0 1px 6px rgba(0,0,0,0.06)" }}>
            <h3 style={{ marginBottom: "20px", fontSize: "20px", color: "#1a1a2e", fontFamily: SERIF }}>Nouvel auteur</h3>
            <form onSubmit={handleAjouterAuteur}>
              <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "16px" }}>
                <div>
                  <label style={{ fontSize: "13px", fontWeight: "700", color: "#374151", display: "block", marginBottom: "6px", fontFamily: SERIF }}>Nom *</label>
                  <input type="text" value={nom} onChange={(e) => setNom(e.target.value)} required style={{ width: "100%", padding: "10px 14px", border: "1px solid #d1d5db", borderRadius: "8px", fontSize: "14px", fontFamily: SERIF, boxSizing: "border-box" }} />
                </div>
                <div>
                  <label style={{ fontSize: "13px", fontWeight: "700", color: "#374151", display: "block", marginBottom: "6px", fontFamily: SERIF }}>Prénom</label>
                  <input type="text" value={prenom} onChange={(e) => setPrenom(e.target.value)} style={{ width: "100%", padding: "10px 14px", border: "1px solid #d1d5db", borderRadius: "8px", fontSize: "14px", fontFamily: SERIF, boxSizing: "border-box" }} />
                </div>
              </div>
              <button type="submit" style={{ ...btnStyle(true), marginTop: "20px", padding: "11px 28px" }}>
                Ajouter
              </button>
            </form>
          </div>
        )}

        {auteurs.length === 0 && (
          <div style={{ textAlign: "center", padding: "60px", background: "white", borderRadius: "12px", border: "1px solid #e5e7eb" }}>
            <p style={{ color: "#6b7280", fontSize: "15px", fontFamily: SERIF }}>Aucun auteur pour l'instant</p>
          </div>
        )}

        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(240px, 1fr))", gap: "16px" }}>
          {auteurs.map((auteur) => (
            <div key={auteur.id}
              style={{ background: "white", borderRadius: "10px", padding: "20px", border: "1px solid #e5e7eb", boxShadow: "0 1px 4px rgba(0,0,0,0.05)", display: "flex", justifyContent: "space-between", alignItems: "center", transition: "box-shadow 0.2s" }}
              onMouseEnter={(e) => e.currentTarget.style.boxShadow = "0 4px 16px rgba(0,0,0,0.10)"}
              onMouseLeave={(e) => e.currentTarget.style.boxShadow = "0 1px 4px rgba(0,0,0,0.05)"}
            >
              <div style={{ display: "flex", alignItems: "center", gap: "12px" }}>
                <div style={{ width: "40px", height: "40px", borderRadius: "50%", background: "#1a1a2e", display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0 }}>
                  <span style={{ color: "#f9f6f2", fontSize: "14px", fontWeight: "700", fontFamily: SERIF }}>
                    {auteur.prenom ? auteur.prenom[0] : auteur.nom[0]}
                  </span>
                </div>
                <p style={{ fontWeight: "700", fontSize: "15px", color: "#1a1a2e", fontFamily: SERIF }}>{auteur.prenom} {auteur.nom}</p>
              </div>
              <button
                onClick={() => handleSupprimerAuteur(auteur.documentId)}
                style={{ background: "white", color: "#9ca3af", border: "1px solid #e5e7eb", padding: "6px 12px", borderRadius: "6px", fontSize: "13px", fontFamily: SERIF, cursor: "pointer" }}
              >
                Supprimer
              </button>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

export default Auteurs;