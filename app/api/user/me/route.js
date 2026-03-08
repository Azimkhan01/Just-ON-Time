import { NextResponse } from "next/server"
import jwt from "jsonwebtoken"
import prisma from "@/lib/prisma"
import { cookies } from "next/headers"

export async function GET() {
  try {
    // 1. Get token from cookie
    const cookieStore = await cookies()
    const token = cookieStore.get("token")?.value

    if (!token) {
      return NextResponse.json(
        { message: "Unauthorized", status: false },
        { status: 401 }
      )
    }

    // 2. Verify token
    let decoded
    try {
      decoded = jwt.verify(token, process.env.JWT_SECRET)
    } catch (err) {
      return NextResponse.json(
        { message: "Invalid token", status: false },
        { status: 401 }
      )
    }

    // 3. Get user from DB
    const user = await prisma.user.findUnique({
      where: { id: decoded.userId },
      select: {
        id: true,
        email: true,
        name: true,
        image: true,
      },
    })

    if (!user) {
      return NextResponse.json(
        { message: "User not found", status: false },
        { status: 404 }
      )
    }

    // 4. Return user
    return NextResponse.json({
      user,
      status: true,
    })
  } catch (error) {
    console.error(error)
    return NextResponse.json(
      { message: "Internal server error", status: false },
      { status: 500 }
    )
  }
}
