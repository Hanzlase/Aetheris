export const env = {
  agentApiBaseUrl:
    process.env.NEXT_PUBLIC_AGENT_API_BASE_URL?.replace(/\/$/, "") || "http://localhost:8000"
};
