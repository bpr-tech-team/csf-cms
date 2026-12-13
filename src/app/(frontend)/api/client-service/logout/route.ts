import { NextResponse, type NextRequest } from "next/server";
import { loggableServiceError } from "@/client-service/errors";
import { serviceLoginPath } from "@/client-service/paths";
import { revokeServiceSessions } from "@/client-service/revocation";
import {
    rejectInvalidServiceOrigin,
    serviceNoStoreHeaders,
} from "@/client-service/request";
import {
    serviceSessionCookie,
    serviceSessionOptions,
} from "@/client-service/session";

export async function POST(request: NextRequest) {
    const forbidden = rejectInvalidServiceOrigin(request);
    if (forbidden) return forbidden;

    try {
        await revokeServiceSessions(
            request.cookies.get(serviceSessionCookie)?.value,
        );
    } catch (error) {
        // Still clear the cookie: the visitor asked to sign out.
        console.error(
            "Customer sessions could not be revoked on logout.",
            loggableServiceError(error),
        );
    }

    const response = new NextResponse(null, {
        status: 303,
        headers: { ...serviceNoStoreHeaders, Location: serviceLoginPath },
    });
    response.cookies.set(serviceSessionCookie, "", {
        ...serviceSessionOptions,
        maxAge: 0,
    });
    return response;
}
