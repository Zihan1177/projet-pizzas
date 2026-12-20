import { recupererPizzas } from "./api.mjs";

const statut = document.querySelector("#status");
const detail = document.querySelector("#detail");
const parametres = new URLSearchParams(window.location.search);
const id = parametres.get("id");

try {
    if (!id || !/^[1-9]\d*$/.test(id)) {
        throw new Error("Aucun identifiant de pizza valide dans l’URL.");
    }

    const pizza = await recupererPizzas(id);
    document.querySelector("#name").textContent = pizza.name;
    document.title = `${pizza.name} | Pizzeria de Mbappe`;

    const photo = document.querySelector("#photo");
    photo.src = pizza.image_url;
    photo.alt = `Pizza ${pizza.name}`;

    const liste = document.querySelector("#ingredients");
    for (const ingredient of pizza.ingredients) {
        const element = document.createElement("li");
        element.textContent = ingredient;
        liste.append(element);
    }

    statut.hidden = true;
    detail.hidden = false;
} catch (erreur) {
    statut.className = "alert alert-danger";
    statut.textContent = `Impossible d’afficher la pizza. ${erreur.message}`;
}
