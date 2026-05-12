import { NextRequest, NextResponse } from "next/server";

export async function POST(req: NextRequest) {
  const { email, city } = await req.json();

  if (!email || !email.includes("@")) {
    return NextResponse.json({ error: "Invalid email" }, { status: 400 });
  }

  const apiKey = process.env.AIRTABLE_API_KEY;
  const baseId = process.env.AIRTABLE_BASE_ID;
  const tableName = process.env.AIRTABLE_TABLE_NAME ?? "Waitlist";

  if (!apiKey || !baseId) {
    console.error("Airtable env vars missing");
    return NextResponse.json({ error: "Server configuration error" }, { status: 500 });
  }

  const res = await fetch(`https://api.airtable.com/v0/${baseId}/${encodeURIComponent(tableName)}`, {
    method: "POST",
    headers: {
      Authorization: `Bearer ${apiKey}`,
      "Content-Type": "application/json",
    },
    body: JSON.stringify({
      fields: {
        Email: email,
        City: city ?? "",
        "Signed Up": new Date().toISOString(),
        Source: "Landing Page",
      },
    }),
  });

  if (!res.ok) {
    const body = await res.text();
    console.error("Airtable error:", body);
    return NextResponse.json({ error: "Failed to save" }, { status: 500 });
  }

  return NextResponse.json({ ok: true });
}
