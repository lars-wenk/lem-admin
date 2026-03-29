import { NextResponse } from "next/server";
import { getHealthServices } from "@/lib/admin-service";
import { getAdminIdentity } from "@/lib/auth";

export async function GET() {
  const identity = await getAdminIdentity();

  if (!identity) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  const data = await getHealthServices();
  return NextResponse.json(data);
}
