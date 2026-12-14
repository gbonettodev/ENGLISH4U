const configuredApiBase = import.meta.env.VITE_API_BASE_URL?.trim();
const fallbackApiBase = import.meta.env.DEV ? 'http://localhost:3000' : '';

export const API_BASE_URL = (configuredApiBase || fallbackApiBase).replace(/\/$/, '');

export async function readApiResponse(response) {
  const body = await response.text();

  if (!body.trim()) {
    throw new Error(`O servidor não retornou conteúdo (HTTP ${response.status}).`);
  }

  try {
    return JSON.parse(body);
  } catch {
    throw new Error(`O servidor retornou uma resposta inválida (HTTP ${response.status}).`);
  }
}
