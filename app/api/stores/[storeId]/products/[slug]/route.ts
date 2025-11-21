import { NextRequest, NextResponse } from "next/server";
import { apiClient } from "@/lib/api/api-client";
export const dynamic = "force-dynamic";

export async function GET(
  request: NextRequest,
  { params }: { params: { storeId: string; slug: string } }
) {
  try {
    const { slug } = params;

    const response = await apiClient.get(`/api/v1/products/${slug}?storeId=${params.storeId}`, {
      requireAuth: false,
    });

    return NextResponse.json(response);
  } catch (error) {
    console.error("Product detail API error:", error);
    return NextResponse.json(
      { success: false, message: "Failed to fetch product" },
      { status: 500 }
    );
  }
}
