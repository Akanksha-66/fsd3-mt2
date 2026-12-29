const API_BASE_URL =
  import.meta.env.VITE_API_BASE_URL || "http://localhost:5000/api";

const handleResponse = async (response) => {
  let data;
  try {
    data = await response.json();
  } catch {
    data = null;
  }

  if (!response.ok) {
    const message =
      data?.message || `Request failed with status ${response.status}`;
    throw new Error(message);
  }

  return data;
};

// GET /api/items (supports optional search, reportType, category, status)
export const getItems = async (filters = {}) => {
  const params = new URLSearchParams();

  if (filters.search && filters.search.trim()) {
    params.append("search", filters.search.trim());
  }
  if (filters.reportType && filters.reportType !== "All") {
    params.append("reportType", filters.reportType);
  }
  if (filters.category && filters.category !== "All") {
    params.append("category", filters.category);
  }
  if (filters.status && filters.status !== "All") {
    params.append("status", filters.status);
  }

  const queryString = params.toString();
  const url = `${API_BASE_URL}/items${queryString ? `?${queryString}` : ""}`;

  const response = await fetch(url);
  return handleResponse(response);
};

// GET /api/items/:id
export const getItemById = async (id) => {
  const response = await fetch(`${API_BASE_URL}/items/${id}`);
  return handleResponse(response);
};

// POST /api/items
export const createItem = async (itemData) => {
  const response = await fetch(`${API_BASE_URL}/items`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify(itemData),
  });
  return handleResponse(response);
};

// PUT /api/items/:id
export const updateItem = async (id, updates) => {
  const response = await fetch(`${API_BASE_URL}/items/${id}`, {
    method: "PUT",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify(updates),
  });
  return handleResponse(response);
};

// DELETE /api/items/:id
export const deleteItem = async (id) => {
  const response = await fetch(`${API_BASE_URL}/items/${id}`, {
    method: "DELETE",
  });
  return handleResponse(response);
};