# 📋 To-Do List API - Documentation Officielle

> API RESTful de gestion de tâches développée en PHP natif avec persistance JSON.  
> Solution légère, sans base de données, idéale pour les petits projets et le prototypage.

  ⚠️ IMPORTANT : Tout le code source est documenté en anglais (PHPDoc comments, variable names, inline comments) selon les standards internationaux de développement. Les explications ci-dessous sont en français pour faciliter la compréhension, mais le code lui-même utilise l'anglais.

---

## 📚 Table des matières

- [Introduction](#introduction)
- [Choix techniques]
- [Base URL](#base-url)
- [Structure du projet]
- [Authentification](#authentification)
- [Endpoints](#endpoints)
  - [GET /tasks](#get-tasks)
  - [GET /tasks?id={id}](#get-tasksidid)
  - [POST /tasks](#post-tasks)
  - [PUT /tasks?id={id}](#put-tasksidid)
  - [DELETE /tasks?id={id}](#delete-tasksidid)
- [Modèles de données](#modèles-de-données)
- [Codes d'erreur](#codes-derreur)
- [Installation](#installation)
- [Exemples complets](#exemples-complets)
- [Limitations](#limitations)
- [Changelog](#changelog)
- [Support](#support)

---

## 🚀 Introduction

**To-Do List API** est une API RESTful simple mais complète pour gérer une liste de tâches.  
Développée en PHP natif, elle utilise le stockage JSON pour une mise en place rapide sans dépendances.

### Fonctionnalités

- ✅ CRUD complet (Créer, Lire, Modifier, Supprimer)
- ✅ Stockage persistant en JSON
- ✅ CORS configuré (communication cross-origin)
- ✅ Validation des données
- ✅ Gestion des erreurs HTTP standard
- ✅ Support des méthodes GET, POST, PUT, DELETE, OPTIONS

---

🎯 Choix techniques
PHP natif sans framework
Pourquoi ?

Léger et rapide pour une API simple .

Pas besoin d'un framework .

Pas de dépendances externes.

Facile à installer (un simple php -S)

Idéal pour comprendre les concepts REST

Stockage JSON au lieu d'une base de données
Pourquoi ?

Zéro configuration (pas de MySQL/PostgreSQL à installer)

Parfait pour un test technique ou un prototype

Les données sont lisibles et modifiables manuellement

Suffisant pour une démonstration

CORS configuré
Pourquoi ?

Permet au frontend (port 5500) de communiquer avec l'API (port 8000)

Nécessaire pour le développement local

## 🌐 Base URL

http://localhost:8000

text

**Environnements :**
| Environnement | URL |
|---------------|-----|
| Développement | `http://localhost:8000` |
| Production | `https://votre-domaine.com/api` |

---📁 Structure du projet

    Tasks App/
    ├── backend/
    |   ├── index.php        # point d'entrée
    |   ├── routes.php       # routes API
    |   ├── handlers.php     # logique métier
    |   ├── functions.php    # helpers
    |   └── tasks.json       # stockage
    ├── frontend/
    │   ├── index.html         # Interface utilisateur
    │   ├── js/
    │   │   ├── api.js         # Appels HTTP (fetch)
    │   │   ├── tasks.js       # Logique métier front
    │   │   ├── events.js      # Gestion des événements
    │   │   ├── validators.js  # Validation
    │   │   ├── ui.js          # Rendu DOM
    │   │   └── app.js         # Initialisation
    │   └── assets/            # (optionnel : CSS / images)
    │
    └── README.md              # Documentation

    Simplicité maximale

    Facile à comprendre et modifier

    Suffisant pour une API de cette taille

    Déploiement facile sur n'importe quel serveur

--

## 🔐 Authentification

**Version actuelle :** Aucune authentification requise

> ⚠️ **Note :** Pour une utilisation en production, nous recommandons d'ajouter une authentification par API Key ou JWT.

---

## 📡 Endpoints

### GET /tasks

Récupérer toutes les tâches.

**Paramètres :** Aucun

**Exemple requête :**

```bash
curl -X GET http://localhost:8000/tasks
Exemple réponse (200 OK) :

json
{
  "success": true,
  "count": 3,
  "data": [
    {
      "id": 1,
      "title": "Apprendre PHP",
      "status": false
    },
    {
      "id": 2,
      "title": "Créer une API REST",
      "status": true
    }
  ]
}

GET /tasks?id={id}
Récupérer une tâche spécifique par son ID.

Paramètres :

Nom	Type	Requis	Description
id	integer	✅ Oui	Identifiant unique de la tâche
Exemple requête :

bash
curl -X GET http://localhost:8000/tasks?id=1
Exemple réponse (200 OK) :

json
{
  "success": true,
  "data": {
    "id": 1,
    "title": "Apprendre PHP",
    "status": false
  }
}
Exemple réponse (404 Not Found) :

json
{
  "success": false,
  "message": "Tâche non trouvée"
}

POST /tasks
Créer une nouvelle tâche.

Corps de la requête (JSON) :

Champ	Type	Requis	Description
title	string	✅ Oui	Titre de la tâche (max 255 caractères)
Exemple requête :

bash
curl -X POST http://localhost:8000/tasks \
  -H "Content-Type: application/json" \
  -d '{"title": "Faire les courses"}'
Exemple réponse (201 Created) :

json
{
  "success": true,
  "message": "Tâche créée avec succès",
  "data": {
    "id": 3,
    "title": "Faire les courses",
    "status": false
  }
}
Exemple réponse (400 Bad Request) :

json
{
  "success": false,
  "message": "Le champ 'title' est requis"
}
PUT /tasks?id={id}
Modifier une tâche existante.

Paramètres query :

Nom	Type	Requis	Description
id	integer	✅ Oui	Identifiant de la tâche à modifier
Corps de la requête (JSON) :

Champ	Type	Requis	Description
title	string	❌ Non	Nouveau titre
status	boolean	❌ Non	Nouveau statut (true/false)
Exemple requête :

bash
curl -X PUT http://localhost:8000/tasks?id=1 \
  -H "Content-Type: application/json" \
  -d '{"title": "Maîtriser PHP avancé", "status": true}'
Exemple réponse (200 OK) :

json
{
  "success": true,
  "message": "Tâche modifiée avec succès",
  "data": {
    "id": 1,
    "title": "Maîtriser PHP avancé",
    "status": true
  }
}
DELETE /tasks?id={id}
Supprimer une tâche.

Paramètres query :

Nom	Type	Requis	Description
id	integer	✅ Oui	Identifiant de la tâche à supprimer
Exemple requête :

bash
curl -X DELETE http://localhost:8000/tasks?id=1
Exemple réponse (200 OK) :

json
{
  "success": true,
  "message": "Tâche supprimée avec succès"
}
Exemple réponse (404 Not Found) :

json
{
  "success": false,
  "message": "Tâche non trouvée"
}
📦 Modèles de données
Objet Task
json
{
  "id": 1,
  "title": "Apprendre PHP",
  "status": false
}

Champ	Type	Description
id	integer	Identifiant unique auto-incrémenté
title	string	Titre de la tâche
status	boolean	true = terminé, false = en cours

🔧 Codes d'erreur
Code	Signification	Quand
200	Succès	GET, PUT, DELETE réussis
201	Créé	POST réussi
400	Requête invalide	Données manquantes ou invalides
404	Non trouvé	Ressource inexistante
405	Méthode non autorisée	Méthode HTTP non supportée
500	Erreur serveur	Problème interne (fichier JSON corrompu)

🛠️ Installation
Prérequis
PHP 7.4 ou supérieur

Extension JSON activée

Navigateur moderne (pour le frontend)

1. Cloner le projet
bash
git clone https://github.com/agencedigilum/test-recrutement-dev-junior-happy
cd backend
2. Démarrer le serveur backend
bash
cd backend
php -S localhost:8000
3. Démarrer le frontend (optionnel)
bash
cd frontend
# Option A : Live Server (VS Code)
# Option B : Python
python3 -m http.server 5500
# Option C : PHP
php -S localhost:5500
4. Vérifier l'installation
bash
curl http://localhost:8000/tasks
# Devrait retourner : {"success":true,"count":0,"data":[]} ... ou renvoyer les tasks
💻 Exemples complets
JavaScript (Fetch API)
javascript
// Récupérer toutes les tâches
async function getTasks() {
  try {
    const response = await fetch('http://localhost:8000/tasks');
    const data = await response.json();
    console.log(data);
    return data;
  } catch (error) {
    console.error('Erreur:', error);
  }
}

// Créer une tâche
async function createTask(title) {
  const response = await fetch('http://localhost:8000/tasks', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ title: title })
  });
  return await response.json();
}

// Modifier une tâche
async function updateTask(id, title, status) {
  const response = await fetch(`http://localhost:8000/tasks?id=${id}`, {
    method: 'PUT',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ title: title, status: status })
  });
  return await response.json();
}

// Supprimer une tâche
async function deleteTask(id) {
  const response = await fetch(`http://localhost:8000/tasks?id=${id}`, {
    method: 'DELETE'
  });
  return await response.json();
}
Python (Requests)
python
import requests

BASE_URL = "http://localhost:8000"

# Récupérer toutes les tâches
response = requests.get(f"{BASE_URL}/tasks")
tasks = response.json()
print(tasks)

# Créer une tâche
new_task = {"title": "Apprendre Python"}
response = requests.post(f"{BASE_URL}/tasks", json=new_task)
print(response.json())

# Modifier une tâche
update_data = {"title": "Maîtriser Python", "status": True}
response = requests.put(f"{BASE_URL}/tasks?id=1", json=update_data)
print(response.json())

# Supprimer une tâche
response = requests.delete(f"{BASE_URL}/tasks?id=1")
print(response.json())
PHP (cURL)
php
<?php
$baseUrl = "http://localhost:8000";

// Récupérer les tâches
$ch = curl_init("$baseUrl/tasks");
curl_setopt($ch, CURLOPT_RETURNTRANSFER, true);
$response = curl_exec($ch);
curl_close($ch);
print_r(json_decode($response, true));

// Créer une tâche
$data = json_encode(["title" => "Apprendre PHP"]);
$ch = curl_init("$baseUrl/tasks");
curl_setopt($ch, CURLOPT_POST, true);
curl_setopt($ch, CURLOPT_POSTFIELDS, $data);
curl_setopt($ch, CURLOPT_HTTPHEADER, ['Content-Type: application/json']);
curl_setopt($ch, CURLOPT_RETURNTRANSFER, true);
$response = curl_exec($ch);
curl_close($ch);
print_r(json_decode($response, true));
?>
cURL (ligne de commande)
bash
# GET - Lister les tâches
curl -X GET http://localhost:8000/tasks

# POST - Créer une tâche
curl -X POST http://localhost:8000/tasks \
  -H "Content-Type: application/json" \
  -d '{"title": "Ma nouvelle tâche"}'

# PUT - Modifier une tâche
curl -X PUT "http://localhost:8000/tasks?id=1" \
  -H "Content-Type: application/json" \
  -d '{"title": "Tâche modifiée", "status": true}'

# DELETE - Supprimer une tâche
curl -X DELETE "http://localhost:8000/tasks?id=1"
⚠️ Limitations
Limite	Valeur
Taille maximale du titre	255 caractères
Nombre maximum de tâches	Illimité (limité par la mémoire)
Concurrents	Pas de gestion native
Performance	< 1000 tâches recommandé

📝 Changelog
Version 1.0.0 (2026-04-24)

✨ Version initiale

✅ CRUD complet des tâches

💾 Stockage JSON persistant

🔧 Support CORS

📚 Documentation complète

🗺️ Roadmap


⏰ Améliorations possibles (avec plus de temps)


🟢 BASE (indispensable)
Total des tâches
Tâches terminées (done)
Tâches en cours (todo)
Bouton supprimer une tâche
Checkbox pour changer le statut
🗑️ ACTIONS GLOBALES
Supprimer toutes les tâches
Supprimer uniquement les tâches terminées
Reset de la liste (vider tout)
🔍 FILTRES
Voir toutes les tâches
Voir uniquement les tâches en cours
Voir uniquement les tâches terminées
🔎 RECHERCHE
Rechercher une tâche par mot-clé
Filtrer dynamiquement pendant la saisie
📊 STATISTIQUES
Nombre total de tâches
Nombre de tâches terminées
Nombre de tâches restantes
Pourcentage de progression
⚡ TRI
Trier A → Z
Trier Z → A
Trier par date récente
Trier par date ancienne
🎯 UX SIMPLE MAIS PUISSANTE
Modifier une tâche (edit inline)
Marquer une tâche comme importante
Double clic pour éditer
Animation lors de l’ajout/suppression
🔵 UX MODERNE
Mode sombre / mode clair
Notifications (succès / erreur)
Progress bar (ex: 7/10 tâches)
Affichage “il y a X minutes”

FEATURES AVANCÉES

1. Base de données relationnelle
Remplacer JSON par MySQL ou PostgreSQL

Permettrait : requêtes avancées, indexation, meilleures performances

2. Authentification
Ajouter JWT (JSON Web Tokens)

Permettre à chaque utilisateur d'avoir ses propres tâches

Routes protégées avec middleware

3. Validation avancée
Vérifier que le titre n'est pas vide ou trop long

Empêcher les doublons

Sanitizer les entrées

4. Tests unitaires
Avec PHPUnit

Tester chaque endpoint automatiquement

5. Documentation Swagger / OpenAPI
Générer une documentation interactive

Permettre de tester l'API depuis le navigateur

6. Pagination
Pour gérer un grand nombre de tâches

Paramètres ?page=1&limit=10

7. Filtres et recherche
GET /tasks?status=true (tâches terminées)

GET /tasks?search=courses (recherche par titre)

8. Logging et monitoring
Enregistrer les requêtes dans un fichier log

Dashboard pour voir l'état de l'API

9. Rate limiting
Limiter le nombre de requêtes par minute

Éviter les abus

10. Dockerisation
Dockerfile et docker-compose.yml

🤝 Contribution
Les contributions sont les bienvenues !

Fork le projet

Crée ta branche (git checkout -b feature/AmazingFeature)

Commit tes changements (git commit -m 'Add AmazingFeature')

Push sur la branche (git push origin feature/AmazingFeature)

Ouvre une Pull Request

📞 Support
Contact	Méthode
GitHub Issues	https://github.com/azanmassou
Email	azanmassouhappylouis@gmail.com
Documentation	https://github.com/azanmassou
📄 Licence
MIT © 2026 - azanmassou Happy

🙏 Remerciements
PHP community

JSON pour le stockage simple

Tous les contributeurs