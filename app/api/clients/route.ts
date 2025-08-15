import { NextResponse } from "next/server";

export async function GET(request: Request) {
  const { searchParams } = new URL(request.url);
  const range = parseInt(searchParams.get("range") || "7", 10);

  const pts = 12;
  const data = Array.from({ length: pts }, (_, i) => ({
    x: Math.round(20 + Math.abs(Math.sin((i + 1) * range) * 100)),
    y: Math.round(10 + Math.abs(Math.cos((i + 1) * range) * 80)),
    z: Math.round(8 + (i * 3) + (range % 10))
  }));

  return NextResponse.json(data);
}
