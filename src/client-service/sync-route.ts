import { createHash, timingSafeEqual } from "node:crypto";
import { loggableServiceError } from "./errors";
import { serviceNoStoreHeaders } from "./request";
import {
    InvalidSyncInput,
    parseCustomerSyncInput,
    parseRepairSyncInput,
    type SyncOperation,
    type SyncTarget,
} from "./sync-input";
import { syncCustomer, syncRepair, type SyncResult } from "./sync";

const errorStatuses = {
    INVALID_INPUT: 400,
    UNAUTHORIZED: 401,
    NOT_FOUND: 404,
    LOGIN_CONFLICT: 409,
    UNSUPPORTED_MEDIA_TYPE: 415,
    INTERNAL_ERROR: 500,
    SERVICE_UNAVAILABLE: 503,
} as const;

const syncErrorCodes = {
    "invalid-input": "INVALID_INPUT",
    "not-found": "NOT_FOUND",
    "login-conflict": "LOGIN_CONFLICT",
} as const;

function errorResponse(code: keyof typeof errorStatuses) {
    const headers =
        code === "UNAUTHORIZED"
            ? { ...serviceNoStoreHeaders, "WWW-Authenticate": "Bearer" }
            : serviceNoStoreHeaders;
    return Response.json(
        { ok: false, code },
        { status: errorStatuses[code], headers },
    );
}

function digest(value: string) {
    return createHash("sha256").update(value).digest();
}

function isAuthorizedSyncRequest(request: Request, key: string) {
    // Route Handlers receive normalized headers. Reject any combined values still visible here.
    const header = request.headers.get("authorization");
    const token = /^Bearer +([A-Za-z0-9._~+/-]+=*)$/i.exec(header ?? "")?.[1];
    return token !== undefined && timingSafeEqual(digest(token), digest(key));
}

async function readJson(request: Request): Promise<unknown> {
    try {
        return await request.json();
    } catch {
        throw new InvalidSyncInput();
    }
}

function createSyncRoute<Input>(
    resource: "customers" | "repairs",
    parse: (body: unknown, target: SyncTarget) => Input,
    save: (input: Input, operation: SyncOperation) => Promise<SyncResult>,
    getRecordId: (input: Input) => number,
) {
    async function handle(request: Request, target: SyncTarget) {
        const key = process.env.CSF_SERVICE_SYNC_KEY;
        if (!key) return errorResponse("SERVICE_UNAVAILABLE");
        if (!isAuthorizedSyncRequest(request, key)) {
            return errorResponse("UNAUTHORIZED");
        }
        if (new URL(request.url).search) {
            return errorResponse("INVALID_INPUT");
        }

        const contentType = request.headers
            .get("content-type")
            ?.split(";", 1)[0]
            .trim()
            .toLowerCase();
        if (contentType !== "application/json") {
            return errorResponse("UNSUPPORTED_MEDIA_TYPE");
        }

        try {
            const input = parse(await readJson(request), target);
            const result = await save(input, target.operation);
            if (result === "created") {
                return Response.json(
                    { ok: true },
                    {
                        status: 201,
                        headers: {
                            ...serviceNoStoreHeaders,
                            Location: `/api/service-sync/${resource}/${getRecordId(input)}`,
                        },
                    },
                );
            }
            if (result === "saved") {
                return Response.json(
                    { ok: true },
                    { headers: serviceNoStoreHeaders },
                );
            }
            return errorResponse(syncErrorCodes[result]);
        } catch (error) {
            if (error instanceof InvalidSyncInput)
                return errorResponse("INVALID_INPUT");
            console.error(
                `Service sync of ${resource} failed.`,
                loggableServiceError(error),
            );
            return errorResponse("INTERNAL_ERROR");
        }
    }

    return {
        create: (request: Request) => handle(request, { operation: "create" }),
        async update(
            request: Request,
            { params }: { params: Promise<{ id: string }> },
        ) {
            const { id } = await params;
            return handle(request, { operation: "update", pathId: id });
        },
    };
}

export const customerSyncRoute = createSyncRoute(
    "customers",
    parseCustomerSyncInput,
    syncCustomer,
    (customer) => customer.customerId,
);
export const repairSyncRoute = createSyncRoute(
    "repairs",
    parseRepairSyncInput,
    syncRepair,
    (repair) => repair.repairId,
);

export function serviceSyncMethods(method: "POST" | "PATCH") {
    const headers = { ...serviceNoStoreHeaders, Allow: `${method}, OPTIONS` };
    const optionsHeaders =
        method === "PATCH"
            ? { ...headers, "Accept-Patch": "application/json" }
            : headers;
    return {
        reject: () => new Response(null, { status: 405, headers }),
        options: () =>
            new Response(null, { status: 204, headers: optionsHeaders }),
    };
}
