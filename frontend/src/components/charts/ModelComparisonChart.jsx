import { useState } from "react";

import { BarChart3 } from "lucide-react";

import {
  ResponsiveContainer,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Cell,
  LabelList,
} from "recharts";

const metrics = [
  { key: "accuracy", label: "Accuracy" },
  { key: "precision", label: "Macro précision" },
  { key: "recall", label: "Macro rappel" },
  { key: "f1Score", label: "Macro F1-score" },
  { key: "weightedF1", label: "F1-score pondéré" },
];

export default function ModelComparisonChart({ models }) {
  const [metric, setMetric] = useState("accuracy");

  const selectedMetric = metrics.find(
    (item) => item.key === metric
  );

  return (
    <div className="min-w-0 rounded-2xl border border-green-100 bg-white p-5 shadow-sm sm:p-6">

      <div className="mb-6 flex flex-wrap items-center justify-between gap-4">

        <div className="flex items-center gap-3">

          <div className="rounded-xl bg-green-100 p-3 text-green-700">
            <BarChart3 size={26} />
          </div>

          <div>

            <h2 className="text-xl font-bold text-green-950">
              Comparaison des modèles
            </h2>

            <p className="mt-1 text-xs text-slate-500">
              Évaluation sur le même jeu de test
            </p>

          </div>

        </div>

        <select
          value={metric}
          aria-label="Choisir une métrique"
          onChange={(event) => setMetric(event.target.value)}
          className="rounded-xl border border-green-200 bg-green-50 px-4 py-3 text-sm font-medium text-green-800 outline-none"
        >

          {metrics.map((item) => (
            <option key={item.key} value={item.key}>
              {item.label}
            </option>
          ))}

        </select>

      </div>

      <div className="h-[350px] w-full">

        <ResponsiveContainer width="100%" height="100%">

          <BarChart
            data={models}
            margin={{
              top: 30,
              right: 10,
              left: 0,
              bottom: 15,
            }}
          >

            <CartesianGrid
              strokeDasharray="3 3"
              vertical={false}
              stroke="#e2e8f0"
            />

            <XAxis
              dataKey="shortName"
              tick={{ fontSize: 11, fill: "#64748b" }}
              interval={0}
            />

            <YAxis
              domain={[0, 100]}
              tickFormatter={(value) => `${value}%`}
              tick={{ fontSize: 11, fill: "#64748b" }}
            />

            <Tooltip
              formatter={(value) => [
                `${Number(value).toFixed(2)} %`,
                selectedMetric.label,
              ]}
              labelStyle={{ color: "#14532d" }}
              contentStyle={{
                borderRadius: "12px",
                border: "1px solid #dcfce7",
              }}
            />

            <Bar
              dataKey={metric}
              name={selectedMetric.label}
              radius={[8, 8, 0, 0]}
              maxBarSize={100}
            >

              {models.map((model) => (
                <Cell
                  key={model.id}
                  fill={
                    model.id === "mobilenetv2_finetuned"
                      ? "#15803d"
                      : model.id === "cnn"
                      ? "#94a3b8"
                      : "#86bca0"
                  }
                />
              ))}

              <LabelList
                dataKey={metric}
                position="top"
                formatter={(value) =>
                  `${Number(value).toFixed(2)}%`
                }
                style={{
                  fontSize: 12,
                  fontWeight: 600,
                  fill: "#14532d",
                }}
              />

            </Bar>

          </BarChart>

        </ResponsiveContainer>

      </div>

      <div className="mt-4 rounded-xl bg-green-50 p-4 text-sm leading-relaxed text-green-800">

        MobileNetV2 Fine-tuned obtient les meilleurs
        résultats parmi les trois architectures évaluées
        pour les métriques proposées.

      </div>

    </div>
  );
}