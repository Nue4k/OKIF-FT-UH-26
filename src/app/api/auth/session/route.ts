import { NextRequest, NextResponse } from "next/server";
import { createSessionCookie, verifySessionCookie } from "@/lib/auth";
import { adminAuth } from "@/lib/firebase-admin";

export async function GET() {
  try {
    const session = await verifySessionCookie();
    if (!session) {
      return NextResponse.json({ authenticated: false }, { status: 401 });
    }
    return NextResponse.json({
      authenticated: true,
      user: {
        uid: session.uid,
        email: session.email || null,
      },
    });
  } catch (error) {
    console.error("Session verification error:", error);
    return NextResponse.json({ authenticated: false }, { status: 401 });
  }
}

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const idToken = body.idToken;

    if (!idToken) {
      return NextResponse.json({ error: "idToken is required" }, { status: 400 });
    }
    
    const decodedToken = await adminAuth.verifyIdToken(idToken);

    // Validasi otorisasi admin:
    // Jika ADMIN_EMAILS didefinisikan di .env, hanya email yang terdaftar (atau ber-claim admin) yang diizinkan.
    const adminEmailsEnv = process.env.ADMIN_EMAILS;
    if (adminEmailsEnv) {
      const allowedEmails = adminEmailsEnv
        .split(",")
        .map((email) => email.trim().toLowerCase())
        .filter(Boolean);

      const userEmail = decodedToken.email?.toLowerCase();
      const isAdminClaim = decodedToken.admin === true;

      if (!isAdminClaim && (!userEmail || !allowedEmails.includes(userEmail))) {
        console.warn(`Unauthorized admin login attempt: ${userEmail || decodedToken.uid}`);
        return NextResponse.json(
          { error: "Akun ini tidak memiliki izin akses sebagai administrator." },
          { status: 403 }
        );
      }
    }

    const success = await createSessionCookie(idToken);

    if (success) {
      return NextResponse.json({ status: "success", message: "Session created successfully" });
    } else {
      return NextResponse.json({ error: "Failed to create session" }, { status: 401 });
    }
  } catch (error) {
    console.error("Session API Error:", error);
    return NextResponse.json({ error: "Internal Server Error" }, { status: 500 });
  }
}
