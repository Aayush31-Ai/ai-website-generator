import { db } from "@/config/db";
import { chatTable, frameTable } from "@/config/schema";
import { eq, and } from "drizzle-orm";
import { NextRequest, NextResponse } from "next/server";

export async function GET(req: NextRequest) {
  const { searchParams } = new URL(req.url);
  const frameId = searchParams.get("frameId");
  const projectId = searchParams.get("projectId");

  // ✅ Validate input
  if (!frameId || !projectId) {
    return NextResponse.json(
      { error: "Missing frameId or projectId" },
      { status: 400 }
    );
  }

  try {
    // ✅ Run both queries in parallel
    const [frameResult, chatResult] = await Promise.all([
      db
        .select()
        .from(frameTable)
        .where(
          and(
            eq(frameTable.frameId, frameId),
            eq(frameTable.projectId, projectId)
          )
        ),

      db
        .select()
        .from(chatTable)
        .where(eq(chatTable.frameId, frameId)),
    ]);

    // ✅ Return combined result
    return NextResponse.json({ ...frameResult[0], chatMessage: chatResult[0].chatMessage }, { status: 200 });
  } catch (error) {
    console.error("❌ Error in backend:", error);
    return NextResponse.json(
      { error: "Internal Server Error", details: String(error) },
      { status: 500 }
    );
  }
}
