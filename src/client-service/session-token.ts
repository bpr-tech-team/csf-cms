import { createHmac, timingSafeEqual } from "node:crypto";

function signature(payload: string) {
    const key = process.env.PAYLOAD_SECRET;
    if (!key) throw new Error("Missing Payload secret");
    return createHmac("sha256", key)
        .update(`csf-customer-session:${payload}`)
        .digest("base64url");
}

export function signServiceSession(customerId: number, expiresAt: Date) {
    const payload = `${customerId}.${expiresAt.getTime()}`;
    return `${payload}.${signature(payload)}`;
}

export function serviceSessionCustomerId(token: string | undefined) {
    const match = token?.match(
        /^(-?\d{1,10})\.(\d{1,15})\.([A-Za-z0-9_-]{43})$/,
    );
    if (!match) return undefined;
    const [, id, expiry, supplied] = match;
    if (Number(expiry) <= Date.now()) return undefined;
    if (
        !timingSafeEqual(
            Buffer.from(supplied),
            Buffer.from(signature(`${id}.${expiry}`)),
        )
    ) {
        return undefined;
    }
    return Number(id);
}
