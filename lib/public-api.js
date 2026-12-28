export async function publicFetch(path) {
  const res = await fetch(`${process.env.NEXT_PUBLIC_SERVER_URL}${path}`);
  const data = await res.json().catch(() => ({}));
  if (!res.ok) throw new Error(data.message || "Request failed");
  return data;
}