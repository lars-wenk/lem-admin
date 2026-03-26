import { NextResponse } from "next/server";
import { getHealthServices } from "@/lib/admin-service";

export async function GET() {
  const data = await getHealthServices();
  return NextResponse.json(data);
}
