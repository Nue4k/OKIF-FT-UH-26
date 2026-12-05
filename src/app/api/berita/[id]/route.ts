import { NextRequest } from "next/server";
import { verifySessionCookie } from "@/lib/auth";
import { beritaService } from "@/services/berita.service";
import { successResponse, errorResponse } from "@/lib/api-response";
import { Berita } from "../../../../../types/models";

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
    const body: Partial<Berita> = await request.json();
    const updateData: Partial<Berita> = {};
    if (body.title !== undefined) updateData.title = body.title;
    if (body.author !== undefined) updateData.author = body.author;
    if (body.date !== undefined) updateData.date = body.date;
    if (body.description !== undefined) updateData.description = body.description;
    if (body.image !== undefined) updateData.image = body.image;
    if (body.status !== undefined) updateData.status = body.status;

    await beritaService.update(id, updateData);
    return successResponse(null, "Berita updated successfully");
  } catch (error) {
    console.error("Error updating berita:", error);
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
    await beritaService.delete(id);
    return successResponse(null, "Berita deleted successfully");
  } catch (error) {
    console.error("Error deleting berita:", error);
    return errorResponse("Internal Server Error", "INTERNAL_SERVER_ERROR", 500);
  }
}
