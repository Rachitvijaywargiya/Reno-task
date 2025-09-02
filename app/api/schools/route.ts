import { NextResponse } from "next/server";
import { connectDB } from "../db";

export async function POST(req: Request) {
  try {
    const body = await req.json();
    const { name, address, city, state, contact, image, email_id } = body;

    const db = await connectDB();
    await db.execute(
      "INSERT INTO schools (name, address, city, state, contact, image, email_id) VALUES (?, ?, ?, ?, ?, ?, ?)",
      [name, address, city, state, contact, image, email_id]
    );

    return NextResponse.json({ message: "School added successfully" });
  } catch (error) {
    return NextResponse.json({ error: "Failed to add school" }, { status: 500 });
  }
}

export async function GET() {
  try {
    const db = await connectDB();
    const [rows] = await db.execute("SELECT * FROM schools");
    return NextResponse.json(rows);
  } catch (error) {
    return NextResponse.json({ error: "Failed to fetch schools" }, { status: 500 });
  }
}
