import { API_URL } from "../config";
import { previewData } from "../data/previewData";
const REQUIRED_ARRAYS = [
  "events",
  "achievements",
  "sponsors",
  "team"
];
function normaliseData(data) {
  const safeData =
    data && typeof data === "object" && !Array.isArray(data)
      ? data
      : {};
  return REQUIRED_ARRAYS.reduce((result, key) => {
    result[key] = Array.isArray(safeData[key])
      ? safeData[key]
      : [];
    return result;
  }, {});
}
function isApiConfigured() {
  return (
    typeof API_URL === "string" &&
    API_URL.trim() !== "" &&
    API_URL !== "YOUR_GOOGLE_APPS_SCRIPT_URL"
  );
}
export async function getClubData() {
  if (!isApiConfigured()) {
    return {
      data: normaliseData(previewData),
      source: "preview",
      error: null
    };
  }
  const controller = new AbortController();
  const timeout = window.setTimeout(() => {
    controller.abort();
  }, 12000);
  try {
    const response = await fetch(API_URL, {
      method: "GET",
      redirect: "follow",
      signal: controller.signal,
      headers: {
        Accept: "application/json"
      }
    });
    if (!response.ok) {
      throw new Error(
        `API request failed with status ${response.status}.`
      );
    }
    const data = await response.json();
    return {
      data: normaliseData(data),
      source: "api",
      error: null
    };
  } catch (error) {
    console.error("Could not load Google Sheets data:", error);
    return {
      data: normaliseData(previewData),
      source: "fallback",
      error:
        error.name === "AbortError"
          ? "The data request timed out. Preview data is being displayed."
          : "The live data could not be loaded. Preview data is being displayed."
    };
  } finally {
    window.clearTimeout(timeout);
  }
}