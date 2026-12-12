import { Link } from "react-router-dom";
import {
  Leaf,
  ArrowRight,
  ScanLine,
  Brain,
  BookOpen,
  UploadCloud,
  Cpu,
  ClipboardCheck,
  Database,
  Target,
  Layers,
  ShieldCheck,
} from "lucide-react";

import heroImage from "../assets/hero.png";

const stats = [
  {
    value: "93,50 %",
    label: "Accuracy sur le test",
    icon: Target,
  },
  {
    value: "15 997",
    label: "Images nettoyées",
    icon: Database,
  },
  {
    value: "10",
    label: "Classes reconnues",
    icon: Layers,
  },
  {
    value: "3",
    label: "Modèles comparés",
    icon: Brain,
  },
];

const features = [
  {
    icon: ScanLine,
    title: "Diagnostic intelligent",
    description:
      "Identifiez automatiquement les maladies des feuilles de tomate grâce à notre modèle MobileNetV2 Fine-tuned.",
  },
  {
    icon: Brain,
    title: "Intelligence artificielle explicable",
    description:
      "Visualisez les régions de l'image qui influencent la prédiction grâce à la technique Grad-CAM.",
  },
  {
    icon: BookOpen,
    title: "Bibliothèque des maladies",
    description:
      "Découvrez les symptômes, les causes, les recommandations et les méthodes de prévention.",
  },
];

const steps = [
  {
    number: "01",
    icon: UploadCloud,
    title: "Importer une image",
    description:
      "Sélectionnez une photographie claire d'une feuille de tomate.",
  },
  {
    number: "02",
    icon: Cpu,
    title: "Analyser la feuille",
    description:
      "Notre modèle de Deep Learning analyse automatiquement votre image.",
  },
  {
    number: "03",
    icon: ClipboardCheck,
    title: "Consulter les résultats",
    description:
      "Découvrez la classe prédite, sa confiance et les recommandations associées.",
  },
];

export default function Home() {
  return (
    <div>

      {/* Hero Section */}
      <section className="overflow-hidden bg-gradient-to-br from-green-50 via-white to-green-100">
        <div className="mx-auto grid max-w-7xl items-center gap-12 px-6 py-16 lg:grid-cols-2 lg:py-24">

          <div className="min-w-0">
            <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-green-200 bg-green-100 px-4 py-2 text-xs font-semibold text-green-800 sm:text-sm">
              <Leaf size={16} className="shrink-0" />
              Deep Learning & Agriculture
            </div>

            <h1 className="text-4xl font-bold leading-tight text-green-950 sm:text-5xl lg:text-6xl">
              Protégez vos cultures grâce à
              <span className="text-green-600">
                {" "}l'intelligence artificielle.
              </span>
            </h1>

            <p className="mt-6 max-w-xl text-lg leading-relaxed text-slate-600">
              LeafCare AI est une application intelligente
              spécialisée dans la détection des maladies
              des feuilles de tomate. Analysez vos images,
              comprenez les prédictions et découvrez les
              recommandations adaptées.
            </p>

            <div className="mt-8 flex flex-wrap gap-4">

              <Link
                to="/diagnostic"
                className="inline-flex items-center justify-center gap-3 rounded-xl bg-green-700 px-6 py-4 font-semibold text-white shadow-lg transition hover:bg-green-800"
              >
                <ScanLine size={21} />
                Analyser une feuille
                <ArrowRight size={19} />
              </Link>

              <Link
                to="/maladies"
                className="inline-flex items-center justify-center gap-2 rounded-xl border border-green-300 bg-white px-6 py-4 font-semibold text-green-800 transition hover:bg-green-50"
              >
                <BookOpen size={20} />
                Explorer les maladies
              </Link>

            </div>

            <div className="mt-8 flex items-center gap-2 text-sm text-slate-500">
              <ShieldCheck
                size={20}
                className="shrink-0 text-green-600"
              />
              Analyse spécialisée des feuilles de tomate
            </div>
          </div>

          <div className="relative min-w-0">

            <img
              src={heroImage}
              alt="Illustration du projet LeafCare AI"
              className="h-[350px] w-full rounded-3xl object-cover shadow-2xl lg:h-[500px]"
            />

            <div className="absolute bottom-4 left-4 rounded-2xl border border-green-100 bg-white p-4 shadow-xl sm:bottom-6 sm:left-6 sm:p-5">
              <p className="text-sm text-slate-500">
                Accuracy sur le test
              </p>

              <p className="text-3xl font-bold text-green-700">
                93,50 %
              </p>

              <p className="mt-1 text-xs text-slate-500">
                MobileNetV2 Fine-tuned
              </p>
            </div>

          </div>
        </div>
      </section>

      {/* Statistics */}
      <section className="border-y border-green-100 bg-white">
        <div className="mx-auto grid max-w-7xl grid-cols-2 gap-8 px-6 py-10 lg:grid-cols-4">

          {stats.map(({ value, label, icon: Icon }) => (
            <div key={label} className="text-center">

              <Icon
                size={26}
                className="mx-auto mb-3 text-green-600"
              />

              <p className="text-3xl font-bold text-green-900">
                {value}
              </p>

              <p className="mt-2 text-sm text-slate-500">
                {label}
              </p>

            </div>
          ))}

        </div>
      </section>

      {/* Features */}
      <section className="mx-auto max-w-7xl px-6 py-20">

        <div className="mb-12 text-center">
          <p className="font-semibold text-green-600">
            NOS FONCTIONNALITÉS
          </p>

          <h2 className="mt-3 text-3xl font-bold text-green-950 sm:text-4xl">
            Une technologie au service de l'agriculture
          </h2>

          <p className="mx-auto mt-4 max-w-2xl text-slate-500">
            Une solution qui associe classification d'images,
            intelligence artificielle explicable et connaissances
            sur les maladies des feuilles de tomate.
          </p>
        </div>

        <div className="grid gap-6 md:grid-cols-3">

          {features.map(({ icon: Icon, title, description }) => (
            <article
              key={title}
              className="rounded-2xl border border-green-100 bg-white p-8 shadow-sm transition hover:-translate-y-1 hover:shadow-lg"
            >

              <div className="mb-6 inline-flex rounded-xl bg-green-100 p-4 text-green-700">
                <Icon size={30} />
              </div>

              <h3 className="text-xl font-bold text-green-950">
                {title}
              </h3>

              <p className="mt-4 leading-relaxed text-slate-600">
                {description}
              </p>

            </article>
          ))}

        </div>
      </section>

      {/* How it works */}
      <section className="bg-green-50 py-20">

        <div className="mx-auto max-w-7xl px-6">

          <div className="mb-12 text-center">

            <p className="font-semibold text-green-600">
              SIMPLE ET ACCESSIBLE
            </p>

            <h2 className="mt-3 text-3xl font-bold text-green-950 sm:text-4xl">
              Comment ça marche ?
            </h2>

            <p className="mt-4 text-slate-500">
              Analysez votre feuille en trois étapes.
            </p>

          </div>

          <div className="grid gap-8 md:grid-cols-3">

            {steps.map(({
              number,
              icon: Icon,
              title,
              description
            }) => (
              <article
                key={number}
                className="relative rounded-2xl border border-green-100 bg-white p-8 text-center"
              >

                <span className="absolute right-5 top-4 text-4xl font-bold text-green-100">
                  {number}
                </span>

                <div className="mx-auto mb-6 flex h-20 w-20 items-center justify-center rounded-full bg-green-100 text-green-700">
                  <Icon size={34} />
                </div>

                <h3 className="text-xl font-bold text-green-950">
                  {title}
                </h3>

                <p className="mt-4 leading-relaxed text-slate-600">
                  {description}
                </p>

              </article>
            ))}

          </div>
        </div>
      </section>

      {/* Call to action */}
      <section className="mx-auto max-w-7xl px-6 py-16">

        <div className="rounded-3xl bg-gradient-to-r from-green-950 to-green-700 px-6 py-14 text-center text-white">

          <Leaf size={42} className="mx-auto mb-5" />

          <h2 className="text-3xl font-bold sm:text-4xl">
            Prêt à analyser votre première feuille ?
          </h2>

          <p className="mx-auto mt-5 max-w-xl text-green-100">
            Découvrez comment le Deep Learning peut contribuer
            à la détection des maladies des plantes.
          </p>

          <Link
            to="/diagnostic"
            className="mt-8 inline-flex items-center justify-center gap-3 rounded-xl bg-white px-6 py-4 font-semibold text-green-900 transition hover:bg-green-100"
          >
            Commencer le diagnostic
            <ArrowRight size={20} />
          </Link>

        </div>

        <p className="mx-auto mt-6 max-w-3xl text-center text-sm text-slate-500">
          LeafCare AI est un projet académique d'aide au
          diagnostic. Ses prédictions ne remplacent pas
          l'expertise d'un spécialiste agricole.
        </p>

      </section>

    </div>
  );
}