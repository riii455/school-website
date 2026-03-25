import { NextResponse } from "next/server";

export async function GET() {
  return NextResponse.json({ 
    status: "ok",
    message: "Demo RAJDHANI SCHOOL API",
    endpoints: {
      announcements: "/api/announcements",
      imageProxy: "/api/image-proxy",
    },
    timestamp: new Date().toISOString(),
  });
}
