import { NextResponse } from "next/server";
import { verifiedStudent } from "@/lib/server/student";

export async function GET() {
  const email = await verifiedStudent();
  return NextResponse.json({ verified: !!email, email });
}
