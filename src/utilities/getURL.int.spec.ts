// @vitest-environment node
import { afterEach, describe, expect, it, vi } from "vitest";

import { getAdminOrigins } from "./getURL";

const stubVercelEnv = (env: Record<string, string>) => {
    for (const name of [
        "NEXT_PUBLIC_SERVER_URL",
        "VERCEL",
        "VERCEL_PROJECT_PRODUCTION_URL",
        "VERCEL_BRANCH_URL",
        "VERCEL_URL",
    ]) {
        vi.stubEnv(name, env[name] ?? "");
    }
};

afterEach(() => {
    vi.unstubAllEnvs();
});

describe("admin origins", () => {
    it("allow only the local server outside Vercel", () => {
        stubVercelEnv({});

        expect(getAdminOrigins()).toEqual(["http://localhost:3000"]);
    });

    it("include every URL a Vercel deployment is served from", () => {
        stubVercelEnv({
            VERCEL: "1",
            VERCEL_PROJECT_PRODUCTION_URL: "csf-cms.vercel.app",
            VERCEL_BRANCH_URL: "csf-cms-git-main-bpr-tech.vercel.app",
            VERCEL_URL: "csf-cms-abc123-bpr-tech.vercel.app",
        });

        expect(getAdminOrigins()).toEqual([
            "https://csf-cms.vercel.app",
            "https://csf-cms-git-main-bpr-tech.vercel.app",
            "https://csf-cms-abc123-bpr-tech.vercel.app",
            "https://csf-cms-bpr-tech.vercel.app",
        ]);
    });

    it("normalize a custom server URL to its origin", () => {
        stubVercelEnv({
            NEXT_PUBLIC_SERVER_URL: "https://www.csf.cz/",
            VERCEL: "1",
            VERCEL_PROJECT_PRODUCTION_URL: "www.csf.cz",
        });

        expect(getAdminOrigins()).toEqual([
            "https://www.csf.cz",
            "https://csf-cms.vercel.app",
            "https://csf-cms-bpr-tech.vercel.app",
        ]);
    });
});
