**[Voir la démonstration en ligne](https://pizzeria-de-mbappe-l2.earlypage128.chatgpt.site/)**

**[Télécharger le projet complet (ZIP)](projet-pizzas.zip)**

Décompresser l’archive avant de suivre les instructions ci-dessous. La démonstration en ligne utilise les données JSON exportées depuis l’API Django.

# Projet Web dynamique — Pizzas

Un projet de L2 basé sur Django REST Framework et un client HTML, CSS, Bootstrap et JavaScript natif.

## Installation et lancement

Prérequis : Python 3.10 ou plus récent. Ouvrir le terminal à la racine du dossier (là où se trouve `manage.py`).

### 1. Installer et lancer l’API Django

Sous macOS / Linux :

```bash
python3 -m venv .venv
source .venv/bin/activate
python -m pip install -r requirements.txt
python manage.py migrate
python manage.py runserver 127.0.0.1:8000
```

Sous Windows PowerShell, créer l’environnement avec `py -m venv .venv` et l’activer avec `.venv\Scripts\Activate.ps1`. Continuer ensuite avec les mêmes commandes `python`.

Les migrations créent la base SQLite et quatre pizzas de démonstration. Tester l’API :

- Liste : http://127.0.0.1:8000/api/pizzas/
- Détail : http://127.0.0.1:8000/api/pizzas/1/

### 2. Lancer le client séparément

Dans un deuxième terminal, à la racine du projet :

```bash
python3 -m http.server 5500 --directory client
```

Sous Windows, utiliser `py` à la place de `python3`.

Ouvrir http://127.0.0.1:5500/index.html. Les deux serveurs doivent fonctionner simultanément. Bootstrap et les illustrations sont fournis localement.

## Organisation

- `config/` : configuration Django et CORS.
- `pizzas/models.py` : modèle Pizza et stockage SQLite.
- `pizzas/serializers.py` : transformation des objets en données JSON.
- `pizzas/views.py` : vues génériques DRF de liste et de détail.
- `pizzas/urls.py` : routes de l’API.
- `client/index.html`, `index.mjs` : liste, cartes Bootstrap et recherche.
- `client/pizza.html`, `pizza.mjs` : fiche de détail à partir du paramètre `id`.
- `client/api.mjs` : appel HTTP partagé avec `fetch()`.
- `client/style.css` : personnalisation responsive.

## Fonctionnement

1. Le navigateur charge le client HTML sur le port 5500.
2. JavaScript envoie une requête GET à l’API Django sur le port 8000.
3. Django interroge SQLite et DRF sérialise les résultats.
4. Le client lit la réponse avec `response.json()` et crée les cartes HTML.
5. Le lien d'une carte contient `pizza.html?id=1` (par exemple). La fiche lit l'identifiant avec `URLSearchParams` et appelle la route API correspondante.

CORS autorise les requêtes provenant des deux adresses locales du serveur client. La recherche filtre les pizzas déjà récupérées selon leur nom et leurs ingrédients. Le bouton « Pizza du match » choisit une pizza au hasard avec Math.random() et ouvre sa fiche.

## Vérifications

- Les deux routes renvoient les données attendues.
- La liste est générée à partir de l’API.
- Chaque lien mène à une fiche de détail avec nom, illustration et ingrédients.
- Le retour à la liste fonctionne.
- Le bouton « Pizza du match » ouvre une pizza choisie au hasard.
- La recherche gère les accents et le résultat vide.
- Une URL sans identifiant ou avec un identifiant inexistant affiche une erreur.
- Si l’API est arrêtée, le client affiche un message d’erreur.

## Questions de synthèse

1. Django REST Framework associe les routes aux vues et sérialise les objets de la base en JSON.
2. `fetch()` envoie une requête HTTP asynchrone et fournit une promesse contenant la réponse.
3. `index.html` présente la carte complète. `pizza.html` présente une seule pizza sélectionnée.
4. Deux routes permettent de récupérer soit toutes les pizzas, soit une pizza grâce à son identifiant.
5. Les paramètres d’URL transmettent l'identifiant de la pizza sélectionnée d'une page à l'autre.
6. JSON représente des données structurées. HTML décrit les éléments que le navigateur affiche.
7. La séparation permet d'utiliser la même API avec plusieurs clients et de modifier la présentation indépendamment de la gestion des données.

## Sources

- [Consignes du projet](https://dupontl2.blogspot.com/2026/11/projet-django-rendre-0401.html)
- [Étapes du projet](https://docs.google.com/document/d/1LYvWB-rSZQrTinsuKGexxpHZ4I6IbrHR1fNoBqEXJz8/edit)
- [TD API Django](https://docs.google.com/document/d/1jGghqX_2YuziSsv2IPA5TUj6fwQokSH8Wgts6U2z7cs/edit)
- Bootstrap 5.3.8 ([site](https://getbootstrap.com/), licence MIT).
- Illustrations des quatre pizzas générées avec ImageGen, dans un style bande dessinée simple.
