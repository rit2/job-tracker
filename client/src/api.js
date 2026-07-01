// Base API URL — set VITE_API_URL in your .env for production
const BASE_URL = import.meta.env.VITE_API_URL || '';

/**
 * Wrapper around fetch that:
 * - Prepends the base URL
 * - Attaches JSON headers
 * - Attaches the JWT token if one is stored
 * - Throws on non-2xx responses with the server's error message
 */
export async function apiFetch(path, options = {}) {
  const token = localStorage.getItem('token');

  const headers = {
    'Content-Type': 'application/json',
    ...(token ? { Authorization: `Bearer ${token}` } : {}),
    ...options.headers,
  };

  const response = await fetch(`${BASE_URL}${path}`, {
    ...options,
    headers,
  });

  // Try to parse JSON body for both success and error cases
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
}
