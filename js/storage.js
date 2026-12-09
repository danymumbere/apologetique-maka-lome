// Gestion de la persistance des favoris dans le localStorage
export function chargerFavoris() {
    try {
        const data = localStorage.getItem("maka_favoris");
        return data ? JSON.parse(data) : [];
    } catch (e) {
        console.error("Erreur de chargement des favoris", e);
        return [];
    }
}

export function sauvegarderFavoris(favoris) {
    try {
        localStorage.setItem("maka_favoris", JSON.stringify(favoris));
    } catch (e) {
        console.error("Erreur de sauvegarde des favoris", e);
    }
}
