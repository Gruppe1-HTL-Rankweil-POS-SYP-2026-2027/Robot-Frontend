export function formatDate(isoString) {
  return new Date(isoString).toLocaleString("de-AT");
}
