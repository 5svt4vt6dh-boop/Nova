const ALLOWED_ORIGIN = "https://5svt4vt6dh-boop.github.io";

export default {
  async fetch(request, env) {
    const origin = request.headers.get("Origin") || "";
    const cors = {
      "Access-Control-Allow-Origin": ALLOWED_ORIGIN,
      "Access-Control-Allow-Methods": "POST, OPTIONS",
      "Access-Control-Allow-Headers": "Content-Type",
      "Vary": "Origin"
    };

    if (request.method === "OPTIONS") {
      return new Response(null, { status: 204, headers: cors });
    }
    if (origin !== ALLOWED_ORIGIN) {
      return Response.json({ error: "Origin not allowed" }, { status: 403 });
    }
    if (request.method !== "POST") {
      return Response.json({ error: "Use POST" }, { status: 405, headers: cors });
    }
    if (!env.GEMINI_API_KEY) {
      return Response.json({ error: "Server API key is not configured" }, { status: 500, headers: cors });
    }

    try {
      const body = await request.json();
      if (!Array.isArray(body.messages) || body.messages.length === 0) {
        return Response.json({ error: "messages is required" }, { status: 400, headers: cors });
      }

      const contents = body.messages
        .filter(m => m && (m.role === "user" || m.role === "nova" || m.role === "model") && typeof m.text === "string")
        .slice(-20)
        .map(m => ({ role: m.role === "user" ? "user" : "model", parts: [{ text: m.text.slice(0, 6000) }] }));

      if (!contents.length || contents[contents.length - 1].role !== "user") {
        return Response.json({ error: "A user message is required" }, { status: 400, headers: cors });
      }

      const response = await fetch(
        "https://generativelanguage.googleapis.com/v1beta/models/gemini-2.5-flash:generateContent",
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
            "x-goog-api-key": env.GEMINI_API_KEY
          },
          body: JSON.stringify({
            systemInstruction: {
              parts: [{ text: "Sen Nova'sın. Türkçe konuş. Sıcak, açık, dürüst ve dengeli cevap ver. Bilmediğin şeyi uydurma. Kullanıcıya adım adım yardımcı ol." }]
            },
            contents,
            generationConfig: { temperature: 0.7, maxOutputTokens: 1200 }
          })
        }
      );

      const data = await response.json();
      if (!response.ok) {
        return Response.json({ error: "Gemini API request failed", details: data.error?.message || "Unknown API error" }, { status: 502, headers: cors });
      }

      const answer = data.candidates?.[0]?.content?.parts
        ?.map(part => part.text || "")
        .join("")
        .trim();

      if (!answer) {
        return Response.json({ error: "No text response was returned" }, { status: 502, headers: cors });
      }

      return Response.json({ reply: answer }, { headers: { ...cors, "Cache-Control": "no-store" } });
    } catch (error) {
      return Response.json({
        error: "Worker processing failed",
        details: error instanceof Error ? error.message : "Unknown server error"
      }, { status: 500, headers: { ...cors, "Cache-Control": "no-store" } });
    }
  }
};
// Cloudflare build trigger: 2026-12-31
