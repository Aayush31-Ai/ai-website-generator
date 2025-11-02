import { db } from "@/config/db";
import { chatTable, frameTable, projectTable } from "@/config/schema";
import { currentUser } from "@clerk/nextjs/server";
import { NextRequest, NextResponse } from "next/server";

export async function POST(req: NextRequest) {
  try {
    const user = await currentUser();

    // require an authenticated user with an email
    const userEmail = user?.primaryEmailAddress?.emailAddress;
    if (!userEmail) {
      return NextResponse.json({ error: "Unauthenticated: missing user email" }, { status: 401 });
    }

    const body = await req.json();
    const { projectId, frameId, chatMessage } = body ?? {};

    if (!projectId || !frameId || chatMessage === undefined) {
      return NextResponse.json({ error: "Missing required fields: projectId, frameId or chatMessage" }, { status: 400 });
    }

    // Ensure values are the expected types/formats before inserting
    const projectResult = await db.insert(projectTable).values({
      projectId: String(projectId),
      userId: userEmail,
    });

    const frameResult = await db.insert(frameTable).values({
      frameId: String(frameId),
      projectId: String(projectId),
    });

    // chatTable.chatMessage is defined as json() in schema; wrap string payloads
    const chatPayload = typeof chatMessage === "string" ? { text: chatMessage } : chatMessage;

    const chatResult = await db.insert(chatTable).values({
      chatMessage: chatPayload,
      projectId: String(projectId),
      userId: userEmail,
      frameId: String(frameId),
    });

    return NextResponse.json({ projectResult, frameResult, chatResult }, { status: 201 });
  } catch (error: any) {
    console.error("DB Insert Error:", error);
    return NextResponse.json({ error: error?.message ?? String(error) }, { status: 500 });
  }
}
