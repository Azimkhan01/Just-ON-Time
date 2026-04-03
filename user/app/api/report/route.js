import { NextResponse } from "next/server";

export async function POST(req) {
  try {
    const { description } = await req.json();

    if (!description || description.length < 3) {
      return NextResponse.json(
        { error: "Description too short" },
        { status: 400 }
      );
    }

    const r = await fetch("http://localhost:11434/api/generate", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        model: "llama3.1:8b",
        prompt: `
You must respond ONLY in valid JSON.
Do NOT include markdown.
Do NOT include explanation.

Return data in this exact format:

{
  "heading": "string",
  "description": "string",
  "questions": [
    {
      "question": "string"
    }
  ]
}

you are a officer and you need to ask question that help us know more about the concern and thus we can apply the agent to them:
${description}
        `,
        format: "json", // 🔥 VERY IMPORTANT
        stream: false,
      }),
    });

    const data = await r.json();

    // Ollama returns JSON as string inside data.response
    let parsed;

    try {
      parsed = JSON.parse(data.response);
    } catch (err) {
      return NextResponse.json(
        { error: "AI returned invalid JSON" },
        { status: 500 }
      );
    }

    return NextResponse.json(parsed);
  } catch (error) {
    console.error(error);
    return NextResponse.json(
      { error: "Something went wrong" },
      { status: 500 }
    );
  }
}
