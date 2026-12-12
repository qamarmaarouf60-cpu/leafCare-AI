import api from "./api";

export async function predictDisease(
  file,
  includeGradcam = true
) {
  const formData = new FormData();

  formData.append("file", file);

  formData.append(
    "include_gradcam",
    String(includeGradcam)
  );

  const response = await api.post(
    "/predict",
    formData
  );

  return response.data;
}

export async function checkHealth() {
  const response = await api.get("/health");

  return response.data;
}