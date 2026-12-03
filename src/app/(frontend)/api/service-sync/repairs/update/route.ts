import {
    rejectServiceSyncHead,
    serviceSyncRoute,
} from "@/client-service/sync-route";

export const GET = serviceSyncRoute("repair", "update");
export const HEAD = rejectServiceSyncHead;
