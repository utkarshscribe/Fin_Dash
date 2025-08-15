import { NextResponse } from "next/server";

export async function GET(request: Request) {
  const { searchParams } = new URL(request.url);
  const range = parseInt(searchParams.get("range") || "7", 10);

  const out = [];
  for (let i = 1; i <= 12; i++) {
    const base = i * 10 + (range % 7);
    out.push({
      label: `M${i}`,
      purchases: Math.round(base + Math.abs(Math.sin(i + range) * 20)),
      redemptions: Math.round(base / 2 + Math.abs(Math.cos(i + range) * 15)),
      newSIP: Math.round(base / 3 + Math.abs(Math.sin(i * 1.3 + range) * 10))
    });
  }

  return NextResponse.json(out);
}
