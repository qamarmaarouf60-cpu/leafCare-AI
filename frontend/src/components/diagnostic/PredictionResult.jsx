import {
  CheckCircle2,
  AlertTriangle,
  Clock,
  Cpu,
  ShieldCheck,
  Leaf,
  FileImage,
  ArrowRight,
} from "lucide-react";

import { Link } from "react-router-dom";

import ConfidenceBar from "./ConfidenceBar";
import TopPredictions from "./TopPredictions";
import GradCAMViewer from "./GradCAMViewer";
import DiseaseDetails from "./DiseaseDetails";

import { formatProcessingTime } from "../../utils/formatters";

export default function PredictionResult({ result, file }) {
  if (!result || !result.disease) return null;

  const disease = result.disease;
  const isHealthy = disease.is_healthy;

  return (
    <div className="space-y-6">

      {/* Main Result */}
      <div className="overflow-hidden rounded-2xl border border-green-200 bg-white shadow-sm">

        <div className="flex items-center gap-3 border-b border-green-100 bg-green-50 px-6 py-5">

          <CheckCircle2
            size={28}
            className="shrink-0 text-green-700"
          />

          <div>

            <h2 className="text-xl font-bold text-green-950">
              Résultat du diagnostic
            </h2>

            <p className="mt-1 text-xs text-green-700">
              Analyse terminée avec succès
            </p>

          </div>

        </div>

        <div className="p-6">

          {/* Predicted Status */}
          <div
            className={`mb-5 inline-flex items-center gap-2 rounded-full px-4 py-2 text-xs font-semibold ${
              isHealthy
                ? "bg-green-100 text-green-800"
                : "bg-amber-100 text-amber-800"
            }`}
          >

            {isHealthy ? (
              <Leaf size={16} />
            ) : (
              <AlertTriangle size={16} />
            )}

            {isHealthy
              ? "Classe saine prédite"
              : "Maladie suspectée"}

          </div>

          <p className="text-sm font-medium text-slate-500">
            Classe prédite
          </p>

          <h3 className="mt-2 text-3xl font-bold text-green-950 sm:text-4xl">
            {disease.name_fr}
          </h3>

          <p className="mt-2 text-sm text-slate-500">
            {disease.name_en}
          </p>

          {!isHealthy && disease.pathogen && (
            <p className="mt-2 italic text-slate-500">
              {disease.pathogen}
            </p>
          )}

          {/* Confidence */}
          <div className="mt-6 rounded-xl border border-green-100 bg-green-50 p-5">

            <ConfidenceBar
              confidence={result.confidence}
              primary={true}
            />

            <p className="mt-3 text-xs leading-relaxed text-slate-500">
              Ce score représente la confiance du modèle
              pour cette classe et non une garantie
              d'exactitude du diagnostic.
            </p>

          </div>

          {/* Metadata */}
          <div className="mt-6 grid gap-4 sm:grid-cols-2">

            <div className="rounded-xl border border-slate-100 bg-slate-50 p-4">

              <div className="mb-3 flex items-center gap-2">

                <Clock size={20} className="text-green-700" />

                <span className="text-xs text-slate-500">
                  Temps de traitement
                </span>

              </div>

              <p className="text-xl font-bold text-green-900">
                {formatProcessingTime(
                  result.processing_time_ms
                )}
              </p>

            </div>

            <div className="rounded-xl border border-slate-100 bg-slate-50 p-4">

              <div className="mb-3 flex items-center gap-2">

                <Cpu size={20} className="text-green-700" />

                <span className="text-xs text-slate-500">
                  Modèle utilisé
                </span>

              </div>

              <p className="font-bold text-green-900">
                {result.model}
              </p>

            </div>

          </div>

          {/* Filename */}
          <div className="mt-5 flex items-center gap-2 text-sm text-slate-500">

            <FileImage size={18} className="shrink-0" />

            <span className="truncate">
              {result.filename}
            </span>

          </div>

          {/* Disease Library Link */}
          <Link
            to={`/maladies/${encodeURIComponent(
              result.predicted_class
            )}`}
            className="mt-6 inline-flex items-center gap-2 font-medium text-green-700 hover:text-green-900"
          >
            Consulter la fiche détaillée
            <ArrowRight size={18} />
          </Link>

        </div>

      </div>

      {/* Grad-CAM */}
      <GradCAMViewer
        file={file}
        gradcam={result.gradcam}
      />

      {/* Top 3 Predictions */}
      <TopPredictions
        predictions={result.top3}
      />

      {/* Disease Details */}
      <DiseaseDetails
        disease={disease}
      />

      {/* Disclaimer */}
      <div className="flex items-start gap-3 rounded-2xl border border-amber-200 bg-amber-50 p-5">

        <ShieldCheck
          size={25}
          className="shrink-0 text-amber-700"
        />

        <div>

          <h3 className="font-bold text-amber-900">
            Avertissement
          </h3>

          <p className="mt-2 text-sm leading-relaxed text-amber-800">
            {result.disclaimer}
          </p>

          <p className="mt-2 text-sm leading-relaxed text-amber-800">
            Les résultats doivent être interprétés avec
            prudence, notamment pour les images prises
            dans des conditions différentes des données
            d'entraînement.
          </p>

        </div>

      </div>

    </div>
  );
}