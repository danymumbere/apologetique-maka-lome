// Fonctions d'affichage et de mise à jour de l'interface
import { chargerFavoris, sauvegarderFavoris } from "./storage.js";

export function afficherResultats(elements, container) {
    if (!container) return;
    container.innerHTML = "";
    if (elements.length === 0) {
        container.innerHTML = "<p>Aucun résultat trouvé.</p>";
        return;
    }
    elements.forEach(item => {
        const card = document.createElement("div");
        card.className = "reponse-card";
        card.innerHTML = `
            <h3>${item.question}</h3>
            <p>${item.reponse}</p>
            <button class="btn-fav" data-id="${item.id}">⭐ Favori</button>
        `;
        container.appendChild(card);
    });
}

export function afficherFavoris(baseDonnees, container) {
    if (!container) return;
    const favorisIds = chargerFavoris();
    const favoris = baseDonnees.filter(item => favorisIds.includes(item.id));
    container.innerHTML = "";
    if (favoris.length === 0) {
        container.innerHTML = "<p>Aucun favori enregistré.</p>";
        return;
    }
    favoris.forEach(item => {
        const card = document.createElement("div");
        card.className = "reponse-card";
        card.innerHTML = `
            <h3>${item.question}</h3>
            <p>${item.reponse}</p>
        `;
        container.appendChild(card);
    });
}
