const API_URL = "http://localhost:1337/api";

function getToken() {
  return localStorage.getItem("token");
}

async function inscrire(nom, email, motDePasse) {
  try {
    const response = await fetch(API_URL + "/auth/local/register", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ username: nom, email: email, password: motDePasse }),
    });
    if (!response.ok) return { erreur: "Erreur lors de l'inscription" };
    return await response.json();
  } catch (err) {
    return { erreur: "Serveur inaccessible, réessaye plus tard" };
  }
}

async function connecter(email, motDePasse) {
  try {
    const response = await fetch(API_URL + "/auth/local", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ identifier: email, password: motDePasse }),
    });
    if (!response.ok) return { erreur: "Email ou mot de passe incorrect" };
    return await response.json();
  } catch (err) {
    return { erreur: "Serveur inaccessible, réessaye plus tard" };
  }
}

async function getLivres() {
  try {
    const response = await fetch(API_URL + "/livres?populate=auteur&populate=collections&populate=users_permissions_user", {
      headers: { Authorization: "Bearer " + getToken() },
    });
    if (!response.ok) return { erreur: "Impossible de charger les livres" };
    return await response.json();
  } catch (err) {
    return { erreur: "Serveur inaccessible, réessaye plus tard" };
  }
}

async function ajouterLivre(livre) {
  try {
    const response = await fetch(API_URL + "/livres", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Authorization: "Bearer " + getToken(),
      },
      body: JSON.stringify({ data: livre }),
    });
    if (!response.ok) return { erreur: "Impossible d'ajouter le livre" };
    return await response.json();
  } catch (err) {
    return { erreur: "Serveur inaccessible, réessaye plus tard" };
  }
}

async function supprimerLivre(documentId) {
  try {
    const response = await fetch(API_URL + "/livres/" + documentId, {
      method: "DELETE",
      headers: { Authorization: "Bearer " + getToken() },
    });
    if (!response.ok) return { erreur: "Impossible de supprimer le livre" };
    return await response.json();
  } catch (err) {
    return { erreur: "Serveur inaccessible, réessaye plus tard" };
  }
}

async function modifierLivre(documentId, donnees) {
  try {
    const response = await fetch(API_URL + "/livres/" + documentId, {
      method: "PUT",
      headers: {
        "Content-Type": "application/json",
        Authorization: "Bearer " + getToken(),
      },
      body: JSON.stringify({ data: donnees }),
    });
    if (!response.ok) return { erreur: "Impossible de modifier le livre" };
    return await response.json();
  } catch (err) {
    return { erreur: "Serveur inaccessible, réessaye plus tard" };
  }
}

async function retirerLivreCollection(livreDocumentId, collections) {
  try {
    const response = await fetch(API_URL + "/livres/" + livreDocumentId, {
      method: "PUT",
      headers: {
        "Content-Type": "application/json",
        Authorization: "Bearer " + getToken(),
      },
      body: JSON.stringify({ data: { collections: collections } }),
    });
    if (!response.ok) return { erreur: "Impossible de retirer le livre de la collection" };
    return await response.json();
  } catch (err) {
    return { erreur: "Serveur inaccessible, réessaye plus tard" };
  }
}

async function getAuteurs() {
  try {
    const response = await fetch(API_URL + "/auteurs", {
      headers: { Authorization: "Bearer " + getToken() },
    });
    if (!response.ok) return { erreur: "Impossible de charger les auteurs" };
    return await response.json();
  } catch (err) {
    return { erreur: "Serveur inaccessible, réessaye plus tard" };
  }
}

async function ajouterAuteur(nom, prenom) {
  try {
    const response = await fetch(API_URL + "/auteurs", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Authorization: "Bearer " + getToken(),
      },
      body: JSON.stringify({ data: { nom, prenom } }),
    });
    if (!response.ok) return { erreur: "Impossible d'ajouter l'auteur" };
    return await response.json();
  } catch (err) {
    return { erreur: "Serveur inaccessible, réessaye plus tard" };
  }
}

async function supprimerAuteur(documentId) {
  try {
    const response = await fetch(API_URL + "/auteurs/" + documentId, {
      method: "DELETE",
      headers: { Authorization: "Bearer " + getToken() },
    });
    if (!response.ok) return { erreur: "Impossible de supprimer l'auteur" };
    return await response.json();
  } catch (err) {
    return { erreur: "Serveur inaccessible, réessaye plus tard" };
  }
}

async function getCollections() {
  try {
    const response = await fetch(API_URL + "/collections", {
      headers: { Authorization: "Bearer " + getToken() },
    });
    if (!response.ok) return { erreur: "Impossible de charger les collections" };
    return await response.json();
  } catch (err) {
    return { erreur: "Serveur inaccessible, réessaye plus tard" };
  }
}

async function ajouterCollection(nom) {
  try {
    const response = await fetch(API_URL + "/collections", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Authorization: "Bearer " + getToken(),
      },
      body: JSON.stringify({ data: { nom } }),
    });
    if (!response.ok) return { erreur: "Impossible de créer la collection" };
    return await response.json();
  } catch (err) {
    return { erreur: "Serveur inaccessible, réessaye plus tard" };
  }
}

async function supprimerCollection(documentId) {
  try {
    const response = await fetch(API_URL + "/collections/" + documentId, {
      method: "DELETE",
      headers: { Authorization: "Bearer " + getToken() },
    });
    if (!response.ok) return { erreur: "Impossible de supprimer la collection" };
    return await response.json();
  } catch (err) {
    return { erreur: "Serveur inaccessible, réessaye plus tard" };
  }
}

export { inscrire, connecter, getToken, getLivres, ajouterLivre, supprimerLivre, getAuteurs, ajouterAuteur, supprimerAuteur, getCollections, ajouterCollection, supprimerCollection, modifierLivre, retirerLivreCollection };