
# Dataset — LeafCare AI

## 1. Présentation

Le dataset utilisé dans le projet LeafCare AI est issu de PlantVillage, un ensemble de données destiné à l'étude et à la classification des maladies des plantes à partir d'images.

Dans le cadre de ce projet, seules les images correspondant aux feuilles de tomate ont été sélectionnées.

L'objectif est de construire un système de classification capable de distinguer neuf catégories de maladies ou d'affections ainsi qu'une catégorie de feuilles saines.

## 2. Source des données

- Nom : PlantVillage
- Plateforme : Kaggle
- Dataset : emmarex/plantdisease
- Espèce végétale étudiée : Tomate
- Type de données : Images de feuilles
- Nombre de classes : 10
- Type de problème : Classification multiclasse supervisée

Lien de téléchargement :

https://www.kaggle.com/datasets/emmarex/plantdisease

Les images brutes ne sont pas distribuées dans ce dépôt Git. Elles doivent être récupérées depuis leur source originale, conformément aux conditions d'utilisation du dataset.

## 3. Exploration initiale

L'exploration des données a permis d'étudier :

- Le nombre total d'images.
- La distribution des classes.
- Les dimensions des images.
- Les caractéristiques visuelles des feuilles.
- Le déséquilibre entre les classes.
- La présence de doublons exacts.

Cette étape est documentée dans le notebook :

[01_data_exploration.ipynb](../notebooks/01_data_exploration.ipynb)

## 4. Nettoyage des données

Le dataset initial contient 16 011 images de feuilles de tomate.

Une procédure de détection des doublons exacts a été réalisée à l'aide de la fonction de hachage SHA-256.

Chaque image est associée à une empreinte numérique permettant d'identifier les fichiers dont le contenu binaire est identique.

| Indicateur | Nombre |
|---|---:|
| Images initiales | 16 011 |
| Doublons exacts supprimés | 14 |
| Images après nettoyage | 15 997 |
| Taux de conservation | 99,91 % |

La suppression des doublons contribue à réduire le risque de fuite de données entre les ensembles d'entraînement, de validation et de test.

Cette méthode détecte les fichiers strictement identiques, mais ne garantit pas l'absence d'images visuellement similaires ou de quasi-doublons.

## 5. Classes du dataset

Le dataset final contient dix classes.

Les identifiants numériques correspondent à l'ordre des classes utilisé par les modèles d'intelligence artificielle.

| ID | Classe originale | Nom français | Images |
|---:|---|---|---:|
| 0 | Tomato_Bacterial_spot | Tache bactérienne | 2 127 |
| 1 | Tomato_Early_blight | Alternariose | 1 000 |
| 2 | Tomato_Late_blight | Mildiou | 1 901 |
| 3 | Tomato_Leaf_Mold | Cladosporiose | 952 |
| 4 | Tomato_Septoria_leaf_spot | Septoriose | 1 771 |
| 5 | Tomato_Spider_mites_Two_spotted_spider_mite | Tétranyque à deux points | 1 676 |
| 6 | Tomato__Target_Spot | Corynesporiose | 1 404 |
| 7 | Tomato__Tomato_YellowLeaf__Curl_Virus | Virus de l'enroulement jaune | 3 208 |
| 8 | Tomato__Tomato_mosaic_virus | Virus de la mosaïque | 373 |
| 9 | Tomato_healthy | Feuille saine | 1 585 |
| | | Total | 15 997 |

L'ordre officiel des classes est enregistré dans :

[models/class_names.json](../models/class_names.json)

Cet ordre doit être conservé lors de l'entraînement, de l'évaluation et de l'intégration des modèles.

## 6. Déséquilibre des classes

Le dataset présente une distribution non uniforme des images.

La classe la plus représentée est le virus de l'enroulement jaune, avec 3 208 images.

La classe la moins représentée est le virus de la mosaïque, avec 373 images.

Ce déséquilibre peut influencer l'apprentissage et favoriser certaines classes majoritaires.

Afin de limiter cet effet, des poids de classes ont été utilisés pendant l'entraînement.

L'évaluation prend également en compte des métriques complémentaires à l'accuracy, notamment :

- La precision macro.
- Le recall macro.
- Le F1-score macro.
- Le F1-score pondéré.
- Les performances individuelles de chaque classe.
- Les matrices de confusion.

## 7. Répartition des données

Après nettoyage, les 15 997 images ont été réparties en trois ensembles distincts.

| Ensemble | Nombre d'images | Proportion approximative |
|---|---:|---:|
| Entraînement | 11 197 | 70 % |
| Validation | 2 400 | 15 % |
| Test | 2 400 | 15 % |
| Total | 15 997 | 100 % |

### Ensemble d'entraînement

L'ensemble d'entraînement est utilisé pour ajuster les paramètres des modèles de Deep Learning.

Il contient 11 197 images.

### Ensemble de validation

L'ensemble de validation permet de suivre les performances pendant l'entraînement et de sélectionner les configurations ou checkpoints les plus adaptés.

Il contient 2 400 images.

### Ensemble de test

L'ensemble de test est utilisé pour évaluer les performances des modèles entraînés.

Il contient 2 400 images et constitue une base commune pour comparer les trois modèles étudiés.

## 8. Distribution détaillée par classe

| Classe | Train | Validation | Test | Total |
|---|---:|---:|---:|---:|
| Tache bactérienne | 1 489 | 319 | 319 | 2 127 |
| Alternariose | 700 | 150 | 150 | 1 000 |
| Mildiou | 1 331 | 285 | 285 | 1 901 |
| Cladosporiose | 666 | 143 | 143 | 952 |
| Septoriose | 1 240 | 265 | 266 | 1 771 |
| Tétranyque à deux points | 1 173 | 252 | 251 | 1 676 |
| Corynesporiose | 983 | 210 | 211 | 1 404 |
| Virus de l'enroulement jaune | 2 245 | 482 | 481 | 3 208 |
| Virus de la mosaïque | 261 | 56 | 56 | 373 |
| Feuille saine | 1 109 | 238 | 238 | 1 585 |
| **Total** | **11 197** | **2 400** | **2 400** | **15 997** |

Cette répartition conserve approximativement les proportions des classes dans les trois ensembles.

## 9. Vérification de l'intégrité des ensembles

Une vérification des fichiers CSV originaux a été réalisée afin de contrôler les empreintes numériques enregistrées.

| Vérification | Résultat |
|---|---:|
| Empreintes manquantes | 0 |
| Doublons exacts dans Train | 0 |
| Doublons exacts dans Validation | 0 |
| Doublons exacts dans Test | 0 |
| Intersection Train / Validation | 0 |
| Intersection Train / Test | 0 |
| Intersection Validation / Test | 0 |

Ces résultats confirment l'absence de chevauchement entre les ensembles selon les empreintes SHA-256 enregistrées.

Ils ne constituent cependant pas une vérification indépendante des fichiers images bruts, qui ne sont pas inclus dans ce dépôt.

## 10. Prétraitement des images

Les images sont préparées afin de respecter les dimensions d'entrée des modèles.

### Configuration

| Paramètre | Valeur |
|---|---|
| Largeur | 224 pixels |
| Hauteur | 224 pixels |
| Nombre de canaux | 3 |
| Espace colorimétrique | RGB |
| Dimensions d'entrée | 224 × 224 × 3 |
| Type numérique pour le modèle | float32 |
| Plage initiale des pixels | 0 à 255 |
| Méthode de redimensionnement | Bilinéaire |
| Bibliothèque | TensorFlow |

### Normalisation

La normalisation des pixels est intégrée aux architectures des modèles.

Les images sont transmises avec une plage initiale de valeurs comprise entre 0 et 255.

Chaque modèle applique ensuite le prétraitement correspondant à son architecture.

Cette approche permet de conserver une cohérence entre les phases d'entraînement, d'évaluation et de prédiction dans le backend.

### Augmentation des données

Des techniques d'augmentation des données sont utilisées pendant l'entraînement afin d'améliorer la capacité de généralisation des modèles.

Les transformations exactes sont définies dans les notebooks d'entraînement.

L'augmentation aléatoire des données n'est pas utilisée pour modifier les ensembles de validation et de test lors de leur évaluation.

## 11. Organisation des fichiers

Le dossier dataset contient les fichiers suivants :

```text
dataset/
├── README.md
├── train.csv
├── validation.csv
└── test.csv
```

Les fichiers CSV constituent les manifestes des ensembles de données utilisés lors des expérimentations.

Ils permettent de conserver les informations associées aux images et leur affectation aux différents ensembles.

## 12. Structure des fichiers CSV

Les trois fichiers utilisent la même structure.

| Colonne | Description |
|---|---|
| image_path | Chemin historique de l'image |
| class_name | Nom original de la classe |
| image_hash | Empreinte SHA-256 du fichier |
| width | Largeur originale de l'image |
| height | Hauteur originale de l'image |
| label | Identifiant numérique de la classe |

### Exemple de chemin enregistré

```text
/kaggle/input/plantdisease/PlantVillage/Tomato__Target_Spot/d8e5f744-c590-42a3-bd73-b05c967baeb7___Com.G_TgS_FL 8387.JPG
```

Les chemins correspondent à l'environnement Kaggle utilisé lors de la préparation initiale des données.

Les fichiers CSV ne contiennent pas directement les pixels des images.

## 13. Reproductibilité des expérimentations

Les fichiers train.csv, validation.csv et test.csv correspondent aux répartitions originales utilisées pendant les expérimentations.

Ils sont conservés afin de permettre la reproduction des mêmes ensembles sans générer une nouvelle répartition aléatoire.

Pour reproduire les expérimentations, il est nécessaire de :

1. Télécharger le dataset PlantVillage depuis Kaggle.
2. Extraire les images.
3. Identifier le dossier contenant les classes de feuilles de tomate.
4. Adapter les chemins historiques des fichiers CSV.
5. Vérifier la correspondance entre les images et les empreintes enregistrées.
6. Configurer les chemins utilisés dans les notebooks.
7. Installer les dépendances nécessaires aux expérimentations.
8. Exécuter les notebooks dans l'ordre prévu.

### Adaptation des chemins

Le préfixe historique des chemins est :

```text
/kaggle/input/plantdisease/PlantVillage/
```

Sur une autre machine, ce préfixe doit être remplacé par le chemin réel du dossier contenant les classes.

Par exemple, sous Windows :

```text
D:/datasets/PlantVillage/
```

Sous Google Colab :

```text
/content/datasets/PlantVillage/
```

Ces chemins sont des exemples et doivent être adaptés à l'environnement utilisé.

Il est recommandé de conserver les CSV originaux et d'effectuer les adaptations sur des copies ou directement lors du chargement des données.

### Ordre des notebooks

| Ordre | Notebook |
|---:|---|
| 1 | 01_data_exploration.ipynb |
| 2 | 02_data_preprocessing.ipynb |
| 3 | 03_cnn_training.ipynb |
| 4 | 04_mobilenetv2_training.ipynb |
| 5 | 05_model_evaluation.ipynb |
| 6 | 06_gradcam.ipynb |

Pour reproduire exactement la répartition originale, il faut réutiliser les manifestes CSV fournis plutôt que les écraser avec une nouvelle répartition.

Les résultats numériques peuvent varier selon les versions des bibliothèques, les paramètres aléatoires et le matériel utilisé.

## 14. Utilisation dans LeafCare AI

Le dataset a été utilisé pour entraîner et évaluer trois modèles :

- CNN personnalisé.
- MobileNetV2 avec Transfer Learning.
- MobileNetV2 avec Transfer Learning et Fine-tuning.

Le modèle MobileNetV2 Fine-tuned a obtenu une accuracy de 93,50 % sur les 2 400 images de test.

Il a été sélectionné pour l'intégration dans l'application web.

Le fonctionnement de l'application ne nécessite pas la présence des images brutes du dataset lorsque le modèle final entraîné et ses fichiers de configuration sont disponibles.

## 15. Visualisation des données

### Exemples d'images

![Exemples de feuilles de tomate](../results/sample_images.png)

Cette illustration présente des exemples issus des données étudiées dans le projet.

## 16. Limites du dataset

Les principales limites identifiées sont les suivantes :

- Le dataset est limité aux feuilles de tomate sélectionnées.
- Certaines classes sont moins représentées que d'autres.
- Les conditions de prise de vue ne représentent pas toutes les situations agricoles réelles.
- Les arrière-plans et les conditions d'éclairage peuvent influencer les prédictions.
- La détection des doublons exacts ne garantit pas l'absence de quasi-doublons.
- Les annotations sont celles du dataset source.
- Les performances obtenues sur PlantVillage ne garantissent pas les mêmes résultats en conditions réelles.

Des expérimentations complémentaires sur des images externes ont été réalisées pour étudier ces limites.

## 17. Références

- PlantVillage Dataset : https://www.kaggle.com/datasets/emmarex/plantdisease
- TensorFlow : https://www.tensorflow.org/
- Keras : https://keras.io/
- Scikit-learn : https://scikit-learn.org/

## 18. Auteurs

Projet LeafCare AI réalisé par :

- Maarouf Qamar
- Cheikh Mahmoud
- Mountassir Ikram

École Marocaine des Sciences de l'Ingénieur — EMSI

Classe : 4IIR

---

[Retour à la documentation principale](../README.md)
