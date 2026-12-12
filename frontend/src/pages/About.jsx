import { Link } from "react-router-dom";

import {
  Leaf,
  Brain,
  Target,
  Sprout,
  Database,
  Code2,
  Server,
  Monitor,
  Layers,
  UploadCloud,
  Image,
  Cpu,
  Eye,
  ClipboardCheck,
  ArrowDown,
  ArrowRight,
  ScanLine,
  BarChart3,
  GraduationCap,
  ShieldCheck,
  AlertTriangle,
  CheckCircle2,
} from "lucide-react";

import metrics from "../data/modelMetrics.json";

const technologies = [
  {
    name: "React",
    category: "Frontend",
    description: "Création de l'interface utilisateur interactive.",
    icon: Monitor,
  },
  {
    name: "Tailwind CSS",
    category: "Frontend",
    description: "Design responsive et mise en forme de l'application.",
    icon: Layers,
  },
  {
    name: "FastAPI",
    category: "Backend",
    description: "Communication entre le frontend et le modèle IA.",
    icon: Server,
  },
  {
    name: "Python",
    category: "Intelligence artificielle",
    description: "Développement du pipeline de traitement et de prédiction.",
    icon: Code2,
  },
  {
    name: "TensorFlow & Keras",
    category: "Deep Learning",
    description: "Construction, entraînement et évaluation des modèles.",
    icon: Brain,
  },
  {
    name: "MobileNetV2",
    category: "Deep Learning",
    description: "Architecture de classification basée sur le Transfer Learning.",
    icon: Cpu,
  },
  {
    name: "Grad-CAM",
    category: "Explainable AI",
    description: "Visualisation des régions contribuant à la prédiction.",
    icon: Eye,
  },
  {
    name: "PlantVillage",
    category: "Dataset",
    description: "Ensemble d'images utilisé pour entraîner et évaluer les modèles.",
    icon: Database,
  },
  {
    name: "Recharts",
    category: "Visualisation",
    description: "Présentation interactive des résultats expérimentaux.",
    icon: BarChart3,
  },
];

const architecture = [
  {
    title: "Interface utilisateur",
    technology: "React + Tailwind CSS",
    description:
      "Importation des images, consultation des diagnostics et visualisation des performances.",
    icon: Monitor,
  },
  {
    title: "API REST",
    technology: "FastAPI",
    description:
      "Réception des requêtes HTTP, validation des fichiers et orchestration du diagnostic.",
    icon: Server,
  },
  {
    title: "Moteur d'intelligence artificielle",
    technology: "TensorFlow + MobileNetV2",
    description:
      "Prétraitement des images et classification parmi les dix classes reconnues.",
    icon: Brain,
  },
  {
    title: "Explication et informations agricoles",
    technology: "Grad-CAM + JSON",
    description:
      "Génération de la visualisation explicative et récupération des informations sur la classe prédite.",
    icon: Eye,
  },
];

const pipeline = [
  {
    title: "Importation",
    description:
      "L'utilisateur sélectionne une photographie de feuille de tomate.",
    icon: UploadCloud,
  },
  {
    title: "Validation",
    description:
      "Le backend vérifie le format, la taille et la validité de l'image.",
    icon: ShieldCheck,
  },
  {
    title: "Prétraitement",
    description:
      "L'image est convertie en RGB et redimensionnée à 224 × 224 pixels.",
    icon: Image,
  },
  {
    title: "Prédiction",
    description:
      "MobileNetV2 calcule les probabilités associées aux dix classes.",
    icon: Cpu,
  },
  {
    title: "Explication",
    description:
      "Grad-CAM génère une carte des régions contribuant à la prédiction, si cette option est activée.",
    icon: Eye,
  },
  {
    title: "Résultat",
    description:
      "L'application affiche la classe prédite, le score de confiance et les informations agricoles.",
    icon: ClipboardCheck,
  },
];

const methodology = [
  {
    title: "Exploration des données",
    description:
      "Analyse du dataset PlantVillage, des classes et de la distribution des images.",
  },
  {
    title: "Préparation du dataset",
    description:
      "Suppression des doublons exacts et séparation en ensembles d'entraînement, de validation et de test.",
  },
  {
    title: "Entraînement du CNN personnalisé",
    description:
      "Construction d'un réseau de neurones convolutif servant de modèle de référence.",
  },
  {
    title: "Transfer Learning",
    description:
      "Utilisation de MobileNetV2 préentraîné pour exploiter les représentations visuelles déjà apprises.",
  },
  {
    title: "Fine-tuning",
    description:
      "Adaptation d'une partie du réseau aux caractéristiques spécifiques des feuilles de tomate.",
  },
  {
    title: "Évaluation comparative",
    description:
      "Comparaison de l'accuracy, de la précision, du rappel et du F1-score sur le jeu de test.",
  },
  {
    title: "Intelligence artificielle explicable",
    description:
      "Intégration de Grad-CAM afin de mieux comprendre les prédictions du modèle final.",
  },
  {
    title: "Intégration applicative",
    description:
      "Intégration du modèle sélectionné dans FastAPI et développement de l'interface React.",
  },
];

function SectionTitle({ icon: Icon, title, description }) {
  return (
    <div className="mb-8">

      <div className="flex items-center gap-3">

        <div className="rounded-xl bg-green-100 p-3 text-green-700">
          <Icon size={26} />
        </div>

        <h2 className="text-2xl font-bold text-green-950">
          {title}
        </h2>

      </div>

      {description && (
        <p className="mt-4 leading-relaxed text-slate-500">
          {description}
        </p>
      )}

    </div>
  );
}

export default function About() {
  const { dataset, models, selectedModel } = metrics;

  const finalModel = models.find(
    (model) => model.id === selectedModel
  );

  return (
    <section className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:py-16">

      {/* Hero Section */}
      <div className="mb-12 overflow-hidden rounded-3xl bg-gradient-to-br from-green-950 to-green-700 px-6 py-16 text-center text-white sm:px-12">

        <div className="mb-6 inline-flex rounded-3xl bg-white/15 p-6">
          <Leaf size={55} />
        </div>

        <div className="mb-5 flex justify-center">

          <span className="inline-flex items-center gap-2 rounded-full bg-white/15 px-4 py-2 text-xs font-semibold">

            <GraduationCap size={17} />

            Projet académique — EMSI

          </span>

        </div>

        <h1 className="text-4xl font-bold sm:text-6xl">
          À propos de LeafCare AI
        </h1>

        <p className="mx-auto mt-6 max-w-3xl text-lg leading-relaxed text-green-100">

          L'intelligence artificielle au service de
          l'agriculture et de la santé des plantes.

        </p>

        <p className="mx-auto mt-4 max-w-2xl text-sm leading-relaxed text-green-200">

          Une application intelligente de détection
          et de classification des maladies des
          feuilles de tomate basée sur le Deep Learning.

        </p>

      </div>

      {/* Project Statistics */}
      <div className="mb-12 grid grid-cols-2 gap-4 lg:grid-cols-4">

        {[
          {
            label: "Images du dataset",
            value: dataset.totalImages.toLocaleString("fr-FR"),
          },
          {
            label: "Classes reconnues",
            value: dataset.classes,
          },
          {
            label: "Modèles évalués",
            value: models.length,
          },
          {
            label: "Accuracy sur le test",
            value: `${finalModel.accuracy.toFixed(2)} %`,
          },
        ].map((item) => (
          <div
            key={item.label}
            className="rounded-2xl border border-green-100 bg-white p-5 text-center shadow-sm"
          >

            <p className="text-3xl font-bold text-green-800">
              {item.value}
            </p>

            <p className="mt-3 text-sm text-slate-500">
              {item.label}
            </p>

          </div>
        ))}

      </div>

      {/* Context and Problem */}
      <div className="mb-12 grid gap-6 lg:grid-cols-2">

        <div className="rounded-2xl border border-green-100 bg-white p-7 shadow-sm">

          <SectionTitle
            icon={Sprout}
            title="Contexte du projet"
          />

          <div className="space-y-4 text-sm leading-relaxed text-slate-600">

            <p>

              L'agriculture joue un rôle essentiel dans
              la sécurité alimentaire et le développement
              économique. Cependant, les cultures sont
              exposées à différentes maladies pouvant
              affecter leur croissance et leur rendement.

            </p>

            <p>

              La tomate est particulièrement concernée
              par plusieurs maladies bactériennes,
              fongiques et virales, ainsi que par
              certains ravageurs.

            </p>

            <p>

              L'identification précoce de ces problèmes
              représente un enjeu important pour
              améliorer la gestion des cultures.

            </p>

          </div>

        </div>

        <div className="rounded-2xl border border-green-100 bg-white p-7 shadow-sm">

          <SectionTitle
            icon={Target}
            title="Problématique"
          />

          <div className="space-y-4 text-sm leading-relaxed text-slate-600">

            <p>

              Le diagnostic visuel traditionnel nécessite
              souvent des connaissances spécialisées.
              Certaines maladies présentent également
              des symptômes similaires, ce qui peut
              rendre leur identification difficile.

            </p>

            <p>

              Comment exploiter le Deep Learning pour
              identifier automatiquement les maladies
              des feuilles de tomate à partir d'une
              simple photographie ?

            </p>

            <p>

              Comment rendre les prédictions du modèle
              plus compréhensibles pour l'utilisateur ?

            </p>

          </div>

        </div>

      </div>

      {/* Objectives */}
      <div className="mb-12 rounded-2xl border border-green-100 bg-white p-7 shadow-sm">

        <SectionTitle
          icon={Target}
          title="Objectifs du projet"
          description="LeafCare AI propose une solution d'aide au diagnostic fondée sur la vision par ordinateur."
        />

        <div className="grid gap-4 md:grid-cols-2">

          {[
            "Classifier automatiquement les feuilles de tomate.",
            "Reconnaître neuf classes non saines et une classe saine.",
            "Comparer plusieurs architectures de Deep Learning.",
            "Sélectionner le modèle le plus performant en classification.",
            "Expliquer les prédictions grâce à Grad-CAM.",
            "Fournir des informations sur les maladies reconnues.",
            "Proposer une interface web simple et responsive.",
            "Présenter les résultats expérimentaux de manière transparente.",
          ].map((objective) => (
            <div
              key={objective}
              className="flex items-start gap-3 rounded-xl bg-green-50 p-4"
            >

              <CheckCircle2
                size={20}
                className="mt-0.5 shrink-0 text-green-700"
              />

              <p className="text-sm leading-relaxed text-green-900">
                {objective}
              </p>

            </div>
          ))}

        </div>

      </div>

      {/* Technical Architecture */}
      <div className="mb-12 rounded-2xl border border-green-100 bg-white p-7 shadow-sm">

        <SectionTitle
          icon={Layers}
          title="Architecture technique"
          description="L'application repose sur une architecture modulaire séparant l'interface utilisateur, le backend et le moteur d'intelligence artificielle."
        />

        <div className="mx-auto max-w-3xl">

          {architecture.map((item, index) => {
            const Icon = item.icon;

            return (
              <div key={item.title}>

                <div className="flex flex-col items-center gap-5 rounded-2xl border border-green-200 bg-green-50 p-6 text-center sm:flex-row sm:text-left">

                  <div className="shrink-0 rounded-2xl bg-green-700 p-4 text-white">

                    <Icon size={32} />

                  </div>

                  <div>

                    <h3 className="text-lg font-bold text-green-950">
                      {item.title}
                    </h3>

                    <p className="mt-1 text-sm font-semibold text-green-700">
                      {item.technology}
                    </p>

                    <p className="mt-3 text-sm leading-relaxed text-slate-600">
                      {item.description}
                    </p>

                  </div>

                </div>

                {index < architecture.length - 1 && (
                  <div className="flex justify-center py-3">

                    <ArrowDown
                      size={25}
                      className="text-green-600"
                    />

                  </div>
                )}

              </div>
            );
          })}

        </div>

        <p className="mt-6 text-center text-sm text-slate-500">

          Les résultats sont retournés au frontend
          sous forme de données JSON via l'API REST.

        </p>

      </div>

      {/* Image Processing Pipeline */}
      <div className="mb-12 rounded-2xl border border-green-100 bg-white p-7 shadow-sm">

        <SectionTitle
          icon={Cpu}
          title="Pipeline de diagnostic"
          description="Chaque image importée passe par plusieurs étapes avant l'affichage du résultat."
        />

        <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">

          {pipeline.map((item, index) => {
            const Icon = item.icon;

            return (
              <div
                key={item.title}
                className="relative rounded-2xl border border-green-100 bg-green-50 p-6"
              >

                <span className="absolute right-4 top-4 flex h-8 w-8 items-center justify-center rounded-full bg-green-700 text-sm font-bold text-white">
                  {index + 1}
                </span>

                <div className="mb-5 inline-flex rounded-xl bg-white p-3 text-green-700 shadow-sm">

                  <Icon size={28} />

                </div>

                <h3 className="text-lg font-bold text-green-950">
                  {item.title}
                </h3>

                <p className="mt-3 text-sm leading-relaxed text-slate-600">
                  {item.description}
                </p>

              </div>
            );
          })}

        </div>

      </div>

      {/* Deep Learning Methodology */}
      <div className="mb-12 rounded-2xl border border-green-100 bg-white p-7 shadow-sm">

        <SectionTitle
          icon={Brain}
          title="Méthodologie de Deep Learning"
          description="Le développement du modèle repose sur une démarche expérimentale structurée."
        />

        <div className="space-y-6">

          {methodology.map((item, index) => (
            <div
              key={item.title}
              className="relative flex gap-5"
            >

              {index < methodology.length - 1 && (
                <div className="absolute bottom-[-24px] left-5 top-10 w-0.5 bg-green-200" />
              )}

              <div className="relative z-10 flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-green-700 font-bold text-white">

                {index + 1}

              </div>

              <div className="pb-3">

                <h3 className="font-bold text-green-950">
                  {item.title}
                </h3>

                <p className="mt-2 text-sm leading-relaxed text-slate-600">
                  {item.description}
                </p>

              </div>

            </div>
          ))}

        </div>

      </div>

      {/* Explainable AI */}
      <div className="mb-12 rounded-3xl bg-gradient-to-br from-green-950 to-green-800 p-7 text-white sm:p-10">

        <div className="mb-6 inline-flex rounded-2xl bg-white/15 p-4">

          <Eye size={36} />

        </div>

        <h2 className="text-3xl font-bold">
          Intelligence artificielle explicable
        </h2>

        <p className="mt-5 max-w-3xl leading-relaxed text-green-100">

          LeafCare AI ne se limite pas à fournir
          une classe prédite. L'application intègre
          également Grad-CAM, une technique permettant
          de visualiser les régions de l'image qui
          contribuent à la décision du modèle.

        </p>

        <div className="mt-8 grid gap-4 sm:grid-cols-3">

          {[
            {
              title: "Compréhension",
              description:
                "Mieux comprendre les éléments visuels exploités par le modèle.",
            },
            {
              title: "Transparence",
              description:
                "Accompagner la prédiction d'une représentation visuelle.",
            },
            {
              title: "Analyse",
              description:
                "Examiner les zones activées et identifier certains comportements du modèle.",
            },
          ].map((item) => (
            <div
              key={item.title}
              className="rounded-xl bg-white/10 p-5"
            >

              <h3 className="font-bold">
                {item.title}
              </h3>

              <p className="mt-3 text-sm leading-relaxed text-green-100">
                {item.description}
              </p>

            </div>
          ))}

        </div>

        <p className="mt-6 text-xs leading-relaxed text-green-200">

          Une visualisation Grad-CAM ne constitue pas
          une segmentation exacte des lésions et ne
          garantit pas la validité du diagnostic.

        </p>

      </div>

      {/* Technologies */}
      <div className="mb-12">

        <SectionTitle
          icon={Code2}
          title="Technologies utilisées"
          description="Les outils et frameworks mobilisés pour la réalisation du projet."
        />

        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">

          {technologies.map((tech) => {
            const Icon = tech.icon;

            return (
              <div
                key={tech.name}
                className="rounded-2xl border border-green-100 bg-white p-6 shadow-sm transition hover:-translate-y-1 hover:shadow-md"
              >

                <div className="mb-5 inline-flex rounded-xl bg-green-100 p-3 text-green-700">

                  <Icon size={28} />

                </div>

                <h3 className="text-lg font-bold text-green-950">
                  {tech.name}
                </h3>

                <span className="mt-2 inline-flex rounded-full bg-green-50 px-3 py-1 text-xs font-medium text-green-700">

                  {tech.category}

                </span>

                <p className="mt-4 text-sm leading-relaxed text-slate-600">
                  {tech.description}
                </p>

              </div>
            );
          })}

        </div>

      </div>

      {/* Academic Context */}
      <div className="mb-12 rounded-2xl border border-green-100 bg-white p-7 shadow-sm">

        <SectionTitle
          icon={GraduationCap}
          title="Cadre académique"
        />

        <p className="text-sm leading-relaxed text-slate-600">

          LeafCare AI est un projet académique réalisé
          dans le cadre de la formation à l'École
          Marocaine des Sciences de l'Ingénieur (EMSI).

          Il met en pratique les connaissances acquises
          en intelligence artificielle, Deep Learning,
          traitement d'images, développement web et
          intégration de modèles dans une application
          complète.

        </p>

      </div>

      {/* Limitations and Future Work */}
      <div className="mb-12 grid gap-6 lg:grid-cols-2">

        <div className="rounded-2xl border border-amber-200 bg-amber-50 p-7">

          <div className="mb-5 flex items-center gap-3">

            <AlertTriangle
              size={27}
              className="text-amber-700"
            />

            <h2 className="text-xl font-bold text-amber-900">
              Limites actuelles
            </h2>

          </div>

          <ul className="list-disc space-y-4 pl-5 text-sm leading-relaxed text-amber-900">

            <li>
              Le modèle est spécialisé dans les feuilles
              de tomate.
            </li>

            <li>
              Les performances peuvent varier selon
              l'éclairage, l'arrière-plan et la qualité
              des photographies.
            </li>

            <li>
              Les maladies non représentées dans le
              dataset ne peuvent pas être identifiées
              de manière fiable.
            </li>

            <li>
              Un score de confiance élevé ne garantit
              pas une prédiction correcte.
            </li>

            <li>
              L'application ne remplace pas un
              spécialiste agricole.
            </li>

          </ul>

        </div>

        <div className="rounded-2xl border border-green-200 bg-green-50 p-7">

          <div className="mb-5 flex items-center gap-3">

            <Sprout
              size={27}
              className="text-green-700"
            />

            <h2 className="text-xl font-bold text-green-950">
              Perspectives d'évolution
            </h2>

          </div>

          <ul className="list-disc space-y-4 pl-5 text-sm leading-relaxed text-green-900">

            <li>
              Étendre le système à d'autres espèces
              végétales.
            </li>

            <li>
              Enrichir le dataset avec des images
              collectées dans des conditions réelles.
            </li>

            <li>
              Améliorer les performances des classes
              présentant davantage d'erreurs.
            </li>

            <li>
              Développer une version mobile.
            </li>

            <li>
              Étudier la détection des images ne
              correspondant pas aux classes connues.
            </li>

          </ul>

        </div>

      </div>

      {/* Call to Action */}
      <div className="rounded-3xl bg-green-900 p-8 text-center text-white sm:p-12">

        <Leaf
          size={42}
          className="mx-auto mb-5 text-green-200"
        />

        <h2 className="text-3xl font-bold">
          Découvrez LeafCare AI
        </h2>

        <p className="mx-auto mt-4 max-w-xl leading-relaxed text-green-100">

          Analysez une feuille de tomate ou explorez
          les résultats scientifiques de notre modèle.

        </p>

        <div className="mt-8 flex flex-wrap justify-center gap-4">

          <Link
            to="/diagnostic"
            className="inline-flex items-center gap-3 rounded-xl bg-white px-6 py-4 font-semibold text-green-900 transition hover:bg-green-100"
          >

            <ScanLine size={21} />

            Lancer un diagnostic

            <ArrowRight size={18} />

          </Link>

          <Link
            to="/performances"
            className="inline-flex items-center gap-3 rounded-xl border border-white/30 px-6 py-4 font-semibold text-white transition hover:bg-white/10"
          >

            <BarChart3 size={21} />

            Voir les performances

          </Link>

        </div>

      </div>

    </section>
  );
}