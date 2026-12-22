// Only fixed categories may reach deployment logs. Provider messages can contain private data.
const failureCategories = new Set([
  "insufficient_quota", "credit_balance_exhausted", "rate_limit_exceeded", "rate_limit_error",
  "organization_spend_limit_exceeded", "project_spend_limit_exceeded",
  "api_key_spend_limit_exceeded", "organization_usage_limit_exceeded",
  "model_not_found", "invalid_api_key", "insufficient_permissions",
]);

// Server-side only. This module is used exclusively by the AIM route.
type Message = { role: "user" | "assistant"; content: string };
type OutputItem = {
  type: string;
  content?: Array<{ type: string; text?: string }>;
};

export async function askOpenAI(instructions: string, input: Message[]): Promise<string> {
  const key = process.env.OPENAI_API_KEY;
  if (!key) return "";

  const response = await fetch("https://api.openai.com/v1/responses", {
    method: "POST",
    cache: "no-store",
    signal: AbortSignal.timeout(15000),
    headers: {
      Authorization: `Bearer ${key}`,
      "Content-Type": "application/json",
    },
    body: JSON.stringify({
      model: "gpt-5.4-mini",
      instructions,
      input,
      store: false,
      max_output_tokens: 500,
      reasoning: { effort: "none" },
    }),
  });

  if (!response.ok) {
    const failure = await response.json().catch(() => null);
    const category = [failure?.error?.code, failure?.error?.type]
      .find(value => failureCategories.has(value)) ?? "unknown";
    console.warn("AIM OpenAI request failed", response.status, category);
    return "";
  }
  const data: { status: string; output: OutputItem[] } = await response.json();
  if (data.status !== "completed") return "";
  return data.output
    .filter(item => item.type === "message")
    .flatMap(item => item.content ?? [])
    .filter(part => part.type === "output_text")
    .map(part => part.text)
    .join("\n")
    .trim();
}
