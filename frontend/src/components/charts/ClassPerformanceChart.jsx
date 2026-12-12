import { useState } from "react";

import { Activity } from "lucide-react";

import {
  ResponsiveContainer,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Cell,
} from "recharts";

const metrics = [
  { key: "precision", label: "Précision" },
  { key: "recall", label: "Rappel" },
  { key: "f1Score", label: "F1-score" },
];

export default function ClassPerformanceChart({ classes }) {
  const [metric, setMetric] = useState("f1Score");

  const selectedMetric = metrics.find(
    (item) => item.key === metric
  );

  return (
    <div className="min-w-0 rounded-2xl border border-green-100 bg-white p-5 shadow-sm sm:p-6">

      <div className="mb-6 flex flex-wrap items-center justify-between gap-4">

        <div className="flex items-center gap-3">

          <div className="rounded-xl bg-green-100 p-3 text-green-700">
            <Activity size={26} />
          </div>

          <div>

            <h2 className="text-xl font-bold text-green-950">
              Performances par classe
            </h2>

            <p className="mt-1 text-xs text-slate-500">
              MobileNetV2 Fine-tuned
            </p>

          </div>

        </div>

        <select
          value={metric}
          aria-label="Choisir une métrique par classe"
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

      <div className="h-[500px] w-full">

        <ResponsiveContainer width="100%" height="100%">

          <BarChart
            data={classes}
            layout="vertical"
            margin={{
              top: 10,
              right: 20,
              left: 10,
              bottom: 10,
            }}
          >

            <CartesianGrid
              strokeDasharray="3 3"
              horizontal={false}
              stroke="#e2e8f0"
            />

            <XAxis
              type="number"
              domain={[0, 100]}
              tickFormatter={(value) => `${value}%`}
              tick={{ fontSize: 11, fill: "#64748b" }}
            />

            <YAxis
              type="category"
              dataKey="shortName"
              width={120}
              tick={{ fontSize: 10, fill: "#475569" }}
            />

            <Tooltip
              formatter={(value) => [
                `${Number(value).toFixed(2)} %`,
                selectedMetric.label,
              ]}
              contentStyle={{
                borderRadius: "12px",
                border: "1px solid #dcfce7",
              }}
            />

            <Bar
              dataKey={metric}
              radius={[0, 6, 6, 0]}
              maxBarSize={26}
            >

              {classes.map((item) => (
                <Cell
                  key={item.id}
                  fill={
                    item[metric] >= 90
                      ? "#16a34a"
                      : item[metric] >= 80
                      ? "#eab308"
                      : "#f97316"
                  }
                />
              ))}

            </Bar>

          </BarChart>

        </ResponsiveContainer>

      </div>

      <div className="mt-4 flex flex-wrap gap-5 text-xs text-slate-500">

        <div className="flex items-center gap-2">
          <span className="h-3 w-3 rounded-full bg-green-600" />
          90 % et plus
        </div>

        <div className="flex items-center gap-2">
          <span className="h-3 w-3 rounded-full bg-yellow-500" />
          De 80 à moins de 90 %
        </div>

        <div className="flex items-center gap-2">
          <span className="h-3 w-3 rounded-full bg-orange-500" />
          Moins de 80 %
        </div>

      </div>

      <p className="mt-4 text-xs leading-relaxed text-slate-500">

        Les couleurs facilitent la comparaison visuelle.
        Ces seuils sont indicatifs et ne constituent pas
        des critères scientifiques de validation.

      </p>

    </div>
  );
}