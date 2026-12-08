// All calls to the Robot-Backend. The address comes from .env (VITE_BACKEND_URL).
export const BACKEND_URL = import.meta.env.VITE_BACKEND_URL ?? "http://127.0.0.1:8000";

async function getJson(path) {
  let response;
  try {
    response = await fetch(BACKEND_URL + path);
  } catch {
    // fetch only throws when there is no answer at all (backend off, wrong address)
    throw new Error(`Backend nicht erreichbar (${BACKEND_URL}). Läuft es?`);
  }
  if (!response.ok) {
    throw new Error(`Fehler vom Backend: ${response.status} ${response.statusText}`);
  }
  return response.json();
}

export function fetchMaps() {
  return getJson("/maps");
}

export function fetchMap(id) {
  return getJson(`/maps/${id}`);
}
