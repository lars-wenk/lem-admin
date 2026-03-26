import { NextResponse } from "next/server";
import { getOrganizations } from "@/lib/admin-service";

export async function GET() {
  const data = await getOrganizations();
  return NextResponse.json(data);
}
