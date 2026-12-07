const DATASETS_URL = "https://huggingface.co/api/datasets";

// Local JSON data (Home and Details pages)
export const getItems = async () => {
  const res = await fetch("/data/items.json");
  if (!res.ok) throw new Error("Could not load data");
  return res.json();
};

// Live public API (Datasets page)
export const getLiveDatasets = async (search = "", limit = 12) => {
  const params = new URLSearchParams({ limit: String(limit) });
  if (search.trim()) params.set("search", search.trim());

  const res = await fetch(`${DATASETS_URL}?${params.toString()}`);
  if (!res.ok) throw new Error(`Request failed (${res.status})`);
  return res.json();
};