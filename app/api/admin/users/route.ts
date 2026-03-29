import { NextResponse } from "next/server";
import { getUsers } from "@/lib/admin-service";
import { getAdminIdentity } from "@/lib/auth";

export async function GET() {
  const identity = await getAdminIdentity();

  if (!identity) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  const data = await getUsers();
  return NextResponse.json(data);
}
