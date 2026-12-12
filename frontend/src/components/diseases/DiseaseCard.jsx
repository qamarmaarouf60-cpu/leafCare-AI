import {
  Leaf,
  Bug,
  Microscope,
  AlertTriangle,
  ArrowRight,
  CheckCircle2,
} from "lucide-react";

import { Link } from "react-router-dom";

export default function DiseaseCard({ disease }) {
  const isHealthy = disease.is_healthy;

  const category = (disease.category || "").toLowerCase();

  let Icon = AlertTriangle;

  if (isHealthy) {
    Icon = Leaf;
  } else if (category.includes("acarien")) {
    Icon = Bug;
  } else if (
    category.includes("bact") ||
    category.includes("virus")
  ) {
    Icon = Microscope;
  }

  return (
    <article className="group flex h-full flex-col overflow-hidden rounded-2xl border border-green-100 bg-white shadow-sm transition duration-300 hover:-translate-y-1 hover:shadow-lg">

      {/* Card Header */}
      <div
        className={`relative flex h-40 items-center justify-center ${
          isHealthy
            ? "bg-gradient-to-br from-green-100 to-green-200"
            : "bg-gradient-to-br from-green-50 to-emerald-100"
        }`}
      >

        <div className="rounded-full bg-white/80 p-6 shadow-sm transition duration-300 group-hover:scale-110">

          <Icon
            size={48}
            className="text-green-700"
          />

        </div>

        <span
          className={`absolute left-4 top-4 rounded-full px-3 py-1 text-xs font-semibold ${
            isHealthy
              ? "bg-green-700 text-white"
              : "bg-white text-green-800"
          }`}
        >
          {disease.category || "Autre"}
        </span>

      </div>

      {/* Card Content */}
      <div className="flex flex-1 flex-col p-6">

        <h2 className="text-xl font-bold text-green-950">
          {disease.name_fr}
        </h2>

        <p className="mt-2 text-sm text-slate-500">
          {disease.name_en}
        </p>

        {!isHealthy && disease.pathogen && (
          <p className="mt-3 text-xs italic text-green-700">
            {disease.pathogen}
          </p>
        )}

        {isHealthy && (
          <div className="mt-3 flex items-center gap-2 text-sm text-green-700">

            <CheckCircle2 size={17} />

            Classe saine

          </div>
        )}

        <p className="mt-4 line-clamp-3 text-sm leading-relaxed text-slate-600">
          {disease.description}
        </p>

        <div className="mt-auto pt-6">

          <Link
            to={`/maladies/${encodeURIComponent(
              disease.class_name
            )}`}
            className="flex items-center justify-between rounded-xl border border-green-200 bg-green-50 px-4 py-3 text-sm font-semibold text-green-800 transition hover:bg-green-700 hover:text-white"
          >

            Consulter la fiche

            <ArrowRight size={18} />

          </Link>

        </div>

      </div>

    </article>
  );
}