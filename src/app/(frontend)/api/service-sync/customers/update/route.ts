import {
    rejectServiceSyncHead,
    serviceSyncRoute,
} from "@/client-service/sync-route";

export const GET = serviceSyncRoute("customer", "update");
export const HEAD = rejectServiceSyncHead;
