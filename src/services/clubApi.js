import { API_URL } from "../config";
import { previewData } from "../data/previewData";

const DATA_KEYS = [
  "events",
  "projects",
  "publications",
  "achievements",
  "sponsors",
  "team"
];

function createEmptyData() {
  return DATA_KEYS.reduce((result, key) => {
    result[key] = [];
    return result;
  }, {});
}

function normaliseData(input) {
  const source =
    input && typeof input === "object" && !Array.isArray(input)
      ? input
      : {};

  return DATA_KEYS.reduce((result, key) => {
    result[key] = Array.isArray(source[key])
      ? source[key]
      : [];

    return result;
  }, {});
}

function isApiConfigured() {
  return (
    typeof API_URL === "string" &&
    API_URL.startsWith("https://script.google.com/macros/s/") &&
    API_URL.endsWith("/exec")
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
  const timeoutId = window.setTimeout(
    () => controller.abort(),
    15000
  );

  try {
    const separator = API_URL.includes("?") ? "&" : "?";
    const requestUrl =
      `${API_URL}${separator}timestamp=${Date.now()}`;

    const response = await fetch(requestUrl, {
      method: "GET",
      redirect: "follow",
      signal: controller.signal,
      cache: "no-store"
    });

    if (!response.ok) {
      throw new Error(
        `API request failed with HTTP ${response.status}.`
      );
    }

    const payload = await response.json();

    if (payload.success === false) {
      throw new Error(
        payload.message || "Google Apps Script returned an error."
      );
    }

    const apiData = payload.data || payload;

    return {
      data: normaliseData(apiData),
      source: "api",
      error: null,
      updatedAt: payload.updatedAt || null
    };
  } catch (error) {
    console.error("Could not load Google Sheets data:", error);

    return {
      data: normaliseData(previewData),
      source: "fallback",
      error:
        error.name === "AbortError"
          ? "Google Sheets took too long to respond. Local preview data is displayed."
          : "Google Sheets data could not be loaded. Local preview data is displayed."
    };
  } finally {
    window.clearTimeout(timeoutId);
  }
}

export function getEmptyClubData() {
  return createEmptyData();
}