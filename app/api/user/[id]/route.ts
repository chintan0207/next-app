import { NextResponse, NextRequest } from "next/server";

import { connectToDatabase } from "@/lib/mongoDb";
import { User } from "@/models/User";
import { IUser } from "@/types/user.type";

export async function GET(
  request: NextRequest,
  { params }: { params: { id: string } }
) {
  try {
    const { id } = await params;
    console.log("id", id);
    await connectToDatabase();
    const user: IUser | null = await User.findById(id);

    if (!user) {
      return NextResponse.json({ error: "User not found" }, { status: 404 });
    }

    return NextResponse.json(user, { status: 200 });
  } catch (error) {
    return NextResponse.json(
      { error: "Failed to fetch user" },
      { status: 500 }
    );
  }
}
