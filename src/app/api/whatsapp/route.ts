import { type NextRequest, NextResponse } from "next/server";

// GET — Webhook Verification by Meta
export async function GET(req: NextRequest) {
  const searchParams = req.nextUrl.searchParams;
  const mode = searchParams.get("hub.mode");
  const token = searchParams.get("hub.verify_token");
  const challenge = searchParams.get("hub.challenge");

  const verifyToken = process.env.WHATSAPP_VERIFY_TOKEN;

  if (mode === "subscribe" && token === verifyToken) {
    console.log("WEBHOOK_VERIFIED");
    return new NextResponse(challenge, { status: 200 });
  }
  return NextResponse.json({ error: "Verification failed" }, { status: 403 });
}

// POST — Receive Incoming Messages
export async function POST(req: NextRequest) {
  const body = await req.json();

  // Meta sends events in a nested structure
  for (const entry of body.entry ?? []) {
    for (const change of entry.changes ?? []) {
      const value = change.value;
      
      if (value.messages) {
        for (const message of value.messages) {
          console.log("New message:", {
            from: message.from,
            text: message.text?.body,
          });
        }
      }
    }
  }

  // Always return 200 quickly so Meta knows you received it
  return NextResponse.json({ status: "ok" });
}
