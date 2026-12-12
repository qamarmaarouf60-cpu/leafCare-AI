import { Link } from "react-router-dom";

import {
  Leaf,
  Home,
  ScanLine,
  ArrowRight,
  BookOpen,
} from "lucide-react";

export default function NotFound() {
  return (
    <section className="flex min-h-[65vh] items-center justify-center px-4 py-16">

      <div className="mx-auto max-w-2xl text-center">

        <div className="mb-6 inline-flex rounded-full bg-green-100 p-8 text-green-700">

          <Leaf size={65} />

        </div>

        <p className="text-8xl font-extrabold tracking-tight text-green-700 sm:text-9xl">
          404
        </p>

        <h1 className="mt-5 text-3xl font-bold text-green-950 sm:text-4xl">
          Page introuvable
        </h1>

        <p className="mx-auto mt-5 max-w-md leading-relaxed text-slate-500">

          La page que vous recherchez n'existe pas
          ou a été déplacée. Vous pouvez retourner
          à l'accueil pour continuer votre navigation.

        </p>

        <div className="mt-8 flex flex-wrap justify-center gap-4">

          <Link
            to="/"
            className="inline-flex items-center gap-2 rounded-xl bg-green-700 px-6 py-4 font-semibold text-white transition hover:bg-green-800"
          >

            <Home size={20} />

            Retour à l'accueil

          </Link>

          <Link
            to="/diagnostic"
            className="inline-flex items-center gap-2 rounded-xl border border-green-200 bg-white px-6 py-4 font-semibold text-green-700 transition hover:bg-green-50"
          >

            <ScanLine size={20} />

            Lancer un diagnostic

          </Link>

        </div>

        <div className="mt-8">

          <Link
            to="/maladies"
            className="inline-flex items-center gap-2 text-sm font-medium text-green-700 hover:underline"
          >

            <BookOpen size={18} />

            Explorer la bibliothèque

            <ArrowRight size={17} />

          </Link>

        </div>

        <p className="mt-12 text-xs text-slate-400">

          LeafCare AI — Intelligent Plant Diagnosis

        </p>

      </div>

    </section>
  );
}
