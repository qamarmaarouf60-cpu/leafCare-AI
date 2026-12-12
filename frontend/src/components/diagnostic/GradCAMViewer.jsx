import { useEffect, useState } from "react";

import {
  Brain,
  Download,
  Info,
  Image as ImageIcon,
} from "lucide-react";

export default function GradCAMViewer({ file, gradcam }) {
  const [originalUrl, setOriginalUrl] = useState(null);

  useEffect(() => {
    if (!file) {
      setOriginalUrl(null);
      return;
    }

    const url = URL.createObjectURL(file);

    setOriginalUrl(url);

    return () => URL.revokeObjectURL(url);
  }, [file]);

  if (!gradcam?.overlay) {
    return (
      <div className="rounded-2xl border border-slate-200 bg-white p-6">

        <div className="flex items-center gap-3">

          <Brain size={26} className="text-slate-400" />

          <div>
            <h2 className="font-semibold text-slate-700">
              Grad-CAM non disponible
            </h2>

            <p className="mt-1 text-sm text-slate-500">
              Activez l'option Grad-CAM et relancez
              l'analyse pour obtenir une visualisation.
            </p>
          </div>

        </div>

      </div>
    );
  }

  return (
    <div className="rounded-2xl border border-green-100 bg-white p-5 shadow-sm sm:p-6">

      {/* Header */}
      <div className="mb-6 flex flex-wrap items-center justify-between gap-4">

        <div className="flex items-center gap-3">

          <div className="rounded-xl bg-green-100 p-3 text-green-700">
            <Brain size={26} />
          </div>

          <div>

            <h2 className="text-xl font-bold text-green-950">
              Explicabilité du modèle
            </h2>

            <p className="mt-1 text-xs text-slate-500">
              Gradient-weighted Class Activation Mapping
            </p>

          </div>

        </div>

        <a
          href={gradcam.overlay}
          download="leafcare-gradcam.png"
          className="inline-flex items-center gap-2 rounded-lg border border-green-200 px-4 py-2 text-sm font-medium text-green-700 transition hover:bg-green-50"
        >
          <Download size={17} />
          Télécharger
        </a>

      </div>

      {/* Images */}
      <div className="grid gap-5 md:grid-cols-2">

        <div>

          <div className="mb-3 flex items-center gap-2">

            <ImageIcon size={18} className="text-green-700" />

            <h3 className="font-semibold text-slate-700">
              Image originale
            </h3>

          </div>

          <div className="overflow-hidden rounded-xl border border-slate-200 bg-slate-50">

            {originalUrl && (
              <img
                src={originalUrl}
                alt="Feuille de tomate originale"
                className="h-64 w-full object-contain"
              />
            )}

          </div>

        </div>

        <div>

          <div className="mb-3 flex items-center gap-2">

            <Brain size={18} className="text-green-700" />

            <h3 className="font-semibold text-slate-700">
              Visualisation Grad-CAM
            </h3>

          </div>

          <div className="overflow-hidden rounded-xl border border-slate-200 bg-slate-50">

            <img
              src={gradcam.overlay}
              alt="Carte Grad-CAM superposée à la feuille"
              className="h-64 w-full object-contain"
            />

          </div>

        </div>

      </div>

      {/* Color Legend */}
      <div className="mt-6">

        <h3 className="mb-3 text-sm font-semibold text-slate-700">
          Intensité relative des activations
        </h3>

        <div
          className="h-4 w-full rounded-full"
          style={{
            background:
              "linear-gradient(to right, #000080, #0000ff, #00ffff, #00ff00, #ffff00, #ff0000, #800000)",
          }}
        />

        <div className="mt-2 flex justify-between text-xs text-slate-500">

          <span>Faible</span>
          <span>Moyenne</span>
          <span>Forte</span>

        </div>

      </div>

      {/* Technical Information */}
      <div className="mt-6 grid grid-cols-2 gap-3">

        <div className="rounded-xl bg-slate-50 p-4">

          <p className="text-xs text-slate-500">
            Couche convolutive
          </p>

          <p className="mt-1 font-semibold text-green-800">
            {gradcam.target_layer || "—"}
          </p>

        </div>

        <div className="rounded-xl bg-slate-50 p-4">

          <p className="text-xs text-slate-500">
            Résolution de la carte
          </p>

          <p className="mt-1 font-semibold text-green-800">
            {gradcam.heatmap_resolution?.join(" × ") || "—"}
          </p>

        </div>

      </div>

      {/* Explanation */}
      <div className="mt-5 flex items-start gap-3 rounded-xl border border-blue-100 bg-blue-50 p-4">

        <Info
          size={20}
          className="mt-0.5 shrink-0 text-blue-600"
        />

        <p className="text-sm leading-relaxed text-blue-800">
          Grad-CAM met en évidence les régions de l'image
          qui contribuent positivement à la prédiction.
          Les couleurs chaudes correspondent aux activations
          relatives les plus fortes. Cette visualisation
          facilite l'interprétation du modèle, mais ne
          constitue pas une segmentation de la maladie.
        </p>

      </div>

    </div>
  );
}