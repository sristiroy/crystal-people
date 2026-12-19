
export default async function handler(req, res) {
  if (req.method !== "POST") {
    return res.status(405).json({ error: "Method not allowed" });
  }

  try {
    const apiKey = process.env.GEMINI_API_KEY;

    if (!apiKey) {
      return res.status(500).json({
        error: "Gemini API key is not configured on the server.",
      });
    }

    const {
      employeeName,
      outputQuality,
      attendance,
      teamwork,
      comment,
    } = req.body || {};

    if (
      !employeeName ||
      ![outputQuality, attendance, teamwork].every(
        (score) => Number.isInteger(score) && score >= 1 && score <= 5
      )
    ) {
      return res.status(400).json({
        error: "Invalid employee review data.",
      });
    }

    const prompt = `
You are an assistant for an employee performance management application.

Analyze this monthly review:
Employee: ${String(employeeName).slice(0, 100)}
Output Quality: ${outputQuality}/5
Attendance: ${attendance}/5
Teamwork: ${teamwork}/5
Manager Comment: ${String(comment || "No comment provided").slice(0, 1000)}

Return a concise, constructive review with these sections:
1. Strengths
2. Areas for Improvement
3. Suggested Action Plan
4. Overall Feedback

Use only the supplied information. Do not invent facts.
Keep the language professional and supportive.
This is advisory feedback, not an authoritative employment decision.
Do not recommend promotions, termination, or disciplinary action.
`;

    const response = await fetch(
      "https://generativelanguage.googleapis.com/v1beta/models/gemini-3.5-flash-lite:generateContent",
      {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          "x-goog-api-key": apiKey,
        },
        body: JSON.stringify({
          contents: [{ parts: [{ text: prompt }] }],
          generationConfig: {
            temperature: 0.4,
            maxOutputTokens: 700,
          },
        }),
      }
    );

    const data = await response.json();

    if (!response.ok) {
      console.error("Gemini API error:", data);
      return res.status(502).json({
        error: "Could not generate AI insights. Please try again.",
      });
    }

    const insights = data.candidates?.[0]?.content?.parts
      ?.map((part) => part.text || "")
      .join("\n")
      .trim();

    if (!insights) {
      return res.status(502).json({
        error: "Gemini returned an empty response.",
      });
    }

    return res.status(200).json({ insights });
  } catch (error) {
    console.error("Insights API error:", error);
    return res.status(500).json({
      error: "An unexpected error occurred while generating insights.",
    });
  }
}
