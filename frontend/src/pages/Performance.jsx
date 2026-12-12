import {
  BarChart3,
  Target,
  Activity,
  Database,
  CheckCircle2,
  Trophy,
  Brain,
  Clock,
  HardDrive,
  Info,
  Layers,
  AlertTriangle,
} from "lucide-react";

import {
  ResponsiveContainer,
  PieChart,
  Pie,
  Cell,
  Tooltip,
} from "recharts";

import ModelComparisonChart from "../components/charts/ModelComparisonChart";
import ClassPerformanceChart from "../components/charts/ClassPerformanceChart";

import metrics from "../data/modelMetrics.json";

function formatNumber(value) {
  return Number(value).toLocaleString("fr-FR");
}

function formatPercent(value) {
  return `${Number(value).toFixed(2)} %`;
}

function StatCard({ title, value, subtitle, icon: Icon }) {
  return (
    <div className="rounded-2xl border border-green-100 bg-white p-5 shadow-sm">

      <div className="mb-4 inline-flex rounded-xl bg-green-100 p-3 text-green-700">
        <Icon size={25} />
      </div>

      <p className="text-sm font-medium text-slate-500">
        {title}
      </p>

      <p className="mt-2 text-3xl font-bold text-green-950">
        {value}
      </p>

      <p className="mt-2 text-xs text-slate-500">
        {subtitle}
      </p>

    </div>
  );
}

export default function Performance() {
  const { dataset, models, classPerformance } = metrics;

  const finalModel = models.find(
    (model) => model.id === metrics.selectedModel
  );

  const cnnModel = models.find(
    (model) => model.id === "cnn"
  );

  const transferModel = models.find(
    (model) => model.id === "mobilenetv2_transfer"
  );

  const datasetDistribution = [
    {
      name: "Entraînement",
      value: dataset.trainImages,
      color: "#15803d",
    },
    {
      name: "Validation",
      value: dataset.validationImages,
      color: "#86bca0",
    },
    {
      name: "Test",
      value: dataset.testImages,
      color: "#94a3b8",
    },
  ];

  const predictionDistribution = [
    {
      name: "Prédictions correctes",
      value: finalModel.correctPredictions,
      color: "#16a34a",
    },
    {
      name: "Prédictions incorrectes",
      value: finalModel.incorrectPredictions,
      color: "#f59e0b",
    },
  ];

  const accuracyGainCNN =
    finalModel.accuracy - cnnModel.accuracy;

  const accuracyGainTransfer =
    finalModel.accuracy - transferModel.accuracy;

  return (
    <section className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:py-16">

      {/* Page Header */}
      <div className="mb-12 text-center">

        <div className="mb-5 inline-flex rounded-2xl bg-green-100 p-4 text-green-700">
          <BarChart3 size={36} />
        </div>

        <h1 className="text-3xl font-bold text-green-950 sm:text-5xl">
          Performances des modèles
        </h1>

        <p className="mx-auto mt-5 max-w-3xl leading-relaxed text-slate-500">
          Analyse comparative des architectures de Deep
          Learning entraînées pour la classification
          des maladies des feuilles de tomate.
        </p>

      </div>

      {/* Main Metrics */}
      <div className="mb-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">

        <StatCard
          title="Accuracy"
          value={formatPercent(finalModel.accuracy)}
          subtitle="Sur le jeu de test indépendant"
          icon={Target}
        />

        <StatCard
          title="Macro F1-score"
          value={formatPercent(finalModel.f1Score)}
          subtitle="Moyenne des dix classes"
          icon={Activity}
        />

        <StatCard
          title="Images de test"
          value={formatNumber(dataset.testImages)}
          subtitle="Images réservées à l'évaluation"
          icon={Database}
        />

        <StatCard
          title="Prédictions correctes"
          value={formatNumber(finalModel.correctPredictions)}
          subtitle={`${finalModel.incorrectPredictions} erreurs`}
          icon={CheckCircle2}
        />

      </div>

      {/* Selected Model */}
      <div className="mb-10 rounded-3xl bg-gradient-to-br from-green-950 to-green-700 p-6 text-white sm:p-8">

        <div className="flex flex-wrap items-start justify-between gap-5">

          <div>

            <div className="mb-4 inline-flex items-center gap-2 rounded-full bg-white/15 px-4 py-2 text-xs font-semibold">

              <Trophy size={17} />

              Modèle final sélectionné

            </div>

            <h2 className="text-2xl font-bold sm:text-4xl">
              {finalModel.name}
            </h2>

            <p className="mt-4 max-w-2xl text-sm leading-relaxed text-green-100">

              Ce modèle a été sélectionné pour son
              meilleur compromis en matière de
              performance de classification parmi
              les architectures étudiées.

            </p>

          </div>

          <Brain size={65} className="text-green-200" />

        </div>

        <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">

          <div className="rounded-xl bg-white/10 p-4">

            <p className="text-xs text-green-100">
              Macro précision
            </p>

            <p className="mt-2 text-2xl font-bold">
              {formatPercent(finalModel.precision)}
            </p>

          </div>

          <div className="rounded-xl bg-white/10 p-4">

            <p className="text-xs text-green-100">
              Macro rappel
            </p>

            <p className="mt-2 text-2xl font-bold">
              {formatPercent(finalModel.recall)}
            </p>

          </div>

          <div className="rounded-xl bg-white/10 p-4">

            <p className="text-xs text-green-100">
              F1-score pondéré
            </p>

            <p className="mt-2 text-2xl font-bold">
              {formatPercent(finalModel.weightedF1)}
            </p>

          </div>

          <div className="rounded-xl bg-white/10 p-4">

            <p className="text-xs text-green-100">
              Gain par rapport au CNN
            </p>

            <p className="mt-2 text-2xl font-bold">
              +{accuracyGainCNN.toFixed(2)} pts
            </p>

          </div>

        </div>

      </div>

      {/* Dataset and Prediction Distribution */}
      <div className="mb-10 grid gap-6 lg:grid-cols-2">

        {/* Dataset */}
        <div className="min-w-0 rounded-2xl border border-green-100 bg-white p-6 shadow-sm">

          <div className="mb-5 flex items-center gap-3">

            <Database size={26} className="text-green-700" />

            <h2 className="text-xl font-bold text-green-950">
              Répartition du dataset
            </h2>

          </div>

          <p className="text-sm leading-relaxed text-slate-500">

            {formatNumber(dataset.totalImages)} images
            conservées après suppression de{" "}
            {dataset.duplicatesRemoved} doublons exacts.

          </p>

          <div className="h-64 w-full">

            <ResponsiveContainer width="100%" height="100%">

              <PieChart>

                <Pie
                  data={datasetDistribution}
                  dataKey="value"
                  nameKey="name"
                  innerRadius={65}
                  outerRadius={100}
                  paddingAngle={2}
                >

                  {datasetDistribution.map((item) => (
                    <Cell
                      key={item.name}
                      fill={item.color}
                    />
                  ))}

                </Pie>

                <Tooltip
                  formatter={(value) => [
                    formatNumber(value),
                    "Images",
                  ]}
                />

              </PieChart>

            </ResponsiveContainer>

          </div>

          <div className="space-y-4">

            {datasetDistribution.map((item) => (
              <div
                key={item.name}
                className="flex items-center justify-between gap-3 text-sm"
              >

                <div className="flex items-center gap-2">

                  <span
                    className="h-3 w-3 rounded-full"
                    style={{ backgroundColor: item.color }}
                  />

                  <span className="text-slate-600">
                    {item.name}
                  </span>

                </div>

                <span className="font-semibold text-green-900">

                  {formatNumber(item.value)}

                  {" ("}

                  {(
                    (item.value / dataset.totalImages) * 100
                  ).toFixed(1)}

                  {" %)"}

                </span>

              </div>
            ))}

          </div>

        </div>

        {/* Correct and Incorrect Predictions */}
        <div className="min-w-0 rounded-2xl border border-green-100 bg-white p-6 shadow-sm">

          <div className="mb-5 flex items-center gap-3">

            <CheckCircle2
              size={26}
              className="text-green-700"
            />

            <h2 className="text-xl font-bold text-green-950">
              Résultats de classification
            </h2>

          </div>

          <p className="text-sm text-slate-500">
            Évaluation du modèle final sur 2 400 images.
          </p>

          <div className="relative h-64 w-full">

            <ResponsiveContainer width="100%" height="100%">

              <PieChart>

                <Pie
                  data={predictionDistribution}
                  dataKey="value"
                  nameKey="name"
                  innerRadius={70}
                  outerRadius={100}
                  paddingAngle={2}
                >

                  {predictionDistribution.map((item) => (
                    <Cell
                      key={item.name}
                      fill={item.color}
                    />
                  ))}

                </Pie>

                <Tooltip />

              </PieChart>

            </ResponsiveContainer>

            <div className="pointer-events-none absolute inset-0 flex flex-col items-center justify-center">

              <p className="text-2xl font-bold text-green-800">
                {formatPercent(finalModel.accuracy)}
              </p>

              <p className="text-xs text-slate-500">
                Accuracy
              </p>

            </div>

          </div>

          <div className="space-y-4">

            {predictionDistribution.map((item) => (
              <div
                key={item.name}
                className="flex items-center justify-between gap-3 text-sm"
              >

                <div className="flex items-center gap-2">

                  <span
                    className="h-3 w-3 rounded-full"
                    style={{ backgroundColor: item.color }}
                  />

                  <span className="text-slate-600">
                    {item.name}
                  </span>

                </div>

                <span className="font-semibold text-green-900">
                  {formatNumber(item.value)}
                </span>

              </div>
            ))}

          </div>

        </div>

      </div>

      {/* Model Comparison Chart */}
      <div className="mb-10">

        <ModelComparisonChart models={models} />

      </div>

      {/* Model Comparison Table */}
      <div className="mb-10 overflow-hidden rounded-2xl border border-green-100 bg-white shadow-sm">

        <div className="border-b border-green-100 p-6">

          <div className="flex items-center gap-3">

            <Layers size={25} className="text-green-700" />

            <h2 className="text-xl font-bold text-green-950">
              Tableau comparatif des modèles
            </h2>

          </div>

          <p className="mt-2 text-sm text-slate-500">
            Métriques calculées sur le même jeu de test.
          </p>

        </div>

        <div className="overflow-x-auto">

          <table className="w-full min-w-[850px] text-left text-sm">

            <thead className="bg-green-50 text-green-900">

              <tr>

                <th className="p-4">Modèle</th>
                <th className="p-4">Accuracy</th>
                <th className="p-4">Macro précision</th>
                <th className="p-4">Macro rappel</th>
                <th className="p-4">Macro F1</th>
                <th className="p-4">F1 pondéré</th>
                <th className="p-4">Erreurs</th>

              </tr>

            </thead>

            <tbody>

              {models.map((model) => (
                <tr
                  key={model.id}
                  className={`border-t border-slate-100 ${
                    model.id === metrics.selectedModel
                      ? "bg-green-50 font-semibold text-green-900"
                      : "text-slate-600"
                  }`}
                >

                  <td className="p-4">
                    {model.name}
                  </td>

                  <td className="p-4">
                    {formatPercent(model.accuracy)}
                  </td>

                  <td className="p-4">
                    {formatPercent(model.precision)}
                  </td>

                  <td className="p-4">
                    {formatPercent(model.recall)}
                  </td>

                  <td className="p-4">
                    {formatPercent(model.f1Score)}
                  </td>

                  <td className="p-4">
                    {formatPercent(model.weightedF1)}
                  </td>

                  <td className="p-4">
                    {model.incorrectPredictions}
                  </td>

                </tr>
              ))}

            </tbody>

          </table>

        </div>

      </div>

      {/* Class Performance Chart */}
      <div className="mb-10">

        <ClassPerformanceChart
          classes={classPerformance}
        />

      </div>

      {/* Classification Report */}
      <div className="mb-10 overflow-hidden rounded-2xl border border-green-100 bg-white shadow-sm">

        <div className="border-b border-green-100 p-6">

          <div className="flex items-center gap-3">

            <Activity size={25} className="text-green-700" />

            <h2 className="text-xl font-bold text-green-950">
              Rapport de classification
            </h2>

          </div>

          <p className="mt-2 text-sm text-slate-500">
            Résultats détaillés de MobileNetV2 Fine-tuned.
          </p>

        </div>

        <div className="overflow-x-auto">

          <table className="w-full min-w-[750px] text-left text-sm">

            <thead className="bg-green-50 text-green-900">

              <tr>

                <th className="p-4">Classe</th>
                <th className="p-4">Précision</th>
                <th className="p-4">Rappel</th>
                <th className="p-4">F1-score</th>
                <th className="p-4">Support</th>
                <th className="p-4">Correctes</th>

              </tr>

            </thead>

            <tbody>

              {classPerformance.map((item) => (
                <tr
                  key={item.id}
                  className="border-t border-slate-100 text-slate-600 hover:bg-green-50"
                >

                  <td className="p-4 font-medium text-slate-800">
                    {item.name}
                  </td>

                  <td className="p-4">
                    {formatPercent(item.precision)}
                  </td>

                  <td className="p-4">
                    {formatPercent(item.recall)}
                  </td>

                  <td className="p-4">

                    <span
                      className={`rounded-full px-3 py-1 text-xs font-semibold ${
                        item.f1Score >= 90
                          ? "bg-green-100 text-green-800"
                          : "bg-amber-100 text-amber-800"
                      }`}
                    >

                      {formatPercent(item.f1Score)}

                    </span>

                  </td>

                  <td className="p-4">
                    {item.support}
                  </td>

                  <td className="p-4">
                    {item.correct} / {item.support}
                  </td>

                </tr>
              ))}

            </tbody>

            <tfoot className="border-t border-green-200 bg-green-50 font-semibold text-green-900">

              <tr>

                <td className="p-4">Macro moyenne</td>

                <td className="p-4">
                  {formatPercent(finalModel.precision)}
                </td>

                <td className="p-4">
                  {formatPercent(finalModel.recall)}
                </td>

                <td className="p-4">
                  {formatPercent(finalModel.f1Score)}
                </td>

                <td className="p-4">
                  {dataset.testImages}
                </td>

                <td className="p-4">
                  {finalModel.correctPredictions}
                </td>

              </tr>

            </tfoot>

          </table>

        </div>

      </div>

      {/* Technical Comparison */}
      <div className="mb-10 rounded-2xl border border-green-100 bg-white p-6 shadow-sm">

        <h2 className="mb-6 text-xl font-bold text-green-950">
          Comparaison des ressources
        </h2>

        <div className="grid gap-5 lg:grid-cols-3">

          {models.map((model) => (
            <div
              key={model.id}
              className={`rounded-2xl border p-5 ${
                model.id === metrics.selectedModel
                  ? "border-green-300 bg-green-50"
                  : "border-slate-200 bg-slate-50"
              }`}
            >

              <h3 className="font-bold text-green-950">
                {model.name}
              </h3>

              <div className="mt-5 space-y-5">

                <div className="flex items-center gap-3">

                  <Clock
                    size={22}
                    className="shrink-0 text-green-700"
                  />

                  <div>

                    <p className="text-xs text-slate-500">
                      Temps d'entraînement
                    </p>

                    <p className="font-semibold text-slate-800">
                      {model.trainingTimeMinutes.toFixed(2)} min
                    </p>

                  </div>

                </div>

                <div className="flex items-center gap-3">

                  <HardDrive
                    size={22}
                    className="shrink-0 text-green-700"
                  />

                  <div>

                    <p className="text-xs text-slate-500">
                      Taille du modèle sauvegardé
                    </p>

                    <p className="font-semibold text-slate-800">
                      {model.modelSizeMiB.toFixed(2)} Mio
                    </p>

                  </div>

                </div>

                <div className="flex items-center gap-3">

                  <Brain
                    size={22}
                    className="shrink-0 text-green-700"
                  />

                  <div>

                    <p className="text-xs text-slate-500">
                      Paramètres
                    </p>

                    <p className="font-semibold text-slate-800">

                      {model.parameters
                        ? formatNumber(model.parameters)
                        : "Non renseigné"}

                    </p>

                  </div>

                </div>

              </div>

            </div>
          ))}

        </div>

        <p className="mt-5 text-xs leading-relaxed text-slate-500">

          Les durées correspondent aux entraînements
          réalisés dans notre environnement expérimental.
          La durée du modèle Fine-tuned inclut les phases
          de Transfer Learning et de Fine-tuning.
          Ces durées dépendent du matériel utilisé.

        </p>

      </div>

      {/* Scientific Interpretation */}
      <div className="mb-8 rounded-2xl border border-green-200 bg-green-50 p-6">

        <div className="mb-5 flex items-center gap-3">

          <Trophy size={28} className="text-green-700" />

          <h2 className="text-xl font-bold text-green-950">
            Justification du choix final
          </h2>

        </div>

        <div className="space-y-4 text-sm leading-relaxed text-green-900">

          <p>

            MobileNetV2 Fine-tuned obtient une accuracy
            de {formatPercent(finalModel.accuracy)},
            soit une amélioration de{" "}
            {accuracyGainCNN.toFixed(2)} points par
            rapport au CNN personnalisé et de{" "}
            {accuracyGainTransfer.toFixed(2)} points par
            rapport au Transfer Learning sans Fine-tuning.

          </p>

          <p>

            Son Macro F1-score de{" "}
            {formatPercent(finalModel.f1Score)} confirme
            également une amélioration globale des
            performances sur les différentes classes.

          </p>

          <p>

            Le Fine-tuning permet d'adapter une partie
            des représentations apprises par MobileNetV2
            aux caractéristiques spécifiques des feuilles
            de tomate.

          </p>

          <p>

            Malgré une taille de fichier supérieure,
            ce modèle a été retenu pour son meilleur
            niveau de performance en classification
            et intégré au backend FastAPI.

          </p>

        </div>

      </div>

      {/* Limitations */}
      <div className="mb-8 rounded-2xl border border-amber-200 bg-amber-50 p-6">

        <div className="mb-5 flex items-center gap-3">

          <AlertTriangle
            size={26}
            className="text-amber-700"
          />

          <h2 className="text-xl font-bold text-amber-900">
            Limites et perspectives
          </h2>

        </div>

        <ul className="list-disc space-y-3 pl-5 text-sm leading-relaxed text-amber-900">

          <li>
            Les performances sont mesurées sur un jeu
            de test issu du dataset PlantVillage.
          </li>

          <li>
            Les conditions réelles de prise de vue
            peuvent différer des images d'entraînement.
          </li>

          <li>
            Le rappel de l'Alternariose reste inférieur
            à celui de plusieurs autres classes.
          </li>

          <li>
            La précision de la Corynesporiose indique
            une présence plus importante de faux positifs.
          </li>

          <li>
            Une validation sur davantage d'images réelles
            annotées par des spécialistes serait nécessaire.
          </li>

        </ul>

      </div>

      {/* Data Source */}
      <div className="flex items-start gap-3 rounded-2xl border border-blue-100 bg-blue-50 p-5">

        <Info
          size={24}
          className="shrink-0 text-blue-700"
        />

        <div>

          <h3 className="font-semibold text-blue-900">
            Source des résultats
          </h3>

          <p className="mt-2 text-sm leading-relaxed text-blue-800">

            Les métriques présentées proviennent des
            expérimentations réalisées dans les notebooks
            d'entraînement et d'évaluation du projet
            LeafCare AI. Elles sont enregistrées dans
            un fichier JSON et ne sont pas recalculées
            lors de la consultation de cette page.

          </p>

        </div>

      </div>

    </section>
  );
}