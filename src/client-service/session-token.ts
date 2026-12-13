import { createHmac, timingSafeEqual } from "node:crypto";

function signature(payload: string) {
    const key = process.env.PAYLOAD_SECRET;
    if (!key) throw new Error("Missing Payload secret");
    return createHmac("sha256", key)
        .update(`csf-customer-session:${payload}`)
        .digest("base64url");
}

export type ServiceSession = { customerId: number; sessionVersion: number };

// The session version lets logout and password changes revoke issued tokens.
export function signServiceSession(
    { customerId, sessionVersion }: ServiceSession,
    expiresAt: Date,
) {
    const payload = `${customerId}.${sessionVersion}.${expiresAt.getTime()}`;
    return `${payload}.${signature(payload)}`;
}

export function readServiceSession(
    token: string | undefined,
): ServiceSession | undefined {
    const match = token?.match(
        /^(-?\d{1,10})\.(\d{1,10})\.(\d{1,15})\.([A-Za-z0-9_-]{43})$/,
    );
    if (!match) return undefined;
    const [, id, version, expiry, supplied] = match;
    if (Number(expiry) <= Date.now()) return undefined;
    if (
        !timingSafeEqual(
            Buffer.from(supplied),
            Buffer.from(signature(`${id}.${version}.${expiry}`)),
        )
    ) {
        return undefined;
    }
    return { customerId: Number(id), sessionVersion: Number(version) };
}
