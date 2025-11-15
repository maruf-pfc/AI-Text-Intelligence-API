export const API_BASE =
  process.env.NEXT_PUBLIC_API_URL || "http://localhost:3334";

export async function apiRequest(path: string, body: any) {
  const apiKey = process.env.NEXT_PUBLIC_CLIENT_API_KEY;

  const res = await fetch(`${API_BASE}${path}`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      "ai-text-intelligence-api-key": apiKey ?? "",
    },
    body: JSON.stringify(body),
  });

  const json = await res.json();

  if (!res.ok) throw new Error(json.message || "Request failed.");

  return json.data;
}
