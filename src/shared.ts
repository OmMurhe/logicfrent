interface ApiResponse {
  ok: boolean;
  message: string;
}

export const asset = (path: string): string =>
  `/assets/${path}`;

export async function readApiResponse(
  response: Response
): Promise<ApiResponse> {
  const contentType =
    response.headers.get("content-type") || "";

  if (contentType.includes("application/json")) {
    return response.json();
  }

  const text = await response.text();

  return {
    ok: false,
    message:
      response.status === 404 || text === "Not found"
        ? "Backend API is not available on this server."
        : text || "Backend returned an unexpected response.",
  };
}