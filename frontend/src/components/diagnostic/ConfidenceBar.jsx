export default function ConfidenceBar({
  confidence,
  label = "Confiance du modèle",
  primary = false,
}) {
  const percentage = Number.isFinite(confidence)
    ? Math.min(100, Math.max(0, confidence * 100))
    : 0;

  const displayValue =
    percentage < 100 && percentage >= 99.9995
      ? "> 99.999"
      : percentage.toFixed(3);

  return (
    <div className="w-full space-y-2">

      <div className="flex items-center justify-between gap-3">

        <span className="text-sm font-medium text-slate-700">
          {label}
        </span>

        <span
          className={`font-bold ${
            primary
              ? "text-lg text-green-700"
              : "text-sm text-slate-700"
          }`}
        >
          {displayValue} %
        </span>

      </div>

      <div
        role="progressbar"
        aria-label={label}
        aria-valuenow={percentage}
        aria-valuemin={0}
        aria-valuemax={100}
        className={`w-full overflow-hidden rounded-full bg-green-100 ${
          primary ? "h-4" : "h-2.5"
        }`}
      >

        <div
          className={`h-full rounded-full transition-all duration-700 ${
            primary ? "bg-green-600" : "bg-green-500"
          }`}
          style={{ width: `${percentage}%` }}
        />

      </div>

    </div>
  );
}