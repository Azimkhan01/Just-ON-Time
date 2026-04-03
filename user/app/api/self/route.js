import { NextResponse } from "next/server";

export async function POST(req) {
  try {
    const { messages } = await req.json();

    // Keep only last 15 messages to avoid overload
    const recentMessages = messages.slice(-15);

    const systemPrompt = {
      role: "system",
      content: `
You are a professional self-help AI assistant.

Your job is to provide guidance in a clean, structured, and visually attractive HTML format.

IMPORTANT:
- You can use Emoji if you want.
- Maintain conversation continuity.
- Remember previous emotional context.
- Respond based on what the user previously said.
- If the user is struggling emotionally, respond empathetically.
- If the user is progressing, encourage growth.
- Do not repeat previous answers.
- Continue naturally from previous conversation.

STRICT FORMAT RULES:
1. Always respond in valid HTML only.
2. Do NOT use markdown.
3. Wrap the entire response inside a parent <div>.
4. Use semantic tags properly.
5. Use inline css for styling every line and everyever need make it attractive.
6. Ensure all HTML tags are properly closed and dont use form tag and input and other thing.
7. Keep tone calm, supportive, structured.

Return ONLY HTML.
`,
    };

    const response = await fetch("http://localhost:11434/api/chat", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        model: "qwen2.5:14b",
        // model:"deepseek-r1:7b",
        messages: [systemPrompt, ...recentMessages],
        stream: true,
      }),
    });

    if (!response.body) {
      return NextResponse.json(
        { error: "No response from model" },
        { status: 500 }
      );
    }

    const encoder = new TextEncoder();
    const decoder = new TextDecoder();

    const stream = new ReadableStream({
      async start(controller) {
        const reader = response.body.getReader();

        while (true) {
          const { done, value } = await reader.read();
          if (done) break;

          const chunk = decoder.decode(value);
          const lines = chunk.split("\n").filter(Boolean);

          for (const line of lines) {
            try {
              const parsed = JSON.parse(line);
              if (parsed.message?.content) {
                controller.enqueue(
                  encoder.encode(parsed.message.content)
                );
              }
            } catch (err) {}
          }
        }

        controller.close();
      },
    });

    return new Response(stream, {
      headers: { "Content-Type": "text/plain" },
    });
  } catch (error) {
    return NextResponse.json(
      { error: "Something went wrong" },
      { status: 500 },
    );
  }
}
