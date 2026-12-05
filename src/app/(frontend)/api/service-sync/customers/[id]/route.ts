import {
    customerSyncRoute,
    serviceSyncMethods,
} from "@/client-service/sync-route";

const { reject, options } = serviceSyncMethods("PATCH");

export const PATCH = customerSyncRoute.update;
export const GET = reject;
export const HEAD = reject;
export const POST = reject;
export const PUT = reject;
export const DELETE = reject;
export const OPTIONS = options;
