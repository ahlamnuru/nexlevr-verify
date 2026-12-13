import { NextRequest, NextResponse } from "next/server";
import certificates from "@/data/certificates.json";
import { normalizeId } from "@/lib/verify";

export async function GET(request: NextRequest) {
  const raw = request.nextUrl.searchParams.get("id") ?? "";
  const id = normalizeId(raw);

  if (!id) {
    return NextResponse.json(
      { valid: false, error: "Enter a valid certificate ID, like NXL-0001." },
      { status: 400 },
    );
  }

  const cert = certificates.find((c) => c.id === id);

  if (!cert) {
    return NextResponse.json(
      { valid: false, error: "No certificate found for this ID." },
      { status: 404 },
    );
  }

  return NextResponse.json(
    { valid: true, certificate: cert },
    { headers: { "Cache-Control": "no-store" } },
  );
}
