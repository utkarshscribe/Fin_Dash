import { NextResponse } from "next/server";

export async function GET(request: Request) {
  const { searchParams } = new URL(request.url);
  const range = parseInt(searchParams.get("range") || "7", 10);

  const baseAUM = 12_540_000_00; // sample
  const baseSIP = 34_500_000;

  const aumMom = (range % 2 === 0 ? 1 : -1) * (5 + (range % 3));
  const sipMom = (range % 2 === 1 ? 1 : -1) * (3 + (range % 4));

  return NextResponse.json({
    aum: { value: baseAUM + range * 1_000_000, mom: aumMom },
    sip: { value: baseSIP + range * 200_000, mom: sipMom },
    stats: {
      purchases: 420 + range,
      redemptions: 210 - (range % 50),
      rejectedTxns: 12 + (range % 7),
      sipRejections: 6 + (range % 5),
      newSip: 58 + (range % 20)
    }
  });
}
