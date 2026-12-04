import { NextResponse } from 'next/server';

const hits = new Map<string, number[]>();

export async function POST(request: Request) {
  const key = process.env.RETELL_API_KEY;
  const agent = process.env.RETELL_AGENT_ID;

  if (!key || !agent) {
    return NextResponse.json({ error: "The demo isn't configured yet." }, { status: 500 });
  }

  const ip = request.headers.get('x-forwarded-for')?.split(',')[0].trim() || 'unknown';
  const now = Date.now();
  const recent = (hits.get(ip) || []).filter((time) => now - time < 3600_000);

  if (recent.length >= 6) {
    return NextResponse.json(
      { error: 'Demo limit reached. Please try again in an hour or book a call.' },
      { status: 429 },
    );
  }

  hits.set(ip, [...recent, now]);

  try {
    const response = await fetch('https://api.retellai.com/v3/create-web-call', {
      method: 'POST',
      headers: {
        Authorization: `Bearer ${key}`,
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({ agent_id: agent }),
    });
    const data = await response.json();

    if (!response.ok) {
      return NextResponse.json({ error: "Couldn't start the demo call." }, { status: 502 });
    }

    return NextResponse.json({
      call_id: data.call_id,
      access_token: data.access_token,
      transport: data.transport,
      ice_servers: data.ice_servers,
    });
  } catch {
    return NextResponse.json({ error: "Couldn't reach the voice service." }, { status: 502 });
  }
}
