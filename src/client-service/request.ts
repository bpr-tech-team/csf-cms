export const serviceNoStoreHeaders = { "Cache-Control": "no-store" };

export function isSameOriginServiceRequest(request: Request) {
    if (request.headers.get("sec-fetch-site") === "cross-site") return false;
    const origin = request.headers.get("origin");
    if (!origin) return true;

    const url = new URL(request.url);
    // Next can normalize the hostname in Request.url, particularly on localhost.
    return (
        origin === `${url.protocol}//${request.headers.get("host") || url.host}`
    );
}

export function rejectInvalidServiceOrigin(request: Request) {
    if (isSameOriginServiceRequest(request)) return;
    return Response.json(
        { code: "FORBIDDEN" },
        { status: 403, headers: serviceNoStoreHeaders },
    );
}
