import { adminAuth } from "./firebase-admin";
import { cookies } from "next/headers";

/**
 * Checks whether the decoded Firebase token belongs to an authorized admin.
 */
export function isAllowedAdmin(decodedToken: {
  email?: string;
  admin?: unknown;
  uid?: string;
}): boolean {
  const adminEmailsEnv = process.env.ADMIN_EMAILS;
  if (!adminEmailsEnv) {
    if (process.env.NODE_ENV === "production") {
      console.warn("ADMIN_EMAILS is not set; allowing any Firebase Auth user.");
    }
    return true;
  }

  const allowedEmails = adminEmailsEnv
    .split(",")
    .map((email) => email.trim().toLowerCase())
    .filter(Boolean);

  if (allowedEmails.length === 0) return true;

  const userEmail = decodedToken.email?.toLowerCase();
  return decodedToken.admin === true || (!!userEmail && allowedEmails.includes(userEmail));
}

/**
 * Verifies the Firebase session cookie.
 * @returns The decoded ID token if valid, otherwise null.
 */
export async function verifySessionCookie() {
  const cookieStore = await cookies();
  const sessionCookie = cookieStore.get("session")?.value;

  if (!sessionCookie) {
    return null;
  }

  try {
    const decodedClaims = await adminAuth.verifySessionCookie(sessionCookie, true);
    if (!isAllowedAdmin(decodedClaims)) {
      return null;
    }

    return decodedClaims;
  } catch (error) {
    console.error("Error verifying session cookie:", error);
    return null;
  }
}

/**
 * Creates a session cookie from an ID token.
 */
export async function createSessionCookie(idToken: string) {
  // Set session expiration to 5 days.
  const expiresIn = 60 * 60 * 24 * 5 * 1000;

  try {
    const sessionCookie = await adminAuth.createSessionCookie(idToken, {
      expiresIn,
    });
    
    const cookieStore = await cookies();
    cookieStore.set("session", sessionCookie, {
      maxAge: expiresIn / 1000, // maxAge in seconds
      httpOnly: true,
      secure: process.env.NODE_ENV === "production",
      path: "/",
      sameSite: "lax",
    });

    return true;
  } catch (error) {
    console.error("Error creating session cookie:", error);
    return false;
  }
}

/**
 * Deletes the session cookie.
 */
export async function deleteSessionCookie() {
  const cookieStore = await cookies();
  cookieStore.delete("session");
}
