import { recupererPizzas } from "./api.mjs";

const conteneur = document.querySelector("#pizzas");
const recherche = document.querySelector("#search");
const statut = document.querySelector("#status");
const compteur = document.querySelector("#count");
const boutonMatch = document.querySelector("#pizza-match");

let pizzas = [];

function creerCarte(pizza) {
    const colonne = document.createElement("div");
    colonne.className = "col-sm-6 col-lg-3";

    const carte = document.createElement("article");
    carte.className = "card h-100 pizza-card";

    const photo = document.createElement("img");
    photo.className = "card-img-top pizza-image";
    photo.src = pizza.image_url;
    photo.alt = `Pizza ${pizza.name}`;

    const contenu = document.createElement("div");
    contenu.className = "card-body d-flex flex-column";

    const titre = document.createElement("h2");
    titre.className = "card-title";
    titre.textContent = pizza.name;

    const ingredients = document.createElement("p");
    ingredients.className = "card-text";
    ingredients.textContent = pizza.ingredients.join(", ");

    const lien = document.createElement("a");
    lien.className = "btn btn-primary mt-auto";
    lien.href = `pizza.html?id=${encodeURIComponent(pizza.id)}`;
    lien.textContent = "Voir les détails →";
    lien.setAttribute("aria-label", `Voir les détails de la pizza ${pizza.name}`);

    contenu.append(titre, ingredients, lien);
    carte.append(photo, contenu);
    colonne.append(carte);
    return colonne;
}

function afficherPizzas(liste) {
    conteneur.replaceChildren();
    compteur.textContent = `${liste.length} pizza${liste.length === 1 ? "" : "s"}`;
    statut.hidden = liste.length > 0;
    statut.textContent = "Aucune pizza ne correspond à votre recherche.";

    for (const pizza of liste) {
        conteneur.append(creerCarte(pizza));
    }
}

// La recherche fonctionne sur le nom et les ingrédients, avec ou sans accents.
function normaliser(texte) {
    return texte.toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g, "");
}

recherche.addEventListener("input", () => {
    const terme = normaliser(recherche.value.trim());
    const resultat = pizzas.filter(pizza =>
        normaliser([pizza.name, ...pizza.ingredients].join(" ")).includes(terme)
    );
    afficherPizzas(resultat);
});

// Pour les soirs de match, choisir une pizza au hasard.
boutonMatch.addEventListener("click", () => {
    const numero = Math.floor(Math.random() * pizzas.length);
    const pizza = pizzas[numero];
    window.location.href = `pizza.html?id=${pizza.id}`;
});

try {
    pizzas = await recupererPizzas();
    recherche.disabled = false;
    boutonMatch.disabled = pizzas.length === 0;
    afficherPizzas(pizzas);
} catch (erreur) {
    statut.className = "alert alert-danger";
    statut.textContent = `Impossible de charger la carte. ${erreur.message}`;
}
