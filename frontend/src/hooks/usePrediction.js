import { useState } from "react";

import { predictDisease } from "../services/predictionService";

import { getErrorMessage } from "../utils/formatters";

export default function usePrediction() {
  const [result, setResult] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  async function analyze(file, includeGradcam = true) {
    if (!file || loading) return null;

    setLoading(true);
    setError("");
    setResult(null);

    try {
      const data = await predictDisease(
        file,
        includeGradcam
      );

      setResult(data);

      return data;

    } catch (err) {
      setError(getErrorMessage(err));

      return null;

    } finally {
      setLoading(false);
    }
  }

  function reset() {
    setResult(null);
    setError("");
  }

  return {
    result,
    loading,
    error,
    analyze,
    reset,
    clearError: () => setError(""),
  };
}