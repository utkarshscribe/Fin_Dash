import { NextResponse } from "next/server";

export async function GET(request: Request) {
  const { searchParams } = new URL(request.url);
  const range = parseInt(searchParams.get("range") || "7", 10);

  const out = [];
  for (let i = 1; i <= 8; i++) {
    const amount = Math.round(100 + Math.abs(Math.sin(i * range) * 200));
    const growth = Math.round(Math.cos(i + range) * 20);
    out.push({ label: `W${i}`, amount, growth });
  }

  return NextResponse.json(out);
}
