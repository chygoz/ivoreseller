import { NextRequest, NextResponse } from "next/server";
import { apiClient } from "@/lib/api/api-client";
export const dynamic = "force-dynamic";

export async function GET(
  request: NextRequest,
  { params }: { params: { id: string } }
) {
  try {
    const id = params.id;

    const response = await apiClient.seller.get(`/api/v1/products/${id}`);

    return NextResponse.json(response);
  } catch (error) {
    console.error(`Error fetching product ${params.id}:`, error);
    return NextResponse.json(
      { error: "Failed to fetch product" },
      { status: 500 }
    );
  }
}

export async function DELETE(
  request: NextRequest,
  { params }: { params: { id: string } }
) {
  try {
    const id = params.id;

    const response = await apiClient.seller.delete(`/api/v1/products/${id}`, {
      requireBusiness: true,
    });

    return NextResponse.json(response);
  } catch (error) {
    console.error(`Error deleting product ${params.id}:`, error);
    return NextResponse.json(
      { error: "Failed to delete product" },
      { status: 500 }
    );
  }
}
