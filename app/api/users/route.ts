import { db } from "@/config/db";
import { usersTable } from "@/config/schema";
import { currentUser } from "@clerk/nextjs/server";
import { eq } from "drizzle-orm";
import { NextRequest } from "next/server";
import { NextResponse } from "next/server";

export async function POST(req: NextRequest) {
  const user = await currentUser();

  //  if user already exist
  const existingUser = await db
    .select()
    .from(usersTable)
    // @ts-ignore
    .where(eq(usersTable.email, user?.primaryEmailAddress?.emailAddress));

  // if not then insert to db
  if (!existingUser.length) {
    const data = {
      name: user?.fullName ?? "NA",
      email: user?.primaryEmailAddress?.emailAddress ?? "",
    };
    await db.insert(usersTable).values({
      ...data,
    });

    return NextResponse.json({ user: data });
  }
  return NextResponse.json({ user: existingUser[0] });
}
