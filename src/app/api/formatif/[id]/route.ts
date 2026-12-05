import { NextRequest } from "next/server";
import { verifySessionCookie } from "@/lib/auth";
import { formatifService } from "@/services/formatif.service";
import { successResponse, errorResponse } from "@/lib/api-response";
import { Formatif } from "../../../../../types/models";

export async function PUT(
  request: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  const { id } = await params;
  const session = await verifySessionCookie();
  if (!session) {
    return errorResponse("Unauthorized", "UNAUTHORIZED", 401);
  }

  try {
    const body: Partial<Formatif> = await request.json();
    const updateData: Partial<Formatif> = {};
    if (body.title !== undefined) updateData.title = body.title;
    if (body.speaker !== undefined) updateData.speaker = body.speaker;
    if (body.date !== undefined) updateData.date = body.date;
    if (body.description !== undefined) updateData.description = body.description;
    if (body.image !== undefined) updateData.image = body.image;
    if (body.contentImage !== undefined) updateData.contentImage = body.contentImage;
    if (body.status !== undefined) updateData.status = body.status;

    await formatifService.update(id, updateData);
    return successResponse(null, "Formatif updated successfully");
  } catch (error) {
    console.error("Error updating formatif:", error);
    return errorResponse("Internal Server Error", "INTERNAL_SERVER_ERROR", 500);
  }
}

export async function DELETE(
  request: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  const { id } = await params;
  const session = await verifySessionCookie();
  if (!session) {
    return errorResponse("Unauthorized", "UNAUTHORIZED", 401);
  }

  try {
    await formatifService.delete(id);
    return successResponse(null, "Formatif deleted successfully");
  } catch (error) {
    console.error("Error deleting formatif:", error);
    return errorResponse("Internal Server Error", "INTERNAL_SERVER_ERROR", 500);
  }
}
