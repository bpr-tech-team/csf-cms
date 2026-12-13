import { NextResponse, type NextRequest } from "next/server";
import { signInServiceCustomer } from "@/client-service/authentication";
import { loggableServiceError } from "@/client-service/errors";
import { serviceOrdersPath } from "@/client-service/paths";
import {
    rejectInvalidServiceOrigin,
    serviceNoStoreHeaders,
} from "@/client-service/request";
import {
    serviceSessionCookie,
    serviceSessionOptions,
} from "@/client-service/session";

async function readCredentials(request: Request, json: boolean) {
    let input: { login?: unknown; password?: unknown } | null;
    try {
        if (json) {
            input = await request.json();
        } else {
            const form = await request.formData();
            input = {
                login: form.get("login"),
                password: form.get("password"),
            };
        }
    } catch {
        return null;
    }

    const { login, password } = input ?? {};
    const username = typeof login === "string" ? login.trim() : "";
    if (
        !username ||
        username.includes("\0") ||
        typeof password !== "string" ||
        !password
    ) {
        return null;
    }
    return { login: username, password };
}

function loginError(code: string, status: number) {
    return NextResponse.json(
        { code },
        { status, headers: serviceNoStoreHeaders },
    );
}

export async function POST(request: NextRequest) {
    const forbidden = rejectInvalidServiceOrigin(request);
    if (forbidden) return forbidden;

    const json =
        request.headers.get("content-type")?.split(";")[0] ===
        "application/json";
    const credentials = await readCredentials(request, json);
    if (!credentials) return loginError("INVALID_INPUT", 400);

    try {
        const result = await signInServiceCustomer(
            credentials.login,
            credentials.password,
        );
        if (!result) return loginError("INVALID_CREDENTIALS", 401);

        const response = json
            ? NextResponse.json(
                  { ok: true },
                  { headers: serviceNoStoreHeaders },
              )
            : new NextResponse(null, {
                  status: 303,
                  headers: {
                      ...serviceNoStoreHeaders,
                      Location: serviceOrdersPath,
                  },
              });
        response.cookies.set(serviceSessionCookie, result.token, {
            ...serviceSessionOptions,
            expires: result.expiresAt,
        });
        return response;
    } catch (error) {
        console.error("Customer sign-in failed.", loggableServiceError(error));
        return loginError("SERVICE_UNAVAILABLE", 503);
    }
}
