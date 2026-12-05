import {
    repairSyncRoute,
    serviceSyncMethods,
} from "@/client-service/sync-route";

const { reject, options } = serviceSyncMethods("POST");

export const POST = repairSyncRoute.create;
export const GET = reject;
export const HEAD = reject;
export const PATCH = reject;
export const PUT = reject;
export const DELETE = reject;
export const OPTIONS = options;
