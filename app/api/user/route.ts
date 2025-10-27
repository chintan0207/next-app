import { NextResponse, NextRequest } from "next/server";

import { connectToDatabase } from "@/lib/mongoDb";
import { User } from "@/models/User";
import { IUser } from "@/types/user.type";

export async function GET() {
  try {
    await connectToDatabase();
    const users: IUser[] = await User.find({});

    return NextResponse.json(users, { status: 200 });
  } catch (error) {
    return NextResponse.json(
      { error: "Failed to fetch users" },
      { status: 500 }
    );
  }
}

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const { username, email, password } = body;

    if (!username || !email || !password) {
      return NextResponse.json(
        { error: "Missing required fields" },
        { status: 400 }
      );
    }

    await connectToDatabase();
    const user = await User.create({ username, email, password });

    return NextResponse.json(user, { status: 201 });
  } catch (error) {
    return NextResponse.json(
      { error: "Failed to create user" },
      { status: 500 }
    );
  }
}
