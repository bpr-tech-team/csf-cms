import type {
    CollectionBeforeOperationHook,
    GlobalBeforeOperationHook,
    Plugin,
    PayloadRequest,
} from "payload";

export const ANONYMOUS_MAX_LIMIT = 100;
export const ANONYMOUS_MAX_DEPTH = 2;

type QueryArgs = {
    depth?: number;
    limit?: number;
    pagination?: boolean;
};

// The Local API ("local") serves the site's own pages and is trusted.
const isAnonymousExternalRequest = (req: PayloadRequest) =>
    !req.user && (req.payloadAPI === "REST" || req.payloadAPI === "GraphQL");

const clampDepth = (depth: number | undefined) =>
    typeof depth === "number" && depth > ANONYMOUS_MAX_DEPTH
        ? ANONYMOUS_MAX_DEPTH
        : depth;

// Keeps Payload's default limit when none is given; limit=0 and
// pagination=false would otherwise return every document.
const clampLimit = (limit: number | undefined) => {
    if (limit === undefined) return undefined;
    return limit >= 1 && limit <= ANONYMOUS_MAX_LIMIT
        ? limit
        : ANONYMOUS_MAX_LIMIT;
};

export const limitAnonymousCollectionQuery: CollectionBeforeOperationHook = ({
    args,
    operation,
    req,
}) => {
    if (operation !== "read" && operation !== "readDistinct") return args;
    if (!isAnonymousExternalRequest(req)) return args;
    const query = args as QueryArgs;
    return {
        ...args,
        depth: clampDepth(query.depth),
        limit: clampLimit(query.limit),
        pagination: true,
    };
};

export const limitAnonymousGlobalQuery: GlobalBeforeOperationHook = ({
    args,
    operation,
    req,
}) => {
    if (operation !== "read" || !isAnonymousExternalRequest(req)) return args;
    return { ...args, depth: clampDepth((args as QueryArgs).depth) };
};

/**
 * Caps limit and depth of anonymous REST and GraphQL reads so a single
 * request cannot pull every document with deep relationships.
 * Register it last so it also covers collections added by other plugins.
 */
export const limitAnonymousQueries = (): Plugin => (config) => ({
    ...config,
    collections: config.collections?.map((collection) => ({
        ...collection,
        hooks: {
            ...collection.hooks,
            beforeOperation: [
                ...(collection.hooks?.beforeOperation ?? []),
                limitAnonymousCollectionQuery,
            ],
        },
    })),
    globals: config.globals?.map((global) => ({
        ...global,
        hooks: {
            ...global.hooks,
            beforeOperation: [
                ...(global.hooks?.beforeOperation ?? []),
                limitAnonymousGlobalQuery,
            ],
        },
    })),
});
