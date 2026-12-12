import { BarChart3 } from "lucide-react";
import ConfidenceBar from "./ConfidenceBar";

export default function TopPredictions({ predictions = [] }) {
  if (!Array.isArray(predictions) || predictions.length === 0) {
    return null;
  }

  return (
    <div className="rounded-2xl border border-green-100 bg-white p-6 shadow-sm">

      <div className="mb-6 flex items-center gap-3">

        <div className="rounded-xl bg-green-100 p-3 text-green-700">
          <BarChart3 size={24} />
        </div>

        <div>
          <h2 className="text-xl font-bold text-green-950">
            Top 3 des prédictions
          </h2>

          <p className="mt-1 text-xs text-slate-500">
            Classes les plus probables selon le modèle
          </p>
        </div>

      </div>

      <div className="space-y-5">

        {predictions.slice(0, 3).map((prediction, index) => (
          <div
            key={prediction.class_id}
            className={`flex items-center gap-4 rounded-xl border p-4 ${
              index === 0
                ? "border-green-200 bg-green-50"
                : "border-slate-100 bg-slate-50"
            }`}
          >

            <div
              className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-full text-sm font-bold ${
                index === 0
                  ? "bg-green-700 text-white"
                  : "bg-white text-slate-600"
              }`}
            >
              {index + 1}
            </div>

            <div className="min-w-0 flex-1">

              <ConfidenceBar
                confidence={prediction.confidence}
                label={
                  prediction.name_fr ||
                  prediction.class_name
                }
                primary={index === 0}
              />

            </div>

          </div>
        ))}

      </div>

      <p className="mt-5 text-xs leading-relaxed text-slate-500">
        Les probabilités affichées correspondent aux scores
        calculés par le modèle pour les trois classes les
        plus probables parmi les dix classes disponibles.
      </p>

    </div>
  );
}