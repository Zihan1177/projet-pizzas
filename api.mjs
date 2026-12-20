// La démo publique utilise les données JSON exportées depuis l'API Django.
export async function recupererPizzas(id = "") {
    const url = id ? `pizza-${id}.json` : "pizzas.json";
    let response;
    try {
        response = await fetch(url);
    } catch {
        throw new Error("Vérifiez votre connexion.");
    }
    if (response.status === 404) {
        throw new Error("Cette pizza n’existe pas.");
    }
    if (!response.ok) {
        throw new Error(`La requête a échoué (HTTP ${response.status}).`);
    }
    const type = response.headers.get("content-type");
    if (id && type && !type.includes("json")) {
        throw new Error("Cette pizza n’existe pas.");
    }
    return await response.json();
}
