import { createHash, timingSafeEqual } from "node:crypto";
import { serviceNoStoreHeaders } from "./request";
import {
    InvalidSyncInput,
    parseCustomerSyncInput,
    parseRepairSyncInput,
} from "./sync-input";
import {
    syncCustomer,
    syncRepair,
    type SyncOperation,
    type SyncResult,
} from "./sync";

const syncStatus: Record<SyncResult, number> = {
    saved: 200,
    "invalid-input": 400,
    "login-conflict": 409,
};

function syncResponse(status: number) {
    return Response.json(
        { ok: status === 200 },
        { status, headers: serviceNoStoreHeaders },
    );
}

function digest(value: string) {
    return createHash("sha256").update(value).digest();
}

export function serviceSyncRoute(
    entity: "customer" | "repair",
    operation: SyncOperation,
) {
    return async (request: Request) => {
        const key = process.env.CSF_SERVICE_SYNC_KEY;
        if (!key) return syncResponse(503);

        const query = new URL(request.url).searchParams;
        const credentials = query.getAll("auth");
        if (
            credentials.length !== 1 ||
            !timingSafeEqual(digest(credentials[0]), digest(key))
        ) {
            return syncResponse(401);
        }

        try {
            const result =
                entity === "customer"
                    ? await syncCustomer(
                          parseCustomerSyncInput(query),
                          operation,
                      )
                    : await syncRepair(parseRepairSyncInput(query), operation);
            return syncResponse(syncStatus[result]);
        } catch (error) {
            return syncResponse(error instanceof InvalidSyncInput ? 400 : 500);
        }
    };
}

// Next.js normally invokes GET for HEAD if a route does not define HEAD.
export function rejectServiceSyncHead() {
    return new Response(null, {
        status: 405,
        headers: { ...serviceNoStoreHeaders, Allow: "GET, OPTIONS" },
    });
}
