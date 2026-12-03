import { NextResponse, type NextRequest } from "next/server";
import { serviceLoginPath } from "@/client-service/paths";
import {
    rejectInvalidServiceOrigin,
    serviceNoStoreHeaders,
} from "@/client-service/request";
import {
    serviceSessionCookie,
    serviceSessionOptions,
} from "@/client-service/session";

export function POST(request: NextRequest) {
    const forbidden = rejectInvalidServiceOrigin(request);
    if (forbidden) return forbidden;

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
