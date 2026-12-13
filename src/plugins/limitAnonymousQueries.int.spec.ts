import type { Config, PayloadRequest } from "payload";
import { describe, expect, it } from "vitest";
import {
    limitAnonymousCollectionQuery,
    limitAnonymousGlobalQuery,
    limitAnonymousQueries,
} from "./limitAnonymousQueries";

const request = (payloadAPI: PayloadRequest["payloadAPI"], user?: object) =>
    ({ payloadAPI, user: user ?? null }) as unknown as PayloadRequest;

const readCollection = (
    req: PayloadRequest,
    args: Record<string, unknown>,
    operation = "read",
) =>
    limitAnonymousCollectionQuery({
        args: { ...args, req },
        operation,
        req,
    } as never) as Record<string, unknown>;

describe("anonymous query limits", () => {
    it("clamp anonymous REST and GraphQL reads", () => {
        for (const api of ["REST", "GraphQL"] as const) {
            expect(
                readCollection(request(api), { depth: 10, limit: 1000 }),
            ).toMatchObject({ depth: 2, limit: 100, pagination: true });
        }
    });

    it("close the unlimited paths but keep sane values", () => {
        const req = request("REST");
        expect(
            readCollection(req, { limit: 0, pagination: false }),
        ).toMatchObject({ limit: 100, pagination: true });
        expect(readCollection(req, { depth: 1, limit: 12 })).toMatchObject({
            depth: 1,
            limit: 12,
        });
        expect(readCollection(req, {}).limit).toBeUndefined();
        expect(
            readCollection(req, { limit: 500 }, "readDistinct"),
        ).toMatchObject({ limit: 100 });
    });

    it("leave signed-in users, the Local API and writes alone", () => {
        const args = { depth: 10, limit: 1000 };
        expect(readCollection(request("REST", { id: 1 }), args)).toMatchObject(
            args,
        );
        expect(readCollection(request("local"), args)).toMatchObject(args);
        expect(readCollection(request("REST"), args, "create")).toMatchObject(
            args,
        );
    });

    it("clamp the depth of anonymous global reads", () => {
        const req = request("REST");
        expect(
            limitAnonymousGlobalQuery({
                args: { depth: 10, req },
                operation: "read",
                req,
            } as never),
        ).toMatchObject({ depth: 2 });
    });

    it("append the hook without replacing existing ones", () => {
        const existing = () => undefined;
        const config = limitAnonymousQueries()({
            collections: [
                {
                    slug: "a",
                    fields: [],
                    hooks: { beforeOperation: [existing] },
                },
            ],
            globals: [{ slug: "g", fields: [] }],
        } as unknown as Config) as Config;
        expect(config.collections?.[0]?.hooks?.beforeOperation).toEqual([
            existing,
            limitAnonymousCollectionQuery,
        ]);
        expect(config.globals?.[0]?.hooks?.beforeOperation).toEqual([
            limitAnonymousGlobalQuery,
        ]);
    });
});
