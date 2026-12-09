// Point d'entrée principal de l'application
import { baseDonnees } from "./data.js";
import { chargerFavoris, sauvegarderFavoris } from "./storage.js";
import { afficherResultats, afficherFavoris } from "./ui.js";

document.addEventListener("DOMContentLoaded", () => {
    const sections = document.querySelectorAll("main > section");
    
    function switchSection(targetId) {
        sections.forEach(s => {
            s.style.display = (s.getAttribute("data-feature") === targetId) ? "block" : "none";
        });
    }

    const navAccueil = document.getElementById("nav-accueil");
    const navExplorer = document.getElementById("nav-explorer");
    const navWhatsapp = document.getElementById("nav-whatsapp");
    const navFavoris = document.getElementById("nav-favoris");

    if (navAccueil) navAccueil.addEventListener("click", () => switchSection("accueil-utile"));
    if (navExplorer) navExplorer.addEventListener("click", () => {
        switchSection("base-reponses-amphi");
        afficherResultats(baseDonnees, document.getElementById("container-resultats"));
    });
    if (navWhatsapp) navWhatsapp.addEventListener("click", () => switchSection("partage-whatsapp"));
    if (navFavoris) navFavoris.addEventListener("click", () => {
        switchSection("persistance-favoris");
        afficherFavoris(baseDonnees, document.getElementById("container-favoris"));
    });

    const inputRecherche = document.getElementById("input-recherche");
    if (inputRecherche) {
        inputRecherche.addEventListener("input", (e) => {
            const val = e.target.value.toLowerCase();
            const filtres = baseDonnees.filter(item => 
                item.question.toLowerCase().includes(val) || item.reponse.toLowerCase().includes(val)
            );
            afficherResultats(filtres, document.getElementById("container-resultats"));
        });
    }

    const selectangle = document.getElementById("select-angle");
    if (selectangle) {
        selectangle.addEventListener("change", (e) => {
            const val = e.target.value;
            const filtres = (val === "tous") ? baseDonnees : baseDonnees.filter(item => item.angle === val);
            afficherResultats(filtres, document.getElementById("container-resultats"));
        });
    }

    const btnCopier = document.getElementById("btn-copier-reponse");
    if (btnCopier) {
        btnCopier.addEventListener("click", () => {
            const texte = "Message partagé depuis Apologétique Maka Lomé";
            try {
                navigator.clipboard.writeText(texte).then(() => {
                    alert("Copié pour WhatsApp !");
                }).catch(() => {
                    fallbackCopy(texte);
                });
            } catch (e) {
                fallbackCopy(texte);
            }
        });
    }

    function fallbackCopy(text) {
        const textarea = document.createElement("textarea");
        textarea.value = text;
        textarea.style.position = "fixed";
        textarea.style.opacity = "0";
        document.body.appendChild(textarea);
        textarea.select();
        try {
            document.execCommand("copy");
            alert("Copié pour WhatsApp !");
        } catch (err) {
            alert("Impossible de copier automatiquement. Sélectionnez le texte manuellement.");
        }
        document.body.removeChild(textarea);
    }

    const btnFavAction = document.getElementById("btn-favori-action");
    if (btnFavAction) {
        btnFavAction.addEventListener("click", () => {
            const favs = chargerFavoris();
            if (!favs.includes(1)) {
                favs.push(1);
                sauvegarderFavoris(favs);
                alert("Ajouté aux favoris !");
            }
        });
    }

    // Affichage initial
    afficherResultats(baseDonnees, document.getElementById("container-resultats"));
});
