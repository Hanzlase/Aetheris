import { env } from "@/lib/env";

export type HealthResponse = { status: string };

export async function fetchHealth(signal?: AbortSignal): Promise<HealthResponse> {
  const res = await fetch(`${env.agentApiBaseUrl}/health`, {
    method: "GET",
    headers: { "Content-Type": "application/json" },
    cache: "no-store",
    signal
  });

  if (!res.ok) {
    throw new Error(`Health check failed (${res.status})`);
  }

  return (await res.json()) as HealthResponse;
}

export type GenerateRequest = { prompt: string };
export type GenerateResponse = {
  ok: boolean;
  message: string;
  run_id: string;
  echo_prompt_preview: string;
};

export async function postGenerate(body: GenerateRequest, signal?: AbortSignal): Promise<GenerateResponse> {
  const res = await fetch(`${env.agentApiBaseUrl}/generate`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(body),
    signal
  });

  if (!res.ok) {
    const txt = await res.text().catch(() => "");
    throw new Error(`Generate failed (${res.status}): ${txt || res.statusText}`);
  }

  return (await res.json()) as GenerateResponse;
}
