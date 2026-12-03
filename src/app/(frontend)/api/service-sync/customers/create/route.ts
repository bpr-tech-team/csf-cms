import {
    rejectServiceSyncHead,
    serviceSyncRoute,
} from "@/client-service/sync-route";

export const GET = serviceSyncRoute("customer", "create");
export const HEAD = rejectServiceSyncHead;
