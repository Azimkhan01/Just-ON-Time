import { NextResponse } from "next/server";
import ollama from "ollama";

export async function POST(req) {
  try {
    const { prompt } = await req.json();

    const response = await ollama.chat({
      model: "llama3.1:8b",
      format: "json", // 🔥 force JSON mode
      messages: [
        {
          role: "system",
          content: `
You are a professional email writer.

Return ONLY valid JSON.

JSON format:
{
  "subject": "short professional subject",
  "body": "full email body in HTML with <p> tags"
}

Rules:
- Make it atleast 3 para all the point shoud be covered and let the person edit the required area jsut add it
- Subject must be clear and short
- Body must be professional
- Use <p> for paragraphs
- No extra text outside JSON
- No outer topic related inforamtion need just sitck to user concern and his topic
`,
        },
        {
          role: "user",
          content: prompt,
        },
      ],
    });

    const json = JSON.parse(response.message.content);

    return NextResponse.json(json);
  } catch (err) {
    console.error(err);
    return NextResponse.json({ error: "AI failed" }, { status: 500 });
  }
}
