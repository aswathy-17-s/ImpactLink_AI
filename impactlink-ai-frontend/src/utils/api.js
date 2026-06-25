// Central API base so frontend connects to backend (overridable with Vite env)
export const API_BASE = import.meta.env.VITE_API_BASE || 'http://127.0.0.1:5000';

/**
 * Fetch wrapper that automatically includes credentials and proper headers
 * @param {string} endpoint - API endpoint (e.g., '/api/posts')
 * @param {object} options - Additional fetch options
 * @returns {Promise<Response>}
 */
export const apiFetch = async (endpoint, options = {}) => {
  const url = endpoint.startsWith('http') ? endpoint : `${API_BASE}${endpoint}`;
  
  const defaultOptions = {
    credentials: 'include', // Always include cookies/auth headers
    headers: {
      'Content-Type': 'application/json',
      ...options.headers,
    },
    ...options,
  };

  const response = await fetch(url, defaultOptions);
  
  if (!response.ok) {
    throw new Error(`API Error: ${response.status} ${response.statusText}`);
  }
  
  return response;
};
