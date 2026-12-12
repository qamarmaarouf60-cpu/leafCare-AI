import {
  BookOpen,
  AlertTriangle,
  ClipboardCheck,
  ShieldCheck,
  CheckCircle2,
  Microscope,
  Leaf,
} from "lucide-react";

function InformationList({
  title,
  items,
  icon: Icon,
  theme,
}) {
  if (!Array.isArray(items) || items.length === 0) {
    return null;
  }

  const themes = {
    amber: {
      container: "border-amber-200 bg-amber-50",
      icon: "bg-amber-100 text-amber-700",
      title: "text-amber-900",
      check: "text-amber-600",
    },
    blue: {
      container: "border-blue-200 bg-blue-50",
      icon: "bg-blue-100 text-blue-700",
      title: "text-blue-900",
      check: "text-blue-600",
    },
    green: {
      container: "border-green-200 bg-green-50",
      icon: "bg-green-100 text-green-700",
      title: "text-green-900",
      check: "text-green-600",
    },
  };

  const colors = themes[theme] || themes.green;

  return (
    <div className={`rounded-2xl border p-5 ${colors.container}`}>

      <div className="mb-5 flex items-center gap-3">

        <div className={`rounded-xl p-3 ${colors.icon}`}>
          <Icon size={23} />
        </div>

        <h3 className={`text-lg font-bold ${colors.title}`}>
          {title}
        </h3>

      </div>

      <div className="space-y-4">

        {items.map((item, index) => (
          <div
            key={index}
            className="flex items-start gap-3"
          >

            <CheckCircle2
              size={18}
              className={`mt-0.5 shrink-0 ${colors.check}`}
            />

            <p className="text-sm leading-relaxed text-slate-700">
              {item}
            </p>

          </div>
        ))}

      </div>

    </div>
  );
}

export default function DiseaseDetails({ disease }) {
  if (!disease) return null;

  return (
    <div className="space-y-5">

      {/* General Information */}
      <div className="rounded-2xl border border-green-100 bg-white p-6 shadow-sm">

        <div className="mb-5 flex items-center gap-3">

          <div className="rounded-xl bg-green-100 p-3 text-green-700">
            <BookOpen size={25} />
          </div>

          <h2 className="text-xl font-bold text-green-950">
            Informations sur la classe prédite
          </h2>

        </div>

        <p className="leading-relaxed text-slate-600">
          {disease.description}
        </p>

        {!disease.is_healthy && (
          <div className="mt-6 grid gap-4 sm:grid-cols-2">

            <div className="rounded-xl border border-slate-100 bg-slate-50 p-4">

              <div className="mb-2 flex items-center gap-2">

                <Microscope
                  size={18}
                  className="text-green-700"
                />

                <span className="text-xs font-medium text-slate-500">
                  Agent pathogène
                </span>

              </div>

              <p className="font-semibold italic text-slate-800">
                {disease.pathogen || "Non renseigné"}
              </p>

            </div>

            <div className="rounded-xl border border-slate-100 bg-slate-50 p-4">

              <div className="mb-2 flex items-center gap-2">

                <Leaf size={18} className="text-green-700" />

                <span className="text-xs font-medium text-slate-500">
                  Catégorie
                </span>

              </div>

              <p className="font-semibold text-slate-800">
                {disease.category || "Non renseignée"}
              </p>

            </div>

          </div>
        )}

      </div>

      {/* Healthy Leaf */}
      {disease.is_healthy && (
        <div className="flex items-start gap-4 rounded-2xl border border-green-200 bg-green-50 p-6">

          <CheckCircle2
            size={32}
            className="shrink-0 text-green-700"
          />

          <div>

            <h3 className="font-bold text-green-900">
              Feuille classée comme saine
            </h3>

            <p className="mt-2 text-sm leading-relaxed text-green-800">
              Le modèle a associé cette image à la classe
              des feuilles saines. Continuez à surveiller
              régulièrement l'état de vos plants.
            </p>

          </div>

        </div>
      )}

      {/* Symptoms */}
      {!disease.is_healthy && (
        <InformationList
          title="Symptômes caractéristiques"
          items={disease.symptoms}
          icon={AlertTriangle}
          theme="amber"
        />
      )}

      {/* Recommendations */}
      <InformationList
        title="Recommandations"
        items={disease.recommendations}
        icon={ClipboardCheck}
        theme="blue"
      />

      {/* Prevention */}
      <InformationList
        title="Mesures de prévention"
        items={disease.prevention}
        icon={ShieldCheck}
        theme="green"
      />

    </div>
  );
}