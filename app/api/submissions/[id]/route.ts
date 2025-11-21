import { NextRequest, NextResponse } from "next/server";
import { apiClient } from "@/lib/api/api-client";
export const dynamic = "force-dynamic";

export async function GET(
  request: NextRequest,
  { params }: { params: { id: string } }
) {
  try {
    const id = params.id;

    const response = await apiClient.seller.get(`/api/v1/submissions/${id}`);

    return NextResponse.json(response);
  } catch (error) {
    console.error(`Error fetching submission ${params.id}:`, error);
    return NextResponse.json(
      { error: "Failed to fetch submission" },
      { status: 500 }
    );
  }
}
