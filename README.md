
# 🌿 LeafCare AI

### Intelligent Tomato Leaf Disease Detection System

![Python](https://img.shields.io/badge/Python-3.13-blue)
![TensorFlow](https://img.shields.io/badge/TensorFlow-2.21-orange)
![Keras](https://img.shields.io/badge/Keras-3.16-red)
![FastAPI](https://img.shields.io/badge/FastAPI-Backend-009688)
![React](https://img.shields.io/badge/React-19-61DAFB)
![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-4-38BDF8)
![Accuracy](https://img.shields.io/badge/Test_Accuracy-93.50%25-success)
![Classes](https://img.shields.io/badge/Classes-10-green)

## 1. Présentation du projet

LeafCare AI est une application intelligente de détection et de classification des maladies des feuilles de tomate basée sur le Deep Learning et la vision par ordinateur.

Le projet combine des techniques de réseaux de neurones convolutifs, de Transfer Learning, de Fine-tuning et d'intelligence artificielle explicable afin de proposer une solution d'aide au diagnostic agricole.

À partir d'une image de feuille de tomate, l'application identifie la classe la plus probable, affiche les scores de confiance et fournit des informations sur la maladie détectée.

La méthode Grad-CAM permet également de visualiser les régions de l'image ayant contribué à la prédiction du modèle.

Ce projet a été réalisé dans un cadre académique à l'École Marocaine des Sciences de l'Ingénieur (EMSI).

## 2. Résultats principaux

| Indicateur | Résultat |
|---|---:|
| Images initiales | 16 011 |
| Doublons exacts supprimés | 14 |
| Images après nettoyage | 15 997 |
| Nombre de classes | 10 |
| Modèles évalués | 3 |
| Accuracy finale sur le test | 93,50 % |
| Precision macro | 93,58 % |
| Recall macro | 92,49 % |
| F1-score macro | 92,67 % |
| F1-score pondéré | 93,49 % |
| Prédictions correctes | 2 244 / 2 400 |
| Taille du modèle final | 25,68 Mio |

## 3. Problématique

Les maladies des plantes représentent un enjeu important pour la production agricole. Leur identification repose souvent sur l'observation visuelle des symptômes, ce qui nécessite des connaissances spécialisées.

L'objectif de LeafCare AI est d'étudier comment les techniques de Deep Learning peuvent contribuer à automatiser l'identification des maladies des feuilles de tomate tout en améliorant l'interprétabilité des prédictions.

La solution proposée constitue un outil d'aide au diagnostic et ne remplace pas l'expertise d'un professionnel agricole.

## 4. Objectifs

- Collecter et analyser un dataset d'images de feuilles de tomate.
- Nettoyer les données et supprimer les doublons exacts.
- Construire un réseau de neurones convolutif personnalisé.
- Exploiter MobileNetV2 avec le Transfer Learning.
- Améliorer les performances grâce au Fine-tuning.
- Comparer les modèles sur un même jeu de test.
- Analyser les erreurs de classification.
- Expliquer les prédictions avec Grad-CAM.
- Intégrer le modèle final dans une API REST.
- Développer une application web moderne et responsive.

## 5. Fonctionnalités

### Diagnostic intelligent

- Importation d'images JPG, JPEG et PNG.
- Importation par glisser-déposer.
- Prévisualisation de l'image sélectionnée.
- Classification automatique parmi 10 classes.
- Affichage de la prédiction principale.
- Affichage des trois classes les plus probables.
- Affichage du score de confiance.
- Mesure du temps de traitement de la requête.

### Intelligence artificielle explicable

- Génération optionnelle de visualisations Grad-CAM.
- Comparaison entre l'image originale et la carte thermique.
- Téléchargement de la visualisation.
- Identification visuelle des régions ayant contribué à la prédiction.

### Catalogue des maladies

- Consultation des dix classes.
- Recherche et filtrage des maladies.
- Description des maladies et agents pathogènes.
- Présentation des symptômes.
- Recommandations générales.
- Mesures de prévention.

### Tableau de bord des performances

- Comparaison des trois modèles.
- Visualisation des métriques de classification.
- Analyse des performances par classe.
- Présentation de la répartition du dataset.
- Présentation des ressources et temps d'entraînement.
- Analyse des limites du modèle.

## 6. Technologies utilisées

| Domaine | Technologies |
|---|---|
| Langage principal IA | Python |
| Deep Learning | TensorFlow, Keras |
| Architecture préentraînée | MobileNetV2 |
| Traitement des données | NumPy, Pandas |
| Évaluation | Scikit-learn |
| Visualisation scientifique | Matplotlib |
| Traitement des images | Pillow, TensorFlow |
| Explicabilité | Grad-CAM |
| Backend | FastAPI |
| Serveur ASGI | Uvicorn |
| Frontend | React, JavaScript |
| Design | Tailwind CSS |
| Navigation | React Router |
| Communication HTTP | Axios |
| Graphiques interactifs | Recharts |
| Icônes | Lucide React |
| Compilation frontend | Vite |
| Qualité du code frontend | Oxlint |
| Entraînement | Google Colab |
| Dataset | PlantVillage |
| Gestion des versions | Git, GitHub |

## 7. Architecture générale

LeafCare AI repose sur une architecture séparant l'interface utilisateur, la logique backend et le modèle d'intelligence artificielle.

```mermaid
flowchart TD
    A["Utilisateur"] --> B["Frontend React"]
    B -->|"Requête HTTP multipart"| C["API REST FastAPI"]
    C --> D["Validation de l'image"]
    D --> E["Prétraitement TensorFlow"]
    E --> F["MobileNetV2 Fine-tuned"]
    F --> G["Classification et Top 3"]
    F --> H["Grad-CAM optionnel"]
    C --> I["Catalogue des maladies JSON"]
    G --> J["Réponse JSON"]
    H --> J
    I --> J
    J --> B
    B --> K["Affichage du diagnostic"]
```

### Pipeline de prédiction

1. L'utilisateur importe une image.
2. Le frontend transmet l'image au backend.
3. Le backend vérifie le format, la taille et la validité de l'image.
4. L'image est convertie en RGB et redimensionnée en 224 × 224 pixels.
5. Le modèle MobileNetV2 effectue la classification.
6. Les trois classes les plus probables sont sélectionnées.
7. Grad-CAM est généré si l'utilisateur active cette option.
8. Les informations associées à la maladie sont récupérées.
9. Le backend retourne une réponse JSON.
10. Le frontend affiche les résultats.

## 8. Dataset

Le projet utilise les images de feuilles de tomate issues du dataset PlantVillage.

Source :

https://www.kaggle.com/datasets/emmarex/plantdisease

### Nettoyage des données

Le dataset initial contient 16 011 images de feuilles de tomate.

Une vérification des doublons exacts a été effectuée à l'aide d'empreintes SHA-256. Quatorze images redondantes ont été supprimées, permettant d'obtenir un ensemble final de 15 997 images.

### Répartition des données

| Ensemble | Images | Proportion approximative |
|---|---:|---:|
| Entraînement | 11 197 | 70 % |
| Validation | 2 400 | 15 % |
| Test | 2 400 | 15 % |
| Total | 15 997 | 100 % |

Les trois ensembles ont été vérifiés afin de confirmer l'absence de doublons exacts entre eux selon les empreintes enregistrées.

### Classes étudiées

| ID | Classe | Nombre d'images |
|---:|---|---:|
| 0 | Tache bactérienne | 2 127 |
| 1 | Alternariose | 1 000 |
| 2 | Mildiou | 1 901 |
| 3 | Cladosporiose | 952 |
| 4 | Septoriose | 1 771 |
| 5 | Tétranyque à deux points | 1 676 |
| 6 | Corynesporiose | 1 404 |
| 7 | Virus de l'enroulement jaune | 3 208 |
| 8 | Virus de la mosaïque | 373 |
| 9 | Feuille saine | 1 585 |
| | **Total** | **15 997** |

### Prétraitement

- Conversion des images en RGB.
- Redimensionnement en 224 × 224 pixels.
- Redimensionnement bilinéaire avec TensorFlow.
- Conservation de la plage initiale des pixels entre 0 et 255.
- Normalisation intégrée aux modèles.
- Augmentation des données pendant l'entraînement.
- Utilisation de poids de classes pour prendre en compte le déséquilibre des données.

Les fichiers de répartition sont disponibles dans le dossier `dataset/`.

Les images brutes ne sont pas incluses dans le dépôt Git. Les chemins historiques enregistrés dans les CSV correspondent à l'environnement Kaggle et doivent être adaptés à l'emplacement réel des images pour reproduire les entraînements.

## 9. Méthodologie expérimentale

La partie intelligence artificielle est organisée en six notebooks Jupyter.

| Notebook | Description |
|---|---|
| `01_data_exploration.ipynb` | Exploration et analyse du dataset |
| `02_data_preprocessing.ipynb` | Nettoyage, préparation et répartition des données |
| `03_cnn_training.ipynb` | Construction et entraînement du CNN personnalisé |
| `04_mobilenetv2_training.ipynb` | Transfer Learning et Fine-tuning |
| `05_model_evaluation.ipynb` | Évaluation et comparaison des modèles |
| `06_gradcam.ipynb` | Explicabilité, analyse visuelle et tests externes |

Les notebooks conservent les étapes expérimentales et leurs résultats d'exécution.

## 10. Modèles étudiés

### 10.1 CNN personnalisé

Le premier modèle est un réseau de neurones convolutif construit spécifiquement pour le problème de classification des feuilles de tomate.

Il constitue un modèle de référence permettant d'évaluer l'apport des architectures préentraînées.

- Nombre de paramètres : 458 218.
- Nombre d'époques réalisées : 20.
- Accuracy sur le test : 89,25 %.
- Temps d'entraînement : 17,87 minutes.

### 10.2 MobileNetV2 — Transfer Learning

Le deuxième modèle exploite MobileNetV2 comme extracteur de caractéristiques préentraîné.

La base convolutive est gelée pendant cette première phase d'entraînement.

- Nombre de paramètres : 2 588 490.
- Nombre d'époques réalisées : 10.
- Accuracy sur le test : 88,88 %.
- Temps d'entraînement : 4,83 minutes.

### 10.3 MobileNetV2 — Fine-tuning

Le troisième modèle poursuit l'entraînement de MobileNetV2 en ajustant une partie des couches préentraînées.

Cette stratégie permet d'adapter les caractéristiques apprises aux spécificités des maladies des feuilles de tomate.

- Nombre total de paramètres : 2 588 490.
- Paramètres entraînables : 1 993 866.
- Époques de Transfer Learning : 10.
- Époques de Fine-tuning : 15.
- Temps cumulé d'entraînement : 12,72 minutes.
- Accuracy du modèle sauvegardé sur la validation : 94,42 %.
- Meilleure accuracy observée sur la validation : 94,71 %.
- Accuracy sur le test : 93,50 %.

Ce modèle est retenu pour l'intégration dans l'application web.

## 11. Comparaison des performances

Les trois modèles ont été évalués sur le même ensemble de 2 400 images de test.

| Modèle | Accuracy | Precision macro | Recall macro | F1 macro |
|---|---:|---:|---:|---:|
| CNN personnalisé | 89,25 % | 89,22 % | 87,55 % | 87,89 % |
| MobileNetV2 Transfer Learning | 88,88 % | 88,21 % | 88,08 % | 87,66 % |
| **MobileNetV2 Fine-tuning** | **93,50 %** | **93,58 %** | **92,49 %** | **92,67 %** |

### Comparaison des ressources

| Modèle | Entraînement | Taille | Inférence moyenne |
|---|---:|---:|---:|
| CNN personnalisé | 17,87 min | 5,34 Mio | 19,49 ms |
| MobileNetV2 Transfer Learning | 4,83 min | 12,98 Mio | 203,83 ms |
| MobileNetV2 Fine-tuning | 12,72 min | 25,68 Mio | 189,97 ms |

Les temps d'inférence correspondent aux mesures expérimentales réalisées sur GPU dans Google Colab, avec 10 exécutions de préchauffage et 100 mesures.

Ils ne représentent pas le temps total de réponse de l'API et peuvent varier selon le matériel et l'environnement d'exécution.

Le temps d'entraînement du modèle Fine-tuned inclut les phases de Transfer Learning et de Fine-tuning.

### Analyse du modèle final

| Indicateur | Valeur |
|---|---:|
| Prédictions correctes | 2 244 |
| Prédictions incorrectes | 156 |
| Accuracy | 93,50 % |
| F1-score pondéré | 93,49 % |

Le Fine-tuning améliore l'accuracy de 4,25 points de pourcentage par rapport au CNN personnalisé.

Le modèle final présente le meilleur compromis observé en matière de qualité de classification parmi les trois modèles étudiés, au prix d'une taille et d'un temps d'inférence supérieurs à ceux du CNN personnalisé.

## 12. Performances par classe

| Classe | Precision | Recall | F1-score |
|---|---:|---:|---:|
| Tache bactérienne | 95,41 % | 97,81 % | 96,59 % |
| Alternariose | 94,78 % | 72,67 % | 82,26 % |
| Mildiou | 91,72 % | 97,19 % | 94,38 % |
| Cladosporiose | 90,26 % | 97,20 % | 93,60 % |
| Septoriose | 96,39 % | 90,23 % | 93,20 % |
| Tétranyque à deux points | 96,35 % | 84,06 % | 89,79 % |
| Corynesporiose | 76,58 % | 97,63 % | 85,83 % |
| Virus de l'enroulement jaune | 99,57 % | 96,05 % | 97,78 % |
| Virus de la mosaïque | 100,00 % | 92,86 % | 96,30 % |
| Feuille saine | 94,78 % | 99,16 % | 96,92 % |

Le virus de l'enroulement jaune présente le meilleur F1-score.

L'alternariose reste la classe la plus difficile à reconnaître selon le recall et le F1-score.

L'analyse des erreurs met notamment en évidence des confusions entre certaines maladies présentant des symptômes visuellement similaires.

### Analyse visuelle des erreurs

![Images mal classées](results/misclassified_images.png)

## 13. Intelligence artificielle explicable — Grad-CAM

Grad-CAM (Gradient-weighted Class Activation Mapping) est une méthode d'explicabilité permettant de visualiser les régions d'une image qui contribuent à la prédiction d'un réseau convolutif.

Une version finale de Grad-CAM a été développée et intégrée dans LeafCare AI.

### Configuration retenue

| Paramètre | Valeur |
|---|---|
| Architecture | MobileNetV2 |
| Version | Grad-CAM V2 |
| Couche cible | Conv_1 |
| Cible des gradients | Logits |
| Résolution de la carte | 7 × 7 |
| Colormap | Jet |
| Alpha de superposition | 0,4 |
| Taille maximale de la visualisation backend | 1 024 pixels sur le côté le plus long |

La configuration est enregistrée dans `models/gradcam_config.json`.

### Visualisation des dix classes

![Grad-CAM des dix classes](results/gradcam/gradcam_all_classes.png)

### Comparaison des méthodes

![Comparaison Softmax et Logits](results/gradcam/gradcam_softmax_vs_logits.png)

Les expérimentations ont permis de comparer différentes couches convolutives ainsi que différentes cibles de gradients.

Grad-CAM fournit une indication visuelle des régions importantes pour la prédiction. Il ne constitue pas une segmentation précise des zones malades et ne garantit pas que la classification est correcte.

## 14. Tests sur des images externes

Cinq images externes distinctes ont été utilisées afin d'examiner le comportement du modèle sur des images différentes de celles du dataset de référence.

| Image | Prédiction | Confiance |
|---|---|---:|
| Alternariose | Alternariose | 99,998 % |
| Mildiou | Mildiou | 98,981 % |
| Tache septorienne | Septoriose | 97,725 % |
| Feuille supposée saine | Mildiou | 80,002 % |
| Virus de l'enroulement jaune | Mildiou | 99,831 % |

Trois prédictions sur cinq correspondent aux classes suggérées par les noms des fichiers.

Les classes attendues de ces images n'ont pas été confirmées par un expert agricole. Ces observations ne constituent donc pas une mesure fiable de l'accuracy en conditions réelles.

Elles mettent néanmoins en évidence les difficultés potentielles de généralisation liées aux variations de luminosité, d'arrière-plan et de conditions de prise de vue.

Les images, les visualisations Grad-CAM et les résultats numériques sont disponibles dans :

`results/gradcam/external_tests/`

## 15. Backend — FastAPI

Le backend assure la communication entre le modèle d'intelligence artificielle et l'interface utilisateur.

### Responsabilités

- Validation des fichiers reçus.
- Prétraitement des images.
- Chargement et mise en cache du modèle.
- Exécution des prédictions.
- Génération optionnelle de Grad-CAM.
- Gestion du catalogue des maladies.
- Gestion des erreurs HTTP.
- Vérification de la disponibilité du modèle.

### Endpoints disponibles

| Méthode | Endpoint | Description |
|---|---|---|
| GET | `/` | Informations générales de l'API |
| GET | `/api/health` | Vérification de la disponibilité du modèle |
| GET | `/api/diseases` | Liste des dix classes |
| GET | `/api/diseases/{class_name}` | Informations détaillées sur une classe |
| POST | `/api/predict` | Classification d'une image |

### Documentation interactive

Une fois le backend démarré :

- Swagger UI : http://127.0.0.1:8000/docs
- ReDoc : http://127.0.0.1:8000/redoc
- Health Check : http://127.0.0.1:8000/api/health

### Validation des images

- Formats acceptés : JPG, JPEG et PNG.
- Taille maximale : 10 Mio.
- Nombre maximal de pixels : 20 millions.
- Vérification du format et de l'intégrité du fichier.
- Vérification des dimensions avant le traitement.

### Exemple de requête

```bash
curl -X POST "http://127.0.0.1:8000/api/predict" \
  -F "file=@leaf.jpg" \
  -F "include_gradcam=true"
```

Sous Windows PowerShell :

```powershell
curl.exe -X POST "http://127.0.0.1:8000/api/predict" -F "file=@leaf.jpg" -F "include_gradcam=true"
```

Remplacer `leaf.jpg` par le chemin d'une image valide.

### Structure de la réponse

La réponse de prédiction contient notamment :

- `success`
- `filename`
- `model`
- `class_id`
- `predicted_class`
- `confidence`
- `confidence_percentage`
- `top3`
- `disease`
- `gradcam`
- `processing_time_ms`
- `disclaimer`

Lorsque Grad-CAM est désactivé, le champ `gradcam` vaut `null`.

### Health Check

L'endpoint `/api/health` vérifie notamment :

- La présence du modèle et du fichier des classes.
- Le chargement du modèle.
- La présence de dix classes valides et distinctes.
- La compatibilité des dimensions d'entrée.
- La compatibilité du nombre de sorties.

Une réponse HTTP 200 avec `ready: true` indique que ces vérifications ont réussi.

Une réponse HTTP 503 indique que le modèle est indisponible ou incompatible.

## 16. Frontend — React

L'interface utilisateur est développée avec React, Vite et Tailwind CSS.

Elle adopte une architecture modulaire basée sur des composants réutilisables.

### Pages disponibles

| Route | Page |
|---|---|
| `/` | Accueil |
| `/diagnostic` | Diagnostic intelligent |
| `/maladies` | Catalogue des maladies |
| `/maladies/:className` | Détails d'une maladie |
| `/performances` | Tableau de bord des performances |
| `/a-propos` | Présentation du projet |

Une page 404 est également prévue pour les routes inexistantes.

### Caractéristiques techniques

- Interface responsive.
- Navigation avec React Router.
- Communication avec l'API via Axios.
- Gestion des états de chargement et des erreurs.
- Visualisations interactives avec Recharts.
- Chargement différé des pages.
- Prévisualisation locale des images.
- Libération des URL temporaires après utilisation.
- Configuration de l'URL du backend par variable d'environnement.

## 17. Installation et exécution

### Prérequis

- Git.
- Python.
- Node.js.
- npm.

Environnement de développement vérifié :

| Outil | Version |
|---|---|
| Python | 3.13.7 |
| Node.js | 26.13.1 |
| npm | 11.20.0 |
| TensorFlow | 2.21.0 |
| FastAPI | 0.167.0 |
| Uvicorn | 0.56.0 |
| React | 19.3.1 |
| Vite | 8.4.x |

### 17.1 Cloner le dépôt

```bash
git clone https://github.com/qamarmaarouf60-cpu/leafCare-AI.git
cd leafCare-AI
```

Les instructions supposent que la branche utilisée contient les fichiers du backend, du frontend et du modèle final.

### 17.2 Créer un environnement Python

Sous Windows PowerShell :

```powershell
python -m venv .venv
.\.venv\Scripts\Activate.ps1
```

Sous Linux ou macOS :

```bash
python3 -m venv .venv
source .venv/bin/activate
```

### 17.3 Installer les dépendances backend

Depuis la racine du projet :

```bash
python -m pip install -r backend/requirements.txt
```

Pour installer également les dépendances de développement et de test :

```bash
python -m pip install -r backend/requirements-dev.txt
```

### 17.4 Vérifier les fichiers du modèle

Les fichiers suivants doivent être disponibles :

```text
models/
├── mobilenetv2_finetuned.keras
├── class_names.json
└── gradcam_config.json
```

Aucun réentraînement n'est nécessaire pour utiliser l'application lorsque ces fichiers sont présents.

### 17.5 Démarrer le backend

```bash
cd backend
python -m uvicorn app.main:app --reload
```

Adresse :

http://127.0.0.1:8000

Conserver ce terminal ouvert.

### 17.6 Installer le frontend

Dans un deuxième terminal, depuis la racine du projet :

```bash
cd frontend
npm ci
```

### 17.7 Configurer le frontend

Sous Windows PowerShell :

```powershell
Copy-Item .env.example .env
```

Sous Linux ou macOS :

```bash
cp .env.example .env
```

Le fichier `.env` doit contenir :

```env
VITE_API_URL=http://127.0.0.1:8000/api
```

### 17.8 Démarrer le frontend

```bash
npm run dev
```

Adresse par défaut :

http://localhost:5173

Le backend et le frontend doivent être exécutés simultanément.

### 17.9 Compiler le frontend

```bash
npm run build
```

Pour prévisualiser la version compilée :

```bash
npm run preview
```

Adresse par défaut :

http://localhost:4173

Les origines locales utilisant les ports 5173 et 4173 sont autorisées par la configuration CORS du backend.

## 18. Structure du projet

```text
LeafCare-AI/
│
├── backend/
│   ├── app/
│   │   ├── data/
│   │   ├── routes/
│   │   ├── services/
│   │   ├── config.py
│   │   ├── main.py
│   │   └── schemas.py
│   ├── requirements.txt
│   └── requirements-dev.txt
│
├── dataset/
│   ├── train.csv
│   ├── validation.csv
│   └── test.csv
│
├── frontend/
│   ├── public/
│   ├── src/
│   │   ├── assets/
│   │   ├── components/
│   │   ├── data/
│   │   ├── hooks/
│   │   ├── layouts/
│   │   ├── pages/
│   │   ├── services/
│   │   ├── utils/
│   │   ├── App.jsx
│   │   ├── index.css
│   │   └── main.jsx
│   ├── .env.example
│   ├── package.json
│   └── vite.config.js
│
├── models/
│   ├── class_names.json
│   ├── gradcam_config.json
│   └── mobilenetv2_finetuned.keras
│
├── notebooks/
│   ├── 01_data_exploration.ipynb
│   ├── 02_data_preprocessing.ipynb
│   ├── 03_cnn_training.ipynb
│   ├── 04_mobilenetv2_training.ipynb
│   ├── 05_model_evaluation.ipynb
│   └── 06_gradcam.ipynb
│
├── results/
│   ├── gradcam/
│   │   └── external_tests/
│   ├── final_model_summary.json
│   ├── model_comparison.json
│   └── autres résultats expérimentaux
│
├── .gitignore
└── README.md
```

Cette structure présente les principaux fichiers destinés au dépôt.

Les modèles intermédiaires, les images brutes, les environnements virtuels, les dépendances Node.js et les artefacts d'audit locaux sont exclus du suivi Git.

## 19. Tests et validation

Plusieurs vérifications ont été réalisées pendant le développement.

### Intelligence artificielle

- Vérification de la répartition des données.
- Vérification des doublons exacts.
- Évaluation sur un ensemble de test distinct.
- Comparaison des trois modèles.
- Analyse des erreurs de classification.
- Vérification de la cohérence des prédictions avec Grad-CAM.

### Backend

- Vérification des endpoints REST.
- Prédiction avec et sans Grad-CAM.
- Gestion des fichiers vides ou corrompus.
- Rejet des formats non autorisés.
- Rejet des images dépassant les limites.
- Gestion des classes inexistantes.
- Vérification du Health Check.
- Vérification des origines CORS autorisées.

### Frontend

- Vérification de la navigation.
- Vérification de l'affichage responsive.
- Vérification des formulaires d'importation.
- Vérification des résultats de diagnostic.
- Vérification du catalogue des maladies.
- Vérification des graphiques de performances.
- Gestion des erreurs réseau.
- Vérification de la compilation.

Commandes de validation du frontend :

```bash
cd frontend
npm run lint
npm run build
```

Les tests de non-régression réalisés après le nettoyage du projet ont été validés.

## 20. Limites

Malgré les performances obtenues, certaines limites doivent être prises en considération.

- Le modèle est spécialisé dans les feuilles de tomate.
- La classification est limitée aux dix classes étudiées.
- Les images PlantVillage ne représentent pas toutes les conditions agricoles réelles.
- Les performances peuvent diminuer sur des images externes.
- Un score de confiance élevé ne garantit pas une prédiction correcte.
- Grad-CAM ne constitue pas une segmentation des symptômes.
- Le système ne remplace pas un diagnostic réalisé par un expert.
- Les temps de traitement dépendent du matériel utilisé.
- La reproduction complète des entraînements nécessite les données brutes et l'adaptation des chemins des notebooks et des CSV.

## 21. Perspectives d'amélioration

- Collecter davantage d'images en conditions agricoles réelles.
- Étendre le système à d'autres espèces végétales.
- Améliorer la reconnaissance des classes difficiles.
- Étudier la calibration des scores de confiance.
- Détecter les images ne correspondant pas aux classes connues.
- Étudier la quantification et l'optimisation du modèle.
- Développer une application mobile.
- Ajouter un historique des diagnostics.
- Déployer l'application sur une infrastructure accessible à distance.
- Renforcer la validation avec des experts agricoles.

## 22. Auteurs

Projet académique réalisé par :

- Maarouf Qamar
- Cheikh Mahmoud
- Mountassir Ikram

**Établissement :** École Marocaine des Sciences de l'Ingénieur (EMSI)

**Classe :** 4IIR

## 23. Références

- PlantVillage Dataset : https://www.kaggle.com/datasets/emmarex/plantdisease
- TensorFlow : https://www.tensorflow.org/
- Keras : https://keras.io/
- MobileNetV2 : https://arxiv.org/abs/1801.04381
- Grad-CAM : https://arxiv.org/abs/1610.02391
- FastAPI : https://fastapi.tiangolo.com/
- React : https://react.dev/
- Tailwind CSS : https://tailwindcss.com/
- Vite : https://vite.dev/

## 24. Statut du projet

Les principales fonctionnalités d'intelligence artificielle, du backend et du frontend sont implémentées et intégrées.

Le projet est en phase de finalisation documentaire et de validation avant sa publication finale.

---

**LeafCare AI — Deep Learning for Intelligent Plant Disease Detection**

Projet académique — EMSI
