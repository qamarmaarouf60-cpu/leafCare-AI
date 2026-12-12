import api from "./api";

export async function getAllDiseases() {
  const response = await api.get("/diseases");

  return response.data;
}

export async function getDisease(className) {
  const response = await api.get(
    `/diseases/${encodeURIComponent(className)}`
  );

  return response.data;
}