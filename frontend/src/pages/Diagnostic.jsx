import { useState } from "react";

import {
  ScanLine,
  Brain,
  Info,
  CheckCircle2,
  ShieldCheck,
  Cpu,
  Image as ImageIcon,
} from "lucide-react";

import ImageUpload from "../components/diagnostic/ImageUpload";
import PredictionResult from "../components/diagnostic/PredictionResult";

import Loader from "../components/common/Loader";
import ErrorMessage from "../components/common/ErrorMessage";

import usePrediction from "../hooks/usePrediction";

const tips = [
  "Utilisez une photographie d'une feuille de tomate.",
  "Assurez-vous que l'image est nette et bien éclairée.",
  "Évitez les arrière-plans trop complexes.",
  "Cadrez correctement la feuille à analyser.",
];

export default function Diagnostic() {
  const [file, setFile] = useState(null);
  const [includeGradcam, setIncludeGradcam] = useState(true);

  const {
    result,
    loading,
    error,
    analyze,
    reset,
    clearError,
  } = usePrediction();

  function handleFileChange(newFile) {
    setFile(newFile);
    reset();
  }

  async function handleAnalyze() {
    if (!file || loading) return;

    await analyze(file, includeGradcam);
  }

  return (
    <section className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:py-16">

      {/* Page Header */}
      <div className="mb-12 text-center">

        <div className="mb-5 inline-flex rounded-2xl bg-green-100 p-4 text-green-700">
          <ScanLine size={36} />
        </div>

        <h1 className="text-3xl font-bold text-green-950 sm:text-5xl">
          Diagnostic intelligent
        </h1>

        <p className="mx-auto mt-5 max-w-2xl leading-relaxed text-slate-500">
          Importez une image de feuille de tomate pour
          identifier une éventuelle maladie grâce à notre
          modèle de Deep Learning.
        </p>

      </div>

      <div className="grid items-start gap-8 lg:grid-cols-3">

        {/* Main Content */}
        <div className="min-w-0 space-y-8 lg:col-span-2">

          {/* Upload Panel */}
          <div className="rounded-2xl border border-green-100 bg-white p-5 shadow-sm sm:p-8">

            <div className="mb-6 flex items-center gap-3">

              <ImageIcon
                size={25}
                className="text-green-700"
              />

              <h2 className="text-xl font-bold text-green-950">
                Image à analyser
              </h2>

            </div>

            <ImageUpload
              file={file}
              onFileChange={handleFileChange}
              disabled={loading}
            />

            {/* Grad-CAM Option */}
            <div className="mt-6 flex items-center justify-between gap-4 rounded-xl border border-green-100 bg-green-50 p-4">

              <div className="flex min-w-0 items-center gap-3">

                <Brain
                  size={28}
                  className="shrink-0 text-green-700"
                />

                <div>

                  <h3 className="font-semibold text-green-900">
                    Activer Grad-CAM
                  </h3>

                  <p className="mt-1 text-xs leading-relaxed text-slate-500">
                    Visualiser les régions de l'image
                    qui influencent la prédiction.
                  </p>

                </div>

              </div>

              <button
                type="button"
                role="switch"
                aria-label="Activer Grad-CAM"
                aria-checked={includeGradcam}
                disabled={loading}
                onClick={() => {
                  setIncludeGradcam((previous) => !previous);
                  reset();
                }}
                className={`relative h-7 w-12 shrink-0 rounded-full transition disabled:opacity-50 ${
                  includeGradcam
                    ? "bg-green-600"
                    : "bg-slate-300"
                }`}
              >

                <span
                  className={`absolute left-1 top-1 h-5 w-5 rounded-full bg-white shadow transition-transform ${
                    includeGradcam
                      ? "translate-x-5"
                      : "translate-x-0"
                  }`}
                />

              </button>

            </div>

            {/* Analyze Button */}
            <button
              type="button"
              disabled={!file || loading}
              onClick={handleAnalyze}
              className="mt-6 flex w-full items-center justify-center gap-3 rounded-xl bg-green-700 px-6 py-4 font-semibold text-white transition hover:bg-green-800 disabled:cursor-not-allowed disabled:bg-slate-300"
            >

              <ScanLine size={22} />

              {loading
                ? "Analyse en cours..."
                : "Analyser la feuille"}

            </button>

          </div>

          {/* Loading */}
          {loading && (
            <Loader message="Analyse intelligente de votre feuille..." />
          )}

          {/* Error */}
          {error && (
            <ErrorMessage
              message={error}
              onClose={clearError}
            />
          )}

          {/* Prediction Dashboard */}
          {result && (
            <PredictionResult
              result={result}
              file={file}
            />
          )}

        </div>

        {/* Sidebar */}
        <aside className="min-w-0 space-y-6 lg:sticky lg:top-28">

          {/* Model Information */}
          <div className="rounded-2xl border border-green-100 bg-white p-6 shadow-sm">

            <div className="mb-5 flex items-center gap-3">

              <Cpu
                size={24}
                className="text-green-700"
              />

              <h2 className="font-bold text-green-950">
                Modèle utilisé
              </h2>

            </div>

            <p className="font-semibold text-green-800">
              MobileNetV2 Fine-tuned
            </p>

            <div className="mt-5 space-y-4">

              <div className="flex justify-between gap-2 text-sm">

                <span className="text-slate-500">
                  Accuracy test
                </span>

                <span className="font-bold text-green-700">
                  93,50 %
                </span>

              </div>

              <div className="flex justify-between gap-2 text-sm">

                <span className="text-slate-500">
                  Classes
                </span>

                <span className="font-semibold">
                  10
                </span>

              </div>

              <div className="flex justify-between gap-2 text-sm">

                <span className="text-slate-500">
                  Entrée du modèle
                </span>

                <span className="font-semibold">
                  224 × 224
                </span>

              </div>

              <div className="flex justify-between gap-2 text-sm">

                <span className="text-slate-500">
                  Explicabilité
                </span>

                <span className="font-semibold">
                  Grad-CAM
                </span>

              </div>

            </div>

          </div>

          {/* Tips */}
          <div className="rounded-2xl border border-green-100 bg-white p-6 shadow-sm">

            <div className="mb-5 flex items-center gap-3">

              <Info
                size={24}
                className="text-green-700"
              />

              <h2 className="font-bold text-green-950">
                Conseils d'analyse
              </h2>

            </div>

            <div className="space-y-4">

              {tips.map((tip) => (
                <div
                  key={tip}
                  className="flex items-start gap-3"
                >

                  <CheckCircle2
                    size={18}
                    className="mt-0.5 shrink-0 text-green-600"
                  />

                  <p className="text-sm leading-relaxed text-slate-600">
                    {tip}
                  </p>

                </div>
              ))}

            </div>

          </div>

          {/* Disclaimer */}
          <div className="rounded-2xl border border-amber-200 bg-amber-50 p-5">

            <div className="mb-3 flex items-center gap-2">

              <ShieldCheck
                size={22}
                className="text-amber-700"
              />

              <h3 className="font-semibold text-amber-900">
                Information importante
              </h3>

            </div>

            <p className="text-sm leading-relaxed text-amber-800">
              LeafCare AI est un outil d'aide au diagnostic.
              Les prédictions ne remplacent pas l'expertise
              d'un spécialiste agricole. Un score de confiance
              élevé ne garantit pas une prédiction correcte.
            </p>

          </div>

        </aside>

      </div>

    </section>
  );
}