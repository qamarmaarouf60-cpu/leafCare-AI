export function formatConfidence(value) {
  if (!Number.isFinite(value)) {
    return "—";
  }

  return `${(value * 100).toFixed(2)} %`;
}

export function formatProcessingTime(value) {
  if (!Number.isFinite(value)) {
    return "—";
  }

  if (value >= 1000) {
    return `${(value / 1000).toFixed(2)} s`;
  }

  return `${value.toFixed(2)} ms`;
}

export function getErrorMessage(error) {
  const detail = error.response?.data?.detail;

  if (typeof detail === "string") {
    return detail;
  }

  if (Array.isArray(detail)) {
    return detail
      .map((item) => item.msg)
      .join(", ");
  }

  if (error.code === "ECONNABORTED") {
    return "Le délai maximal d'analyse est dépassé.";
  }

  if (!error.response) {
    return (
      "Impossible de communiquer avec le serveur. " +
      "Vérifiez que le backend FastAPI est démarré."
    );
  }

  return "Une erreur est survenue pendant l'analyse.";
}