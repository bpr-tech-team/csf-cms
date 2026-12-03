import { signServiceSession } from "./session-token";

export const serviceSessionCookie = "csf-service-session";
export const serviceSessionOptions = {
    httpOnly: true,
    sameSite: "lax",
    secure: process.env.NODE_ENV === "production",
    path: "/",
} as const;

const sessionLifetime = 8 * 60 * 60 * 1000;

export function createServiceSession(customerId: number) {
    const expiresAt = new Date(Date.now() + sessionLifetime);
    return {
        token: signServiceSession(customerId, expiresAt),
        expiresAt,
    };
}
