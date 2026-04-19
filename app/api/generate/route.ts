import { NextRequest, NextResponse } from 'next/server';

const SYSTEM_PROMPT = `You are an AI Dependency Update & Breaking Change Detector. Analyze package.json files and version specifications to:
1. Identify available updates for all dependencies
2. Detect breaking changes between versions
3. Suggest safe migration paths
4. Highlight deprecated packages
5. Provide npm/yarn install commands

Respond with structured markdown including:
- Current vs. latest versions table
- Breaking changes list (if any)
- Migration steps
- Safe update order`;

export async function POST(req: NextRequest) {
  try {
    const { prompt } = await req.json();
    const apiKey = process.env.OPENAI_API_KEY;

    if (!apiKey) {
      return NextResponse.json({ error: 'API key not configured' }, { status: 500 });
    }

    const res = await fetch('https://api.deepseek.com/v1/chat/completions', {
      method: 'POST',
      headers: {
        'Authorization': `Bearer ${apiKey}`,
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        model: 'deepseek-chat',
        messages: [
          { role: 'system', content: SYSTEM_PROMPT },
          { role: 'user', content: prompt }
        ],
        temperature: 0.3,
        max_tokens: 2000,
      }),
    });

    if (!res.ok) {
      const err = await res.text();
      return NextResponse.json({ error: err }, { status: res.status });
    }

    const data = await res.json();
    return NextResponse.json({ result: data.choices[0].message.content });
  } catch (e: any) {
    return NextResponse.json({ error: e.message }, { status: 500 });
  }
}
