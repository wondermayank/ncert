// Cloudflare Pages worker: serves the site and POST /api/ask
async function ask(request, env) {
  const reply = (body, status = 200) => Response.json(body, { status });
  if (!env.GROQ_API_KEY) return reply({ error: "no_key" }, 501);
  let body;
  try { body = await request.json(); } catch { return reply({ error: "bad_request" }, 400); }
  const question = String(body.question || "").trim().slice(0, 800);
  if (!question) return reply({ error: "empty" }, 400);
  const image = typeof body.image === "string" && body.image.startsWith("data:image/jpeg;base64,") ? body.image : "";
  if (image.length > 3_000_000) return reply({ error: "image_too_big" }, 413);
  const context = String(body.context || "").slice(0, 6000);
  const modes = {
    explain: "Teach it simply with an everyday example.",
    exam: "Write a board exam answer: a definition, then numbered key points.",
    deep: "Explain in detail, including the reasons behind it.",
    revise: "Give short revision points only.",
    quiz: "Ask 3 to 5 practice questions and put all answers at the end under Answers.",
    socratic: "Do not give the final answer at first. Ask 1 or 2 guiding questions. Reveal it if the student is stuck or asks."
  };
  const history = (Array.isArray(body.history) ? body.history.slice(-4) : []).map(m => ({
    role: m?.role === "assistant" ? "assistant" : "user", content: String(m?.text || "").slice(0, 500) }));
  const model = image ? env.VISION_MODEL || "qwen/qwen3.8-27b" : env.GROQ_MODEL || "openai/gpt-oss-120b";
  const res = await fetch("https://api.groq.com/openai/v1/chat/completions", {
    method: "POST",
    headers: { Authorization: `Bearer ${env.GROQ_API_KEY}`, "Content-Type": "application/json" },
    body: JSON.stringify({
      model,
      temperature: 0.2,
      max_completion_tokens: 1200,
      ...(model.includes("gpt-oss") && { reasoning_effort: "low" }),
      messages: [
        { role: "system", content: "You are a friendly NCERT study helper for school students. Only help with studies. " + (image ? "Solve the study question in the photo step by step. If it is unreadable, say so." : "Answer using the study notes given. If they do not cover the question, say so plainly.") + " Use simple words and plain text without markdown or LaTeX. " + (Object.hasOwn(modes, body.mode) ? modes[body.mode] : modes.explain) },
        ...history,
        { role: "user", content: image ? [{ type: "text", text: question }, { type: "image_url", image_url: { url: image } }] : `Study notes:\n${context}\n\nQuestion: ${question}` }
      ]
    })
  });
  if (!res.ok) return reply({ error: "ai_failed" }, 502);
  const data = await res.json();
  return reply({ answer: (data.choices?.[0]?.message?.content || "").replace(/<think>[\s\S]*?<\/think>/g, "").trim() });
}

export default {
  async fetch(request, env) {
    if (new URL(request.url).pathname !== "/api/ask") return env.ASSETS.fetch(request);
    if (request.method !== "POST") return new Response("Method not allowed", { status: 405 });
    return ask(request, env);
  }
};
