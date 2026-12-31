async function fetchWithTimeout(url, options = {}, ms = 45000) {
  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), ms);

  try {
    return await fetch(url, { ...options, signal: controller.signal });
  } catch (error) {
    if (error.name === "AbortError") {
      throw new Error("The server is waking up and took too long. Please wait a moment and check again.");
    }
    throw new Error("Could not reach the server. Check the connection and the server address settings.");
  } finally {
    clearTimeout(timer);
  }
}

export async function apiFetch(path, options = {}) {
  const tokenRes = await fetchWithTimeout("/api/token");
  if (!tokenRes.ok) throw new Error("Please sign in first");
  const { token } = await tokenRes.json();

  const res = await fetchWithTimeout(`${process.env.NEXT_PUBLIC_SERVER_URL}${path}`, {
    ...options,
    headers: {
      ...(options.body ? { "Content-Type": "application/json" } : {}),
      ...options.headers,
      Authorization: `Bearer ${token}`,
    },
  });

  const data = await res.json().catch(() => ({}));
  if (!res.ok) throw new Error(data.message || "Request failed");
  return data;
}