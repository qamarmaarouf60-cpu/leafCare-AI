import { useEffect, useState } from "react";

import { Link, useParams } from "react-router-dom";

import {
  ArrowLeft,
  ArrowRight,
  Leaf,
  Microscope,
  ScanLine,
  ShieldCheck,
  BookOpen,
  RefreshCw,
} from "lucide-react";

import DiseaseDetails from "../components/diagnostic/DiseaseDetails";
import Loader from "../components/common/Loader";
import ErrorMessage from "../components/common/ErrorMessage";

import { getDisease } from "../services/diseaseService";
import { getErrorMessage } from "../utils/formatters";

export default function DiseaseDetail() {
  const { className } = useParams();

  const [disease, setDisease] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [retry, setRetry] = useState(0);

  useEffect(() => {
    let active = true;

    async function loadDisease() {
      setLoading(true);
      setError("");
      setDisease(null);

      try {
        const data = await getDisease(className);

        const item = data.disease || data;

        if (!item || !item.class_name) {
          throw new Error(
            "Format inattendu de la fiche maladie."
          );
        }

        if (active) {
          setDisease(item);
        }

      } catch (err) {
        if (active) {
          setError(
            err.response || err.request
              ? getErrorMessage(err)
              : err.message
          );
        }

      } finally {
        if (active) {
          setLoading(false);
        }
      }
    }

    loadDisease();

    return () => {
      active = false;
    };

  }, [className, retry]);

  return (
    <section className="mx-auto max-w-5xl px-4 py-12 sm:px-6 lg:py-16">

      {/* Back Navigation */}
      <Link
        to="/maladies"
        className="mb-8 inline-flex items-center gap-2 text-sm font-semibold text-green-700 transition hover:text-green-900"
      >

        <ArrowLeft size={19} />

        Retour à la bibliothèque

      </Link>

      {/* Loading */}
      {loading && (
        <Loader message="Chargement de la fiche..." />
      )}

      {/* Error */}
      {!loading && error && (
        <div className="space-y-5">

          <ErrorMessage message={error} />

          <div className="flex flex-wrap gap-3">

            <button
              type="button"
              onClick={() => setRetry((value) => value + 1)}
              className="inline-flex items-center gap-2 rounded-xl bg-green-700 px-5 py-3 text-sm font-semibold text-white hover:bg-green-800"
            >

              <RefreshCw size={18} />

              Réessayer

            </button>

            <Link
              to="/maladies"
              className="rounded-xl border border-green-200 px-5 py-3 text-sm font-semibold text-green-700 hover:bg-green-50"
            >
              Voir les autres classes
            </Link>

          </div>

        </div>
      )}

      {!loading && !error && disease && (
        <div className="space-y-8">

          {/* Disease Header */}
          <div className="overflow-hidden rounded-3xl border border-green-100 bg-white shadow-sm">

            <div className="bg-gradient-to-br from-green-950 to-green-700 px-6 py-10 text-white sm:p-12">

              <div className="mb-6 inline-flex rounded-2xl bg-white/15 p-4">

                {disease.is_healthy ? (
                  <Leaf size={40} />
                ) : (
                  <Microscope size={40} />
                )}

              </div>

              <p className="mb-4 inline-flex rounded-full bg-white/15 px-4 py-2 text-xs font-semibold">

                {disease.category}

              </p>

              <h1 className="text-3xl font-bold sm:text-5xl">

                {disease.name_fr}

              </h1>

              <p className="mt-4 text-lg text-green-100">

                {disease.name_en}

              </p>

              {!disease.is_healthy && disease.pathogen && (
                <p className="mt-3 italic text-green-200">

                  {disease.pathogen}

                </p>
              )}

            </div>

            {/* Class Metadata */}
            <div className="grid gap-4 p-6 sm:grid-cols-2">

              <div className="rounded-xl bg-slate-50 p-4">

                <p className="text-xs text-slate-500">
                  Identifiant de classe
                </p>

                <p className="mt-2 break-all text-sm font-semibold text-green-900">

                  {disease.class_name}

                </p>

              </div>

              <div className="rounded-xl bg-slate-50 p-4">

                <p className="text-xs text-slate-500">
                  Classe du modèle
                </p>

                <p className="mt-2 font-semibold text-green-900">

                  {disease.id ?? "—"}

                </p>

              </div>

            </div>

          </div>

          {/* Reusable Disease Information */}
          <DiseaseDetails disease={disease} />

          {/* Diagnostic CTA */}
          <div className="rounded-2xl bg-green-900 p-6 text-white sm:p-8">

            <div className="mb-4 flex items-center gap-3">

              <ScanLine size={30} />

              <h2 className="text-xl font-bold sm:text-2xl">
                Vous souhaitez analyser une feuille ?
              </h2>

            </div>

            <p className="max-w-2xl text-sm leading-relaxed text-green-100">

              Importez une photographie de feuille de
              tomate et utilisez notre modèle de Deep
              Learning pour identifier la classe la plus
              probable.

            </p>

            <Link
              to="/diagnostic"
              className="mt-6 inline-flex items-center gap-3 rounded-xl bg-white px-5 py-3 font-semibold text-green-900 transition hover:bg-green-100"
            >

              Lancer un diagnostic

              <ArrowRight size={19} />

            </Link>

          </div>

          {/* Disclaimer */}
          <div className="flex items-start gap-3 rounded-2xl border border-amber-200 bg-amber-50 p-5">

            <ShieldCheck
              size={24}
              className="shrink-0 text-amber-700"
            />

            <div>

              <h3 className="font-semibold text-amber-900">
                Information importante
              </h3>

              <p className="mt-2 text-sm leading-relaxed text-amber-800">
                Les informations présentées dans cette
                fiche sont destinées à l'éducation et à
                l'aide au diagnostic. Elles ne remplacent
                pas une expertise agricole professionnelle.
              </p>

            </div>

          </div>

          {/* Bottom Navigation */}
          <Link
            to="/maladies"
            className="inline-flex items-center gap-2 font-medium text-green-700 hover:underline"
          >

            <BookOpen size={20} />

            Explorer les autres classes

          </Link>

        </div>
      )}

    </section>
  );
}