
# LeafCare AI — Frontend

![React](https://img.shields.io/badge/React-19.3.1-61DAFB)
![Vite](https://img.shields.io/badge/Vite-8.4-646CFF)
![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-4.3-38BDF8)
![JavaScript](https://img.shields.io/badge/JavaScript-ES6+-F7DF1E)

## 1. Présentation

Le frontend de LeafCare AI constitue l'interface utilisateur de l'application intelligente de détection des maladies des feuilles de tomate.

Développée avec React, Vite et Tailwind CSS, cette interface permet aux utilisateurs d'interagir avec le modèle de Deep Learning sans nécessiter de connaissances techniques en intelligence artificielle.

Elle communique avec une API REST développée avec FastAPI, responsable du traitement des images, de la classification et de la génération des visualisations Grad-CAM.

## 2. Objectifs

- Proposer une interface moderne, intuitive et responsive.
- Faciliter l'importation des images de feuilles de tomate.
- Afficher les résultats de classification de manière compréhensible.
- Visualiser les scores de confiance du modèle.
- Présenter les explications visuelles générées par Grad-CAM.
- Fournir des informations sur les maladies détectées.
- Présenter les résultats scientifiques des modèles entraînés.
- Assurer une communication fiable avec le backend.

## 3. Technologies utilisées

| Technologie | Version de référence | Rôle |
|---|---|---|
| React | 19.3.1 | Construction des interfaces |
| React DOM | 19.3.1 | Rendu des composants |
| Vite | 8.4.x | Développement et compilation |
| Tailwind CSS | 4.3.5 | Design et mise en page |
| React Router DOM | 7.18.7 | Navigation |
| Axios | 1.22.0 | Communication HTTP |
| Recharts | 3.11.3 | Graphiques interactifs |
| Lucide React | 1.90.0 | Icônes |
| Oxlint | 1.94.0 | Analyse statique du code |
| JavaScript | ES6+ | Logique applicative |

Les versions de référence correspondent aux dépendances déclarées dans package.json.

Le fichier package-lock.json permet de conserver les versions résolues des dépendances.

## 4. Architecture du frontend

Le frontend adopte une architecture modulaire permettant de séparer les responsabilités entre les pages, les composants, les services et les fonctions utilitaires.

```mermaid
flowchart TD
    A["Utilisateur"] --> B["React Router"]
    B --> C["Pages"]
    C --> D["Composants React"]
    C --> E["Hooks personnalisés"]
    E --> F["Services API"]
    C --> F
    F --> G["Axios"]
    G --> H["Backend FastAPI"]
    H --> G
    G --> F
    F --> C
    C --> I["Affichage des résultats"]
    J["Métriques expérimentales JSON"] --> C
```

### Séparation des responsabilités

| Couche | Responsabilité |
|---|---|
| Pages | Organisation des différentes interfaces |
| Composants | Éléments visuels réutilisables |
| Hooks | Gestion de la logique et des états |
| Services | Communication avec le backend |
| Layouts | Structure générale des pages |
| Utils | Formatage et fonctions utilitaires |
| Data | Données scientifiques statiques |
| Assets | Ressources graphiques |

Cette organisation facilite la maintenance, la réutilisation des composants et l'évolution de l'application.

## 5. Structure des fichiers

```text
frontend/
├── public/
│   └── leafcare.svg
│
├── src/
│   ├── assets/
│   │   └── hero.png
│   │
│   ├── components/
│   │   ├── charts/
│   │   │   ├── ClassPerformanceChart.jsx
│   │   │   └── ModelComparisonChart.jsx
│   │   │
│   │   ├── common/
│   │   │   ├── BackToTop.jsx
│   │   │   ├── ErrorMessage.jsx
│   │   │   ├── Footer.jsx
│   │   │   ├── Loader.jsx
│   │   │   ├── LocalImage.jsx
│   │   │   ├── Navbar.jsx
│   │   │   └── ScrollToTop.jsx
│   │   │
│   │   ├── diagnostic/
│   │   │   ├── ConfidenceBar.jsx
│   │   │   ├── DiseaseDetails.jsx
│   │   │   ├── GradCAMViewer.jsx
│   │   │   ├── ImageUpload.jsx
│   │   │   ├── PredictionResult.jsx
│   │   │   └── TopPredictions.jsx
│   │   │
│   │   └── diseases/
│   │       └── DiseaseCard.jsx
│   │
│   ├── data/
│   │   └── modelMetrics.json
│   │
│   ├── hooks/
│   │   └── usePrediction.js
│   │
│   ├── layouts/
│   │   └── MainLayout.jsx
│   │
│   ├── pages/
│   │   ├── About.jsx
│   │   ├── Diagnostic.jsx
│   │   ├── DiseaseDetail.jsx
│   │   ├── Diseases.jsx
│   │   ├── Home.jsx
│   │   ├── NotFound.jsx
│   │   └── Performance.jsx
│   │
│   ├── services/
│   │   ├── api.js
│   │   ├── diseaseService.js
│   │   └── predictionService.js
│   │
│   ├── utils/
│   │   └── formatters.js
│   │
│   ├── App.jsx
│   ├── index.css
│   └── main.jsx
│
├── .env.example
├── index.html
├── package.json
├── package-lock.json
├── vite.config.js
└── README.md
```

Cette structure présente les principaux fichiers de l'interface.

## 6. Pages de l'application

La navigation est assurée par React Router DOM.

| Route | Composant | Description |
|---|---|---|
| / | Home.jsx | Page d'accueil |
| /diagnostic | Diagnostic.jsx | Classification des images |
| /maladies | Diseases.jsx | Catalogue des maladies |
| /maladies/:className | DiseaseDetail.jsx | Informations détaillées |
| /performances | Performance.jsx | Résultats scientifiques |
| /a-propos | About.jsx | Présentation du projet |
| * | NotFound.jsx | Gestion des pages inexistantes |

### 6.1 Page d'accueil

La page d'accueil présente le projet LeafCare AI, ses objectifs et ses principales fonctionnalités.

Elle permet également d'accéder rapidement au diagnostic intelligent et aux différentes sections de l'application.

### 6.2 Page de diagnostic

La page de diagnostic constitue la fonctionnalité principale de LeafCare AI.

Elle permet de :

- Sélectionner une image locale.
- Importer une image par glisser-déposer.
- Prévisualiser l'image sélectionnée.
- Modifier ou supprimer l'image avant l'analyse.
- Activer ou désactiver Grad-CAM.
- Lancer une prédiction.
- Consulter la classe prédite.
- Consulter le score de confiance.
- Visualiser les trois classes les plus probables.
- Afficher les informations associées à la maladie.
- Télécharger la visualisation Grad-CAM.

### 6.3 Catalogue des maladies

Le catalogue présente les dix classes reconnues par le modèle.

Les utilisateurs peuvent rechercher et filtrer les maladies, puis consulter les informations détaillées de chaque classe.

Les données sont récupérées depuis le backend.

### 6.4 Détails d'une maladie

Cette page présente notamment :

- Le nom français et anglais de la maladie.
- Sa catégorie.
- Son agent pathogène.
- Sa description.
- Ses symptômes.
- Les recommandations générales.
- Les mesures de prévention.

Un affichage adapté est prévu pour la classe correspondant aux feuilles saines.

### 6.5 Page Performances

La page Performances présente les résultats scientifiques obtenus pendant les expérimentations.

Elle utilise Recharts pour afficher des graphiques interactifs permettant de comparer les trois modèles.

Les données sont chargées depuis :

`src/data/modelMetrics.json`

Cette page présente notamment :

- L'accuracy des modèles.
- La precision macro.
- Le recall macro.
- Le F1-score macro.
- Les performances individuelles des classes.
- La répartition du dataset.
- Les prédictions correctes et incorrectes.
- Les temps d'entraînement.
- Les tailles des modèles.
- Les limites expérimentales.

Les métriques affichées correspondent aux résultats enregistrés pendant les expérimentations. Elles ne sont pas recalculées en temps réel.

### 6.6 Page À propos

Cette page présente le contexte académique, les objectifs, l'architecture, les technologies et la méthodologie du projet.

Elle permet de comprendre les différentes étapes ayant conduit à la réalisation de LeafCare AI.

### 6.7 Page 404

Une page spécifique est affichée lorsque l'utilisateur accède à une route inexistante.

Elle permet de revenir vers les sections principales de l'application.

## 7. Composants réutilisables

### Composants communs

| Composant | Responsabilité |
|---|---|
| Navbar | Navigation principale |
| Footer | Pied de page |
| Loader | Indicateur de chargement |
| ErrorMessage | Affichage des erreurs |
| LocalImage | Prévisualisation des fichiers locaux |
| ScrollToTop | Retour en haut lors des changements de page |
| BackToTop | Bouton de retour en haut |

### Composants de diagnostic

| Composant | Responsabilité |
|---|---|
| ImageUpload | Sélection et validation initiale des images |
| PredictionResult | Organisation des résultats |
| ConfidenceBar | Visualisation du score de confiance |
| TopPredictions | Affichage des trois classes les plus probables |
| GradCAMViewer | Visualisation et téléchargement de Grad-CAM |
| DiseaseDetails | Présentation des informations sur la maladie |

### Composants scientifiques

| Composant | Responsabilité |
|---|---|
| ModelComparisonChart | Comparaison des trois modèles |
| ClassPerformanceChart | Comparaison des performances par classe |

### Catalogue

Le composant DiseaseCard permet de présenter les différentes maladies sous forme de cartes réutilisables.

## 8. Communication avec le backend

Le frontend utilise Axios pour communiquer avec l'API REST FastAPI.

La configuration centralisée se trouve dans :

`src/services/api.js`

Cette configuration définit notamment :

- L'adresse de base de l'API.
- Un délai maximal de requête de 120 secondes.
- L'en-tête Accept au format JSON.

### Services disponibles

| Fichier | Fonction | Endpoint |
|---|---|---|
| predictionService.js | predictDisease | POST /predict |
| predictionService.js | checkHealth | GET /health |
| diseaseService.js | getAllDiseases | GET /diseases |
| diseaseService.js | getDisease | GET /diseases/{class_name} |

Ces endpoints sont relatifs à l'adresse de base configurée.

Par défaut, cette adresse est :

http://127.0.0.1:8000/api

## 9. Gestion du diagnostic

Le hook personnalisé usePrediction centralise la logique de prédiction.

Il se trouve dans :

`src/hooks/usePrediction.js`

Il permet notamment de gérer :

- Le lancement d'une analyse.
- L'état de chargement.
- Les résultats retournés par l'API.
- Les erreurs de communication.
- La réinitialisation des résultats.

### Pipeline du diagnostic

```mermaid
flowchart TD
    A["Sélection de l'image"] --> B["Validation frontend"]
    B --> C{"Fichier valide ?"}
    C -->|"Non"| D["Message d'erreur"]
    C -->|"Oui"| E["Prévisualisation"]
    E --> F["Lancement du diagnostic"]
    F --> G["Création du FormData"]
    G --> H["Requête Axios"]
    H --> I["Backend FastAPI"]
    I --> J{"Réponse valide ?"}
    J -->|"Non"| K["Gestion de l'erreur"]
    J -->|"Oui"| L["Résultat de prédiction"]
    L --> M["Affichage de la classe et du Top 3"]
    L --> N["Informations sur la maladie"]
    L --> O["Grad-CAM si disponible"]
```

### Format de la requête

L'image est transmise au backend sous forme de données multipart/form-data.

La requête contient deux champs :

| Champ | Description |
|---|---|
| file | Fichier image sélectionné |
| include_gradcam | Activation ou désactivation de Grad-CAM |

### Exemple simplifié

```javascript
const formData = new FormData();

formData.append("file", file);
formData.append("include_gradcam", String(includeGradcam));

const response = await api.post("/predict", formData);
```

Le backend retourne ensuite les résultats sous forme de JSON.

## 10. Validation des images

Une première validation est effectuée dans le frontend afin d'améliorer l'expérience utilisateur.

| Critère | Configuration |
|---|---|
| Formats acceptés | JPG, JPEG, PNG |
| Taille maximale | 10 Mio |
| Fichier vide | Refusé |
| Prévisualisation | Disponible |
| Glisser-déposer | Disponible |

La validation frontend ne remplace pas la validation backend.

Le backend effectue des contrôles supplémentaires concernant le format réel, l'intégrité et les dimensions de l'image.

## 11. Gestion des scores de confiance

Les scores retournés par le modèle sont présentés sous forme de pourcentages et de barres de progression.

L'interface affiche également les trois classes les plus probables.

Un soin particulier est apporté au formatage des valeurs très proches de 100 % afin d'éviter de présenter un arrondi comme une certitude absolue.

Les scores de confiance représentent les sorties du modèle et ne garantissent pas que la prédiction est correcte.

## 12. Visualisation Grad-CAM

Le composant GradCAMViewer permet de présenter les explications visuelles générées par le backend.

Lorsque Grad-CAM est activé, l'interface affiche :

- L'image originale.
- La visualisation superposée.
- Une légende des couleurs.
- La couche convolutive utilisée.
- La résolution de la carte thermique.
- Une option de téléchargement.

La visualisation est retournée par le backend sous forme d'une image PNG encodée en Base64.

La configuration scientifique utilisée est la suivante :

| Paramètre | Valeur |
|---|---|
| Modèle | MobileNetV2 Fine-tuned |
| Méthode | Grad-CAM V2 |
| Couche cible | Conv_1 |
| Résolution | 7 × 7 |
| Colormap | Jet |
| Alpha | 0,4 |

Grad-CAM est une méthode d'explicabilité et non une méthode de segmentation précise des zones malades.

## 13. Gestion des erreurs

Le frontend prévoit différents mécanismes de gestion des erreurs.

Les situations prises en compte comprennent notamment :

- Fichier vide.
- Extension non autorisée.
- Fichier trop volumineux.
- Erreur retournée par le backend.
- Backend inaccessible.
- Délai maximal de requête dépassé.
- Classe inexistante.

Les messages d'erreur sont présentés à l'utilisateur de manière compréhensible.

Les fonctions de formatage et de traitement des erreurs sont centralisées dans :

`src/utils/formatters.js`

## 14. Design et expérience utilisateur

L'interface adopte une identité visuelle inspirée du domaine agricole.

Elle repose sur :

- Une palette de couleurs principalement verte.
- Des composants cohérents.
- Une navigation accessible depuis les différentes pages.
- Des cartes et tableaux structurés.
- Des graphiques interactifs.
- Des indicateurs de chargement.
- Une présentation responsive.

Tailwind CSS est utilisé pour construire et adapter les interfaces aux différentes tailles d'écran.

Des vérifications ont été réalisées sur des résolutions représentatives de smartphones, tablettes et ordinateurs.

## 15. Optimisation du frontend

Plusieurs optimisations ont été intégrées.

### Chargement différé

Les pages sont chargées de manière différée à l'aide de React.lazy et Suspense.

Cette approche permet de répartir le code JavaScript en plusieurs fichiers et de limiter la quantité de code nécessaire au chargement initial.

Les composants graphiques de la page Performances sont ainsi chargés avec cette page plutôt que systématiquement au démarrage.

### Prévisualisation des images

Le composant LocalImage utilise les URL temporaires créées par URL.createObjectURL.

Ces URL sont libérées avec URL.revokeObjectURL lorsqu'elles ne sont plus nécessaires.

Cette gestion permet de limiter la conservation inutile de ressources en mémoire.

### Compilation

Vite assure la compilation et l'optimisation des ressources destinées à la distribution.

Le dossier dist est généré automatiquement lors de la compilation et n'est pas suivi par Git.

### Nettoyage des ressources

Les ressources inutilisées provenant du projet React/Vite initial ont été supprimées.

Les vérifications de lint, de compilation et de non-régression ont été validées après ce nettoyage.

## 16. Installation

### Prérequis

- Node.js.
- npm.
- Backend LeafCare AI configuré.

Versions utilisées pendant le développement :

| Outil | Version |
|---|---|
| Node.js | 26.13.1 |
| npm | 11.20.0 |

Depuis la racine du projet :

```bash
cd frontend
npm ci
```

La commande npm ci installe les dépendances à partir du fichier package-lock.json.

## 17. Configuration de l'environnement

Créer un fichier .env à partir de .env.example.

Sous Windows PowerShell :

```powershell
Copy-Item .env.example .env
```

Sous Linux ou macOS :

```bash
cp .env.example .env
```

Contenu du fichier :

```env
VITE_API_URL=http://127.0.0.1:8000/api
```

Cette variable définit l'adresse du backend.

Les variables commençant par VITE_ sont accessibles au code frontend. Elles ne doivent donc pas contenir de secrets.

Le fichier .env est exclu du suivi Git.

Le fichier .env.example est conservé dans le dépôt afin de documenter la configuration nécessaire.

## 18. Exécution en développement

Démarrer le frontend avec :

```bash
npm run dev
```

Adresse par défaut :

http://localhost:5173

Le backend doit également être démarré dans un autre terminal.

Depuis la racine du projet, avec l'environnement Python activé et les dépendances installées :

```bash
cd backend
python -m uvicorn app.main:app --reload
```

Adresse du backend :

http://127.0.0.1:8000

Documentation Swagger :

http://127.0.0.1:8000/docs

Vérification de la disponibilité du modèle :

http://127.0.0.1:8000/api/health

## 19. Compilation et prévisualisation

Pour générer une version compilée du frontend :

```bash
npm run build
```

Les fichiers générés sont disponibles dans :

`frontend/dist/`

Pour prévisualiser cette version :

```bash
npm run preview
```

Adresse par défaut :

http://localhost:4173

La commande preview permet de vérifier localement la version compilée. Elle ne constitue pas un serveur de production.

Les ports 5173 et 4173 sont autorisés dans la configuration CORS locale du backend.

## 20. Commandes disponibles

| Commande | Description |
|---|---|
| npm ci | Installation des dépendances verrouillées |
| npm run dev | Démarrage en développement |
| npm run lint | Analyse statique du code |
| npm run build | Compilation du frontend |
| npm run preview | Prévisualisation de la version compilée |

## 21. Tests et validation

Les vérifications suivantes ont été réalisées pendant le développement.

| Vérification | Résultat |
|---|---|
| Analyse statique avec Oxlint | Validée |
| Compilation Vite | Validée |
| Navigation entre les pages | Validée |
| Affichage responsive | Validé |
| Importation d'images | Validée |
| Prévisualisation des images | Validée |
| Diagnostic avec Grad-CAM | Validé |
| Diagnostic sans Grad-CAM | Validé |
| Catalogue des maladies | Validé |
| Affichage des métriques | Validé |
| Gestion des erreurs réseau | Validée |
| Tests après nettoyage | Validés |

Ces résultats correspondent aux vérifications réalisées pendant le développement du projet.

Ils ne constituent pas une garantie de fonctionnement sur tous les navigateurs et environnements possibles.

## 22. Dépannage

### Le frontend ne démarre pas

Vérifier que Node.js et npm sont installés :

```bash
node --version
npm --version
```

Puis réinstaller les dépendances :

```bash
npm ci
```

### Le diagnostic ne fonctionne pas

Vérifier que le backend est démarré et accessible.

Ouvrir :

http://127.0.0.1:8000/api/health

Le champ ready doit être égal à true lorsque les vérifications du modèle réussissent.

### Erreur de communication avec le backend

Vérifier la valeur de VITE_API_URL dans le fichier .env.

Redémarrer le serveur Vite après toute modification de cette variable.

Vérifier également que l'origine du frontend est autorisée par la configuration CORS du backend.

### Image refusée

Vérifier que le fichier :

- Est au format JPG, JPEG ou PNG.
- N'est pas vide ou corrompu.
- Ne dépasse pas 10 Mio.
- Respecte les limites de dimensions imposées par le backend.

### Grad-CAM indisponible

Vérifier que l'option Grad-CAM est activée avant de lancer le diagnostic.

Consulter les éventuels messages d'erreur retournés par le backend.

## 23. Limites et perspectives

L'interface est actuellement destinée à une utilisation locale dans le cadre du projet académique.

Le diagnostic dépend de la disponibilité du backend et du modèle entraîné.

Les principales perspectives d'évolution sont :

- Déploiement sur une infrastructure distante.
- Développement d'une application mobile.
- Ajout d'un historique des diagnostics.
- Ajout d'une gestion des comptes utilisateurs.
- Extension à d'autres espèces végétales.
- Amélioration de l'accessibilité.
- Renforcement des tests automatisés.

Ces éléments constituent des perspectives et ne sont pas présentés comme des fonctionnalités déjà implémentées.

## 24. Auteurs

Projet LeafCare AI réalisé par :

- Maarouf Qamar
- Cheikh Mahmoud
- Mountassir Ikram

École Marocaine des Sciences de l'Ingénieur — EMSI

Classe : 4IIR

## 25. Références

- React : https://react.dev/
- Vite : https://vite.dev/
- Tailwind CSS : https://tailwindcss.com/
- React Router : https://reactrouter.com/
- Axios : https://axios-http.com/
- Recharts : https://recharts.org/
- Lucide : https://lucide.dev/
- Oxlint : https://oxc.rs/
- FastAPI : https://fastapi.tiangolo.com/

---

[Retour à la documentation principale](../README.md)

[Documentation du dataset](../dataset/README.md)
