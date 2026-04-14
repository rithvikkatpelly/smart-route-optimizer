const API_BASE = "http://localhost:8000";

async function request(path, options = {}) {
  const response = await fetch(`${API_BASE}${path}`, {
    headers: { "Content-Type": "application/json", ...(options.headers || {}) },
    ...options,
  });

  if (!response.ok) {
    let message = "Request failed";
    try {
      const data = await response.json();
      message = data.detail || message;
    } catch (_) {
      // ignore json parse issues
    }
    throw new Error(message);
  }

  if (response.status === 204) return null;
  return response.json();
}

export const api = {
  health: () => request("/health"),
  graph: () => request("/graph"),
  seed: () => request("/seed", { method: "POST" }),
  addNode: (payload) => request("/nodes", { method: "POST", body: JSON.stringify(payload) }),
  addEdge: (payload) => request("/edges", { method: "POST", body: JSON.stringify(payload) }),
  route: (payload) => request("/route", { method: "POST", body: JSON.stringify(payload) }),
};
