const API_BASE_URL =
  import.meta.env.VITE_API_BASE_URL || "http://localhost:5000/api";

// GET /api/dashboard
export const getDashboardStats = async () => {
  const response = await fetch(`${API_BASE_URL}/dashboard`);
  let data;

  try {
    data = await response.json();
  } catch {
    data = null;
  }

  if (!response.ok) {
    throw new Error(
      data?.message || `Failed to load dashboard stats (${response.status})`
    );
  }

  return data;
};