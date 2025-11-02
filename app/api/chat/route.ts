import { db } from "@/config/db";
import { chatTable } from "@/config/schema";
import { eq } from "drizzle-orm";
import { NextRequest, NextResponse } from "next/server";

export async function PUT(req: NextRequest) {
  try {
    // ✅ Parse JSON body correctly
    const { message, frameId } = await req.json();

    if (!message || !frameId) {
      return NextResponse.json(
        { error: "Missing message or frameId" },
        { status: 400 }
      );
    }

    // ✅ Update chatTable safely
    const result = await db
      .update(chatTable)
      .set({ chatMessage: message })
      .where(eq(chatTable.frameId, frameId));

    return NextResponse.json({ message: "Chat updated successfully", result });
  } catch (error) {
    console.error("Error in update:", error);
    return NextResponse.json(
      { error: "Internal server error", details: String(error) },
      { status: 500 }
    );
  }
}
